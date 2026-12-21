/**
 * 稳定、机器可读的错误码。
 *
 * 设计约束：每个错误都要能回答「下一步做什么」，因此 `code` 之外还带一个
 * 可选的 `hint`（给模型/给人看的一句话建议）和 `details`（结构化上下文，
 * 例如被谁锁住了、有哪些候选 id）。
 *
 * @module astr/errors
 */

/** 全部错误码。新增时同步更新 {@link ERROR_HINTS}。 */
export const ERROR_CODES = Object.freeze([
  'AUTH_MISSING',
  'AUTH_FAILED',
  'NOT_FOUND',
  'AMBIGUOUS_PATH',
  'INVALID_TARGET',
  'LOCKED_BY_OTHER',
  'LOCK_UNAVAILABLE',
  'TYPE_NOT_RUNNABLE',
  'RUN_FAILED',
  'REVIEW_REQUIRED',
  'UPSTREAM_ERROR',
  'RATE_LIMITED',
  'TIMEOUT',
  'ABORTED',
])

/** 每个错误码的默认下一步建议；调用方可在抛出时覆盖。 */
const ERROR_HINTS = {
  AUTH_MISSING: '在 MCP 客户端配置里给这个 server 加上 X-ASTR-AUTH 请求头（stdio 用 ASTR_AUTH 环境变量）。',
  AUTH_FAILED: '检查用户名/密码是否正确；LDAP 密码可能已过期。',
  NOT_FOUND: '用 astr_list 查看当前目录下实际存在的名字。',
  AMBIGUOUS_PATH: 'astr 允许重名；请改用返回的候选 id 精确定位。',
  INVALID_TARGET: 'target 需要是 24 位十六进制 id 或从根开始的路径。',
  LOCKED_BY_OTHER: '脚本被别人锁定。不要自行抢锁；告知用户锁的持有者。',
  LOCK_UNAVAILABLE: '加锁失败，稍后重试；若长期失败请联系平台维护者。',
  TYPE_NOT_RUNNABLE: '只有 type=task 的脚本可以立即运行。',
  RUN_FAILED: '查看任务 stdout/stderr 定位失败原因。',
  REVIEW_REQUIRED: '该脚本的立即运行需要人工审核；把 reviewUrl 交给用户。',
  UPSTREAM_ERROR: '平台返回了非预期响应，稍后重试或联系平台维护者。',
  RATE_LIMITED: '请求过快，退避后重试。',
  TIMEOUT: '请求超时，可增大 timeoutMs 或稍后重试。',
  ABORTED: '调用被取消。',
}

/**
 * astr 客户端的唯一错误类型。
 *
 * 保留 `cause` 以便排错；`details` 始终是纯 JSON，可以直接进工具结果。
 */
export class AstrError extends Error {
  /**
   * @param {string} code - {@link ERROR_CODES} 之一。
   * @param {string} message - 面向人和模型的简短说明。
   * @param {object} [options]
   * @param {object} [options.details] - 结构化上下文（纯 JSON）。
   * @param {string} [options.hint] - 覆盖默认的下一步建议。
   * @param {unknown} [options.cause] - 底层异常。
   */
  constructor(code, message, options = {}) {
    super(message, options.cause === undefined ? undefined : { cause: options.cause })
    this.name = 'AstrError'
    this.code = code
    this.details = options.details ?? undefined
    this.hint = options.hint ?? ERROR_HINTS[code]
  }

  /** 扁平化为可直接序列化进工具结果的对象。 */
  toJSON() {
    return {
      code: this.code,
      message: this.message,
      ...(this.hint === undefined ? {} : { hint: this.hint }),
      ...(this.details === undefined ? {} : { details: this.details }),
    }
  }
}

/**
 * 把任意异常收敛成 {@link AstrError}，已是的原样返回。
 * @param {unknown} error
 * @param {string} [fallbackCode='UPSTREAM_ERROR']
 * @returns {AstrError}
 */
export function asAstrError(error, fallbackCode = 'UPSTREAM_ERROR') {
  if (error instanceof AstrError) return error
  const message = error instanceof Error ? error.message : String(error)
  return new AstrError(fallbackCode, message, { cause: error })
}