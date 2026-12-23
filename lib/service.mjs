/**
 * Read-only astr operations for DSH Explorer.
 *
 * Deliberately narrow: this service only calls AstrClient.list and
 * AstrClient.getScript. It never holds an AstrClient instance across requests
 * and it does not expose lock, save, rename, create or run operations.
 */

import { createHash } from 'node:crypto'
import { AstrClient, DEFAULT_BASE_URL } from './astr/client.mjs'
import { AstrError } from './astr/errors.mjs'
import { resolveHostAuthorization } from './credentials.mjs'

/** Invalid input supplied by the browser bridge. */
export class ExplorerRequestError extends Error {
  constructor(message) {
    super(message)
    this.name = 'ExplorerRequestError'
    this.code = 'BAD_REQUEST'
    this.hint = undefined
  }
}

/**
 * Check an opaque astr object id without assuming a particular id format.
 * @param {unknown} value
 * @param {string} label
 * @returns {string}
 */
function requireId(value, label) {
  if (typeof value !== 'string') {
    throw new ExplorerRequestError(`${label} must be a string`)
  }
  const id = value.trim()
  if (id === '' || id.length > 256 || /[\u0000-\u001f\u007f]/.test(id)) {
    throw new ExplorerRequestError(`${label} is not a valid id`)
  }
  return id
}

/**
 * Astr's directory ids are opaque strings; the empty string means root.
 * @param {unknown} value
 * @returns {string}
 */
function requireGroupId(value) {
  if (typeof value !== 'string') {
    throw new ExplorerRequestError('groupId must be a string')
  }
  const id = value.trim()
  if (id.length > 256 || /[\u0000-\u001f\u007f]/.test(id)) {
    throw new ExplorerRequestError('groupId is not valid')
  }
  return id
}

/** @param {unknown} value */
function optionalName(value, fallback) {
  return typeof value === 'string' && value !== '' ? value : fallback
}

/**
 * @param {unknown} value
 * @returns {'task' | 'hook' | 'comment'}
 */
function scriptType(value) {
  return value === 'hook' || value === 'comment' ? value : 'task'
}

/**
 * Keep only fields the Explorer needs. Names are display data, ids are keys.
 * Duplicate names are kept: astr permits them and the UI keys rows by id.
 *
 * @param {unknown} raw - AstrClient.list result.
 * @returns {{ groups: {id:string,name:string,type:'group'}[], scripts: {id:string,name:string,type:'task'|'hook'|'comment'}[] }}
 */
export function normalizeListing(raw) {
  const groups = []
  const scripts = []
  const sourceGroups = Array.isArray(raw?.groups) ? raw.groups : []
  const sourceScripts = Array.isArray(raw?.scripts) ? raw.scripts : []

  for (const item of sourceGroups) {
    if (typeof item?._id !== 'string' || item._id === '') continue
    groups.push({
      id: item._id,
      name: optionalName(item.name, item._id),
      type: 'group',
    })
  }
  for (const item of sourceScripts) {
    if (typeof item?._id !== 'string' || item._id === '') continue
    scripts.push({
      id: item._id,
      name: optionalName(item.name, item._id),
      type: scriptType(item.type),
    })
  }
  return { groups, scripts }
}

/**
 * Reduce astr's script detail to a read-only document.
 *
 * `revision` is derived from the returned content, so a client can tell two
 * reads apart without relying on platform internals.
 *
 * @param {string} requestedId
 * @param {unknown} raw - AstrClient.getScript result.
 */
export function normalizeScript(requestedId, raw) {
  const code = typeof raw?.code === 'string' ? raw.code : ''
  const id = optionalName(raw?._id, requestedId)
  const name = optionalName(raw?.name, id)
  const type = scriptType(raw?.type)
  return {
    id,
    name,
    type,
    code,
    bytes: Buffer.byteLength(code, 'utf8'),
    lines: code === '' ? 0 : code.split('\n').length,
    revision: createHash('sha256').update(code, 'utf8').digest('hex').slice(0, 16),
  }
}

/**
 * Status and presentation hints for a structured bridge failure.
 * @param {unknown} error
 */
export function errorPayload(error) {
  let code = 'UPSTREAM_ERROR'
  let message = error instanceof Error ? error.message : String(error)
  let hint = error instanceof AstrError ? error.hint : undefined

  if (error instanceof ExplorerRequestError || (typeof error === 'object' && error !== null && error.code === 'BAD_REQUEST')) {
    code = 'BAD_REQUEST'
    hint = undefined
  } else if (typeof error === 'object' && error !== null && error.code === 'STORE_UNAVAILABLE') {
    code = 'STORE_UNAVAILABLE'
    if (typeof error.message === 'string' && error.message !== '') message = error.message
    if (error.reason === 'write-failed' || error.reason === 'clear-failed') {
      hint = typeof error.causeMessage === 'string' && error.causeMessage !== ''
        ? `请检查 DSH 凭据文件是否可写，然后重试。底层错误：${error.causeMessage}`
        : '请检查 DSH 凭据文件是否可写，然后重试。'
    } else {
      hint = '插件会在每次操作时重新检查 credentials 服务；请刷新后重试。若仍然失败，请检查当前 DSH profile 是否启用了凭据存储。'
    }
  } else if (error instanceof AstrError) {
    code = error.code
  }

  if (code === 'AUTH_FAILED') {
    message = 'meideng-astr 登录失败，请检查用户名和密码（LDAP）是否正确或已过期。'
    hint = undefined
  } else if (code === 'AUTH_MISSING') {
    hint = '凭据只在 DSH Host 进程内使用，不会发送到浏览器。'
  } else if (code === 'TIMEOUT') {
    hint = 'meideng-astr 平台响应超时，请稍后重试。'
  } else if (code === 'RATE_LIMITED') {
    hint = 'meideng-astr 平台请求过于频繁，请稍后重试。'
  } else if (code === 'NOT_FOUND') {
    hint = '脚本或分组可能已被移动或删除，请刷新文件树。'
  } else if (code !== 'BAD_REQUEST' && code !== 'ABORTED' && code !== 'STORE_UNAVAILABLE') {
    hint = 'meideng-astr 平台暂时无法完成请求，请稍后重试。'
  }

  return {
    code,
    message,
    ...(hint === undefined ? {} : { hint }),
  }
}

/** @param {string} code */
export function statusForErrorCode(code) {
  switch (code) {
    case 'BAD_REQUEST':
      return 400
    case 'AUTH_MISSING':
    case 'AUTH_FAILED':
      return 401
    case 'NOT_FOUND':
      return 404
    case 'RATE_LIMITED':
      return 429
    case 'TIMEOUT':
      return 504
    case 'ABORTED':
      return 499
    case 'STORE_UNAVAILABLE':
      return 503
    default:
      return 502
  }
}

/** Read-only astr API used by the DSH Host bridge. */
export class AstrExplorer {
  /**
   * @param {object} [options]
   * @param {string} [options.baseUrl]
   * @param {number} [options.timeoutMs]
   * @param {() => string} [options.getAuthorization]
   */
  constructor(options = {}) {
    this.baseUrl = options.baseUrl ?? process.env.ASTR_BASE ?? DEFAULT_BASE_URL
    this.timeoutMs = options.timeoutMs ?? 30_000
    this.getAuthorization = options.getAuthorization ?? (() => resolveHostAuthorization())
  }

  /** @param {AbortSignal} [signal] */
  async #client(signal) {
    const authorization = await this.getAuthorization()
    return new AstrClient({
      authorization,
      baseUrl: this.baseUrl,
      timeoutMs: this.timeoutMs,
      signal,
    })
  }

  /**
   * List one group's direct children. No lock request is made.
   * @param {string} [groupId='']
   * @param {{ signal?: AbortSignal }} [options]
   */
  async list(groupId = '', options = {}) {
    const id = requireGroupId(groupId)
    const client = await this.#client(options.signal)
    const raw = await client.list(id)
    const { groups, scripts } = normalizeListing(raw)
    return { groupId: id, groups, scripts }
  }

  /**
   * Read one script's saved content. No lock request is made.
   * @param {string} scriptId
   * @param {{ signal?: AbortSignal }} [options]
   */
  async read(scriptId, options = {}) {
    const id = requireId(scriptId, 'scriptId')
    const client = await this.#client(options.signal)
    const raw = await client.getScript(id)
    return normalizeScript(id, raw)
  }
}
