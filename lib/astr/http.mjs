/**
 * 最小 HTTP 传输层：只用 `node:http` / `node:https`，零依赖。
 *
 * 为什么不用全局 `fetch`：
 * - 需要精确控制超时、非 JSON 响应的原始文本；
 * - 需要把 nginx 的 HTML 401 页面识别成 AUTH_FAILED 而不是 JSON 解析错误。
 *
 * @module astr/http
 */

import http from 'node:http'
import https from 'node:https'
import { AstrError } from './errors.mjs'

const DEFAULT_TIMEOUT_MS = 30_000
/** 允许客户端重试的幂等状态码。 */
const RETRYABLE_STATUS = new Set([429, 502, 503, 504])

/**
 * @typedef {object} HttpResult
 * @property {number} status - HTTP 状态码。
 * @property {Record<string, string | string[] | undefined>} headers - 小写键名的响应头。
 * @property {string} text - 原始响应体。
 * @property {unknown} json - 解析后的 JSON；响应不是 JSON 时为 `undefined`。
 */

/**
 * 把查询对象编码成 query string。
 *
 * 显式保留空值（`group=`），因为 astr 用「空的 group」表示根目录；
 * 直接丢弃会让根目录请求退化成「未传参数」。
 * @param {Record<string, string | number | boolean | null | undefined>} [query]
 * @returns {string} 以 `?` 开头的查询串，或空串。
 */
export function encodeQuery(query) {
  if (query === undefined) return ''
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) continue
    params.append(key, String(value))
  }
  const text = params.toString()
  return text === '' ? '' : `?${text}`
}

/**
 * 发起一次请求并把传输层失败收敛成 {@link AstrError}。
 *
 * 不自动重试：写操作不幂等，重试策略由上层的调用点决定。
 *
 * @param {object} options
 * @param {string} options.baseUrl - 例如 `https://astr.i.meideng.net/api`。
 * @param {string} options.method - 大写 HTTP 方法。
 * @param {string} options.path - 以 `/` 开头的路径。
 * @param {Record<string, unknown>} [options.query] - 查询参数。
 * @param {unknown} [options.body] - 会被 JSON 序列化。
 * @param {Record<string, string>} options.headers - 额外请求头（含 Authorization）。
 * @param {number} [options.timeoutMs] - 单次请求超时。
 * @param {AbortSignal} [options.signal] - 外部取消。
 * @returns {Promise<HttpResult>}
 * @throws {AstrError} 传输失败、超时、取消。
 */
export function rawRequest({
  baseUrl,
  method,
  path,
  query,
  body,
  headers,
  timeoutMs = DEFAULT_TIMEOUT_MS,
  signal,
}) {
  const url = new URL(baseUrl + path + encodeQuery(query))
  const isHttps = url.protocol === 'https:'
  const transport = isHttps ? https : http
  const payload = body === undefined ? undefined : Buffer.from(JSON.stringify(body), 'utf8')

  return new Promise((resolve, reject) => {
    let settled = false
    const finish = (fn, value) => {
      if (settled) return
      settled = true
      cleanup()
      fn(value)
    }

    const request = transport.request(
      {
        method,
        protocol: url.protocol,
        hostname: url.hostname,
        port: url.port === '' ? undefined : url.port,
        path: url.pathname + url.search,
        timeout: timeoutMs,
        headers: {
          Accept: 'application/json',
          'Accept-Encoding': 'identity',
          'User-Agent': 'astr-mcp-server/0.1',
          ...(payload === undefined
            ? {}
            : {
                'Content-Type': 'application/json',
                'Content-Length': String(payload.byteLength),
              }),
          ...headers,
        },
      },
      (response) => {
        const chunks = []
        response.on('data', (chunk) => chunks.push(chunk))
        response.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8')
          let json
          if (text !== '') {
            try {
              json = JSON.parse(text)
            } catch {
              json = undefined
            }
          }
          finish(resolve, { status: response.statusCode ?? 0, headers: response.headers, text, json })
        })
        response.on('error', (error) =>
          finish(
            reject,
            new AstrError('UPSTREAM_ERROR', `响应流读取失败: ${error.message}`, { cause: error }),
          ),
        )
      },
    )

    /** 注销所有监听，避免重试/超时后继续占用。 */
    function cleanup() {
      if (onAbort !== undefined) signal?.removeEventListener('abort', onAbort)
    }

    const onAbort = () => {
      request.destroy()
      finish(reject, new AstrError('ABORTED', '请求已取消'))
    }

    if (signal !== undefined) {
      if (signal.aborted) {
        request.destroy()
        finish(reject, new AstrError('ABORTED', '请求已取消'))
        return
      }
      signal.addEventListener('abort', onAbort, { once: true })
    }

    request.on('timeout', () => {
      request.destroy()
      finish(
        reject,
        new AstrError('TIMEOUT', `请求超时（${timeoutMs}ms）: ${method} ${url.pathname}`),
      )
    })

    request.on('error', (error) => {
      // socket hang up / ECONNRESET 等都归为上游错误，保留原始 code 便于排查。
      const code = /** @type {NodeJS.ErrnoException} */ (error).code
      finish(
        reject,
        new AstrError(
          'UPSTREAM_ERROR',
          `网络请求失败${code === undefined ? '' : ` (${code})`}: ${error.message}`,
          { cause: error, details: { method, path: url.pathname, errno: code } },
        ),
      )
    })

    if (payload !== undefined) request.write(payload)
    request.end()
  })
}

/**
 * 判断一个状态码是否值得原样重试（幂等的 GET 才会用到）。
 * @param {number} status
 * @returns {boolean}
 */
export function isRetryableStatus(status) {
  return RETRYABLE_STATUS.has(status)
}