/**
 * 凭据解析：只做「透传」，不解析、不记录。
 *
 * 设计决策（来自使用者）：用户在自己的 MCP 客户端配置里带一个
 * `X-ASTR-AUTH` 请求头，本进程把它原样转成对 astr 的 `Authorization`。
 *
 * 为什么不在服务端解析账号密码：
 * - 密码一旦被解析就会在内存/日志里有更多落点；
 * - 透传让「组内共用」和「每人各带自己账号」两种用法都成立；
 * - 服务端不需要任何存储，进程重启也不会泄漏。
 *
 * 支持的写法（按顺序尝试）：
 * 1. `Authorization: Basic dXNlcjpwYXNz` —— 标准做法，原样转发；
 * 2. `X-ASTR-AUTH: user:pass` —— 便利写法，这里补成 Basic base64；
 * 3. 其它非空值 —— 原样转发（例如未来换成 Bearer token）。
 *
 * @module astr/auth
 */

import { AstrError } from './errors.mjs'

/** 请求头名（小写，便于 Node 的 headers 规范）。 */
export const AUTH_HEADER = 'x-astr-auth'
/** stdio 传输下等价的环境变量名。 */
export const AUTH_ENV = 'ASTR_AUTH'

/**
 * 把用户的凭据值规范成可以放进 `Authorization` 头的字符串。
 *
 * 注意：这里只做「加前缀」这种无信息损失的处理，不拆解、不回显。
 *
 * @param {string} raw - 来自请求头或环境变量的原始值。
 * @returns {string} 可以放进 Authorization 头的值。
 * @throws {AstrError} 值为空白时抛 AUTH_MISSING。
 */
export function normalizeAuth(raw) {
  const value = typeof raw === 'string' ? raw.trim() : ''
  if (value === '') {
    throw new AstrError('AUTH_MISSING', '没有提供 meideng-astr 凭据。')
  }
  // 已经带 scheme 的，原样转发。
  if (/^(?:basic|bearer|token|negotiate)\s+/i.test(value)) {
    return value
  }
  // `user:pass` 便利写法：补成 Basic base64，不保留明文。
  const sep = value.indexOf(':')
  if (sep > 0) {
    return `Basic ${Buffer.from(value, 'utf8').toString('base64')}`
  }
  // 其余情况当成 opaque token 原样转发。
  return value
}

/**
 * 从一堆候选来源里取第一个非空的凭据。
 *
 * stdio 传输没有 HTTP 头，因此调用方会把 `process.env.ASTR_AUTH` 作为候选传进来。
 *
 * @param {Record<string, string | string[] | undefined>} [headers] - Node 的请求头（键名小写）。
 * @param {Record<string, string | undefined>} [env] - 环境变量表。
 * @returns {string} 可以直接用于 Authorization 的值。
 * @throws {AstrError} 所有来源都为空时抛 AUTH_MISSING。
 */
export function resolveAuth(headers, env) {
  const fromHeaders = [
    headers?.[AUTH_HEADER],
    headers?.['authorization'],
    headers?.['x-astr-authorization'],
  ]
  for (const candidate of fromHeaders) {
    const value = Array.isArray(candidate) ? candidate[0] : candidate
    if (typeof value === 'string' && value.trim() !== '') {
      return normalizeAuth(value)
    }
  }
  const fromEnv = env?.[AUTH_ENV]
  if (typeof fromEnv === 'string' && fromEnv.trim() !== '') {
    return normalizeAuth(fromEnv)
  }
  throw new AstrError(
    'AUTH_MISSING',
    '没有提供 meideng-astr 凭据：HTTP 传输请配置 X-ASTR-AUTH 请求头，stdio 传输请设置 ASTR_AUTH 环境变量。',
    { hint: '值可以写成 `Basic <base64(user:pass)>` 或直接 `user:pass`。' },
  )
}

/**
 * 生成用于日志的凭据描述，永远不含明文。
 * @param {string} authorization - 已规范化的 Authorization 值。
 * @returns {string} 例如 `Basic (长度 32)`。
 */
export function describeAuth(authorization) {
  const scheme = authorization.split(/\s+/, 1)[0] ?? 'unknown'
  return `${scheme} (长度 ${authorization.length})`
}

/**
 * 从凭据里**只提取用户名**，用于调用记录/审计。永不返回、不记录密码。
 *
 * 支持 `Basic base64(user:pass)` 与 `user:pass`；opaque token / Bearer 返回 undefined。
 * 任何解析异常都返回 undefined，不抛错。
 *
 * @param {string} raw - 原始凭据值（请求头或环境变量）。
 * @returns {string | undefined}
 */
export function extractAuthUser(raw) {
  const value = typeof raw === 'string' ? raw.trim() : ''
  if (value === '') return undefined
  const basic = /^basic\s+/i.exec(value)
  if (/^(?:bearer|token|negotiate)\s+/i.test(value)) return undefined
  let pair = value
  if (basic !== null) {
    try {
      pair = Buffer.from(value.slice(basic[0].length).trim(), 'base64').toString('utf8')
    } catch {
      return undefined
    }
  }
  const sep = pair.indexOf(':')
  if (sep <= 0) return undefined
  const user = pair.slice(0, sep)
  // 用户名不应包含空白或控制字符；长度做上限保护。
  if (user.length > 256 || /[\s\u0000-\u001f]/.test(user)) return undefined
  return user
}

/**
 * 从与 {@link resolveAuth} 相同的来源顺序中取用户名，供使用记录使用。
 * 任一来源都没有可识别用户名时返回 undefined。
 *
 * @param {Record<string, string | string[] | undefined>} [headers]
 * @param {Record<string, string | undefined>} [env]
 * @returns {string | undefined}
 */
export function authUserFromHeaders(headers, env) {
  const fromHeaders = [
    headers?.[AUTH_HEADER],
    headers?.['authorization'],
    headers?.['x-astr-authorization'],
  ]
  for (const candidate of fromHeaders) {
    const value = Array.isArray(candidate) ? candidate[0] : candidate
    if (typeof value === 'string' && value.trim() !== '') return extractAuthUser(value)
  }
  const fromEnv = env?.[AUTH_ENV]
  return typeof fromEnv === 'string' ? extractAuthUser(fromEnv) : undefined
}
