/**
 * meideng-astr 平台客户端：把 VS Code 扩展 `astr-extension/src/astrApi.ts` 里的
 * 15 个接口原样搬过来，并补上上层需要的便利能力。
 *
 * 与扩展的差异（都是有意的）：
 * 1. **按次加锁**：扩展是「打开文件即加锁、关闭即解锁」，AI 没有打开/关闭
 *    的生命周期，照搬会长期占锁或泄漏锁。这里把写/运行都做成
 *    `lock → 操作 → finally unlock` 的短事务。
 * 2. **寻址**：支持 24 位 id 或从根开始的路径；重名不猜，报候选。
 * 3. **日志游标**：`/task/log` 是 `(position, count)` 的窗口式读取，
 *    这里把游标状态交给调用方持有，避免服务端无权保存状态的问题。
 *
 * @module astr/client
 */

import { rawRequest } from './http.mjs'
import { AstrError, asAstrError } from './errors.mjs'
import { joinPath, looksLikeId, pickUnique, splitPath } from './paths.mjs'
import { describeAuth, resolveAuth } from './auth.mjs'

/** 默认平台地址；可用 ASTR_BASE 覆盖（例如指向测试实例）。 */
export const DEFAULT_BASE_URL = 'https://astr.i.meideng.net/api'

/**
 * `/scripts/search` 的服务端固定返回上限。
 *
 * 实测：无论传 limit/page/offset/skip，服务端都只回最多 10 条，且没有分页字段。
 * 拿这个常量判断「结果可能被截断」，提醒调用方收窄关键词。
 */
const SEARCH_PAGE_LIMIT = 10

/**
 * @typedef {object} AstrClientOptions
 * @property {string} [authorization] - 已规范化的 Authorization 值。
 * @property {Record<string, string | undefined>} [env] - 用于回退读取 ASTR_AUTH。
 * @property {string} [baseUrl] - 平台地址，默认 {@link DEFAULT_BASE_URL}。
 * @property {number} [timeoutMs] - 单次请求超时。
 * @property {AbortSignal} [signal] - 整次工具调用的取消信号。
 */

/**
 * 把服务端响应里的 `{ok, message, data}` 形状拆开并校验。
 *
 * astr 用 `ok: 1` 表示成功；但并非所有端点都返回 `ok`，
 * 因此这里只在明确 `ok === 0` 或 `ok === false` 时报错。
 *
 * **另一套错误协议**：部分端点（如 `/task/task/:id`、`/scripts/script/:id`）
 * 对业务错误返回 HTTP 200 + `{code: -1, message}`，**既没有 `ok` 也没有 `data`**。
 * 实测（2026-12 真实平台）：
 *   GET /task/task/000000000000000000000000
 *   -> 200 {"code":-1,"message":"Cannot read properties of null (reading 'scheduleId')"}
 * 早期版本只认 `ok`，会把这种响应当成功、原样返回错误对象，
 * 导致 `astr_task` 把「任务不存在」显示成「任务还在跑」。
 *
 * @param {import('./http.mjs').HttpResult} result
 * @param {string} operation - 用于错误信息的操作名。
 * @param {{ allowBusinessError?: boolean }} [options] - 为 true 时把 `code < 0` 的响应原样交出，由调用方判断。
 * @returns {unknown} 响应中的 `data`（无 data 时返回整个 json）。
 * @throws {AstrError}
 */
function unwrap(result, operation, options = {}) {
  const { status, json, text } = result

  if (status === 401 || status === 403) {
    throw new AstrError('AUTH_FAILED', `${operation} 鉴权失败（HTTP ${status}）。`, {
      details: { status },
    })
  }
  if (status === 404) {
    throw new AstrError('NOT_FOUND', `${operation} 目标不存在（HTTP 404）。`, {
      details: { status },
    })
  }
  if (status === 429) {
    throw new AstrError('RATE_LIMITED', `${operation} 被限流（HTTP 429）。`, {
      details: { status },
    })
  }
  if (json === undefined) {
    // 典型情况：nginx 返回 HTML 错误页，或后端崩了返回纯文本。
    const preview = String(text ?? '').replace(/\s+/g, ' ').slice(0, 300)
    throw new AstrError('UPSTREAM_ERROR', `${operation} 返回了非 JSON 响应（HTTP ${status}）。`, {
      details: { status, preview },
    })
  }
  if (status >= 500) {
    throw new AstrError('UPSTREAM_ERROR', `${operation} 服务端错误（HTTP ${status}）。`, {
      details: { status, body: truncateBody(json) },
    })
  }
  if (status >= 400) {
    const message =
      (typeof json?.message === 'string' && json.message) ||
      (typeof json?.error === 'string' && json.error) ||
      `${operation} 失败（HTTP ${status}）。`
    throw new AstrError('UPSTREAM_ERROR', message, {
      details: { status, body: truncateBody(json) },
    })
  }

  // `{code: -1, message}` 形态的业务错误（HTTP 仍是 200）。
  const code = json?.code
  if (typeof code === 'number' && code < 0) {
    if (options.allowBusinessError === true) return json
    const message =
      (typeof json?.message === 'string' && json.message) || `${operation} 失败（code=${code}）。`
    throw new AstrError('UPSTREAM_ERROR', message, {
      details: { code, body: truncateBody(json) },
    })
  }

  // ok 语义：只有明确的失败信号才算失败。
  const ok = json?.ok
  if (ok === 0 || ok === false || ok === '0') {
    const message =
      (typeof json?.message === 'string' && json.message) || `${operation} 失败（ok=${String(ok)}）。`
    throw new AstrError('UPSTREAM_ERROR', message, { details: { ok: String(ok) } })
  }

  return json?.data !== undefined ? json.data : json
}

/** 避免把超大响应体塞进错误里。 */
function truncateBody(value) {
  try {
    const text = JSON.stringify(value)
    return text.length > 500 ? `${text.slice(0, 500)}…` : JSON.parse(text)
  } catch {
    return undefined
  }
}

/** astr 客户端。 */
export class AstrClient {
  /** @type {string} */
  #authorization
  /** @type {(() => string) | undefined} */
  #authResolver
  /** @type {string} */
  #baseUrl
  /** @type {number} */
  #timeoutMs
  /** @type {AbortSignal | undefined} */
  #signal

  /**
   * 用显式凭据构造。
   * @param {AstrClientOptions} options
   * @param {() => string} [authResolver] - 懒解析凭据的函数。
   */
  constructor(options, authResolver) {
    this.#authorization = options.authorization ?? ''
    this.#authResolver = authResolver
    this.#baseUrl = (options.baseUrl ?? process.env.ASTR_BASE ?? DEFAULT_BASE_URL).replace(/\/+$/, '')
    this.#timeoutMs = options.timeoutMs ?? 30_000
    this.#signal = options.signal
  }

  /**
   * 从一次工具调用的上下文构造客户端。
   *
   * `headers` 用于 HTTP 传输（读 X-ASTR-AUTH），`env` 用于 stdio 传输（读 ASTR_AUTH）。
   *
   * @param {object} [context]
   * @param {Record<string, string | string[] | undefined>} [context.headers] - 请求头。
   * @param {Record<string, string | undefined>} [context.env] - 环境变量。
   * @param {AbortSignal} [context.signal] - 取消信号。
   * @param {number} [context.timeoutMs] - 覆盖默认超时。
   * @param {string} [context.baseUrl] - 覆盖平台地址。
   * @returns {AstrClient}
   * @throws {AstrError} 缺少凭据时抛 AUTH_MISSING（不在此处抛，延迟到首次请求更友好：见 usage）。
   */
  static from(context = {}) {
    return new AstrClient(
      {
        baseUrl: context.baseUrl ?? process.env.ASTR_BASE,
        timeoutMs: context.timeoutMs,
        signal: context.signal,
      },
      // 凭据延迟到请求时解析：这样 tools/list 之类的元数据请求不需要凭据。
      () => resolveAuth(context.headers, context.env ?? process.env),
    )
  }

  /** 当前使用的凭据描述（不含明文），用于自检输出。 */
  describeAuth() {
    return describeAuth(this.#authorization || '<未解析>')
  }

  /**
   * 发出一次请求。
   * @param {string} method
   * @param {string} path
   * @param {object} [options]
   * @param {Record<string, unknown>} [options.query]
   * @param {unknown} [options.body]
   * @param {string} [options.operation] - 错误信息里的操作名。
   * @param {boolean} [options.allowBusinessError] - 把 `{code:-1}` 业务错误原样返回给调用方判断。
   * @returns {Promise<unknown>} 已解包的 `data`。
   */
  async #request(method, path, options = {}) {
    const operation = options.operation ?? `${method} ${path}`
    const authorization = await this.#authorize()
    let result
    try {
      result = await rawRequest({
        baseUrl: this.#baseUrl,
        method,
        path,
        query: options.query,
        body: options.body,
        headers: { Authorization: authorization },
        timeoutMs: this.#timeoutMs,
        signal: this.#signal,
      })
    } catch (error) {
      throw asAstrError(error, 'UPSTREAM_ERROR')
    }
    return unwrap(result, operation, options)
  }

  /** 解析凭据（懒解析，只做一次）。 */
  async #authorize() {
    if (this.#authorization !== '') return this.#authorization
    if (this.#authResolver === undefined) {
      throw new AstrError('AUTH_MISSING', '没有提供 meideng-astr 凭据。')
    }
    this.#authorization = this.#authResolver()
    return this.#authorization
  }

  // ---------------------------------------------------------------- 读接口

  /**
   * 列目录。`group` 为空串表示根目录。
   * @param {string} [groupId=''] - 分组 id；根目录传空串。
   * @returns {Promise<{ groups: any[], scripts: any[] }>}
   */
  async list(groupId = '') {
    const data = await this.#request('GET', '/scripts/list', {
      query: { group: groupId ?? '' },
      operation: `列目录 ${groupId === '' ? '/' : groupId}`,
    })
    return {
      groups: Array.isArray(data?.groups) ? data.groups : [],
      scripts: Array.isArray(data?.scripts) ? data.scripts : [],
    }
  }

  /**
   * 读脚本详情（含 code）。
   * @param {string} id
   * @returns {Promise<any>}
   */
  async getScript(id) {
    return this.#request('GET', `/scripts/script/${encodeURIComponent(id)}`, {
      operation: `读脚本 ${id}`,
    })
  }

  /**
   * 内容搜索（跨全部脚本）。
   * @param {{ text: string, cases?: 0|1, word?: 0|1, reg?: 0|1, after?: string }} params
   * @returns {Promise<{ data: { data: any[], haveNext: boolean } }>}
   */
  async searchContent(params) {
    const data = await this.#request('GET', '/scripts/content-search', {
      query: {
        text: params.text,
        ...(params.cases === undefined ? {} : { cases: params.cases }),
        ...(params.word === undefined ? {} : { word: params.word }),
        ...(params.reg === undefined ? {} : { reg: params.reg }),
        ...(params.after === undefined ? {} : { after: params.after }),
      },
      operation: `内容搜索 ${params.text}`,
    })
    return {
      data: Array.isArray(data?.data) ? data.data : [],
      haveNext: Boolean(data?.haveNext),
    }
  }

  /**
   * 按名字查找脚本（`GET /scripts/search`）。
   *
   * 与 {@link searchContent} 的区别：
   * - `searchContent` 搜的是**脚本内容**，返回命中的代码；
   * - 本方法搜的是**脚本名**，只返回 id / name / path，用来先定位再读取。
   *
   * 服务端行为的实测结论（2026-12，真实平台）：
   * 1. **固定最多返回 10 条**，`limit` / `page` / `offset` / `skip` 都被忽略，
   *    因此结果可能被截断且**没有任何分页字段**可用来翻页；
   * 2. `s` 为空会返回「前 10 条全部脚本」，不是空集 —— 所以这里强制要求非空，
   *    否则调用方很容易被无关结果淹没；
   * 3. `s` 按名字子串匹配，且**区分大小写**（`10_` 能命中，`10_%` 命中 0 条）；
   * 4. `type` 用于按类型过滤，实测 `task` 有效；`group` 恒为空（分组不在结果里）。
   *
   * @param {{ s?: string, type?: 'task'|'hook'|'comment'|'group' }} params
   * @returns {Promise<{ items: any[], truncated: boolean }>} `truncated` 表示很可能还有更多结果。
   */
  async searchScripts(params) {
    const s = typeof params?.s === 'string' ? params.s.trim() : ''
    if (s === '') {
      throw new AstrError('INVALID_TARGET', '搜索关键词 s 不能为空：留空会返回前 10 条无关脚本。', {
        hint: '传脚本名的一部分，例如 "10_" 或 "统计"。',
      })
    }
    const type = typeof params?.type === 'string' && params.type !== '' ? params.type : undefined
    const data = await this.#request('GET', '/scripts/search', {
      query: { s, ...(type === undefined ? {} : { type }) },
      operation: `按名称查找 ${s}`,
    })
    const items = Array.isArray(data) ? data : []
    // 服务端上限 10 条且无分页标志：正好 10 条时只能保守认为可能还有更多。
    return { items, truncated: items.length >= SEARCH_PAGE_LIMIT }
  }

  /** 当前登录用户名，可用作凭据自检。 */
  async getUserName() {
    return this.#request('GET', '/get_user_name', { operation: '读取当前用户名' })
  }

  // ---------------------------------------------------------------- 锁接口

  /**
   * 加锁。
   * @param {string} id
   * @returns {Promise<{ gotLock: 0|1, lockOwner?: string, lockToken?: string }>}
   */
  async lockScript(id) {
    return this.#request('POST', '/scripts/lock_script', {
      body: { id },
      operation: `加锁 ${id}`,
    })
  }

  /**
   * 解锁。
   * @param {string} id
   * @param {string} lockToken
   */
  async unlockScript(id, lockToken) {
    return this.#request('POST', '/scripts/unlock_script', {
      body: { id, lockToken },
      operation: `解锁 ${id}`,
    })
  }

  /**
   * 偷锁（会顶掉别人的锁，破坏性）。
   * @param {string} id
   */
  async stealLock(id) {
    return this.#request('POST', '/scripts/steal_lock', {
      body: { id },
      operation: `偷锁 ${id}`,
    })
  }

  /**
   * 加锁，失败则抛 LOCKED_BY_OTHER。
   * @param {string} id
   * @param {string} [label] - 报错时显示的脚本名。
   * @returns {Promise<string>} lockToken。
   */
  async requireLock(id, label) {
    const lock = await this.lockScript(id)
    if (lock?.gotLock !== 1 || typeof lock?.lockToken !== 'string') {
      throw new AstrError(
        'LOCKED_BY_OTHER',
        `${label ?? id} 被 ${lock?.lockOwner || '其他人'} 锁定，无法修改。`,
        {
          details: { id, lockOwner: lock?.lockOwner ?? undefined },
          hint: '不要自动抢锁。告知用户锁的持有者，或由用户明确同意后用 astr_steal_lock。',
        },
      )
    }
    return lock.lockToken
  }

  /**
   * 按次加锁执行一个写操作，无论成败都尝试解锁。
   *
   * 这是本实现对 VS Code 扩展锁语义的核心改动：锁的持有窗口只有一次网络往返。
   *
   * @template T
   * @param {string} id
   * @param {(lockToken: string) => Promise<T>} action
   * @param {object} [options]
   * @param {string} [options.label] - 报错用脚本名。
   * @param {boolean} [options.keepLock] - 为 true 时不自动解锁（供长事务显式使用）。
   * @returns {Promise<{ result: T, lockReleased: boolean }>}
   */
  async withLock(id, action, options = {}) {
    const lockToken = await this.requireLock(id, options.label)
    let result
    try {
      result = await action(lockToken)
    } catch (error) {
      await this.#safeUnlock(id, lockToken)
      throw error
    }
    if (options.keepLock === true) {
      return { result, lockReleased: false }
    }
    const lockReleased = await this.#safeUnlock(id, lockToken)
    return { result, lockReleased }
  }

  /** 解锁失败不影响主流程，但要让调用方知道。 */
  async #safeUnlock(id, lockToken) {
    try {
      await this.unlockScript(id, lockToken)
      return true
    } catch {
      return false
    }
  }

  // ---------------------------------------------------------------- 写接口

  /**
   * 更新脚本内容（需要 lockToken）。
   * @param {string} id
   * @param {string} code
   * @param {string} lockToken
   */
  async updateScript(id, code, lockToken) {
    return this.#request('PATCH', `/scripts/script/${encodeURIComponent(id)}`, {
      body: { code, lockToken },
      operation: `保存脚本 ${id}`,
    })
  }

  /**
   * 新建脚本（服务端固定 type=task）。
   * @param {string} name
   * @param {string} [groupId=''] - 空串表示根。
   * @returns {Promise<string>} 新建脚本的 id。
   */
  async createScript(name, groupId = '') {
    const data = await this.#request('POST', '/scripts/create-script', {
      body: { group: groupId.length > 0 ? groupId : null, name, type: 'task' },
      operation: `新建脚本 ${name}`,
    })
    if (typeof data !== 'string') {
      throw new AstrError('UPSTREAM_ERROR', '新建脚本返回的 id 不是字符串。', {
        details: { received: data === null ? 'null' : typeof data },
      })
    }
    return data
  }

  /**
   * 新建分组。
   * @param {string} name
   * @param {string} [groupId=''] - 父分组；空串表示根。
   * @returns {Promise<string>} 新建分组的 id。
   */
  async createGroup(name, groupId = '') {
    const data = await this.#request('POST', '/scripts/create-group', {
      body: { name, group: groupId.length > 0 ? groupId : null },
      operation: `新建分组 ${name}`,
    })
    if (typeof data !== 'string') {
      throw new AstrError('UPSTREAM_ERROR', '新建分组返回的 id 不是字符串。', {
        details: { received: data === null ? 'null' : typeof data },
      })
    }
    return data
  }

  /**
   * 重命名脚本。
   * @param {string} id
   * @param {string} name
   */
  async renameScript(id, name) {
    return this.#request('PATCH', `/scripts/rename/${encodeURIComponent(id)}`, {
      body: { name },
      operation: `重命名脚本 ${id}`,
    })
  }

  /**
   * 重命名分组。
   * @param {string} id
   * @param {string} name
   */
  async renameGroup(id, name) {
    return this.#request('PATCH', `/scripts/group/${encodeURIComponent(id)}`, {
      body: { name },
      operation: `重命名分组 ${id}`,
    })
  }

  // ---------------------------------------------------------------- 执行接口

  /**
   * 立即运行（可能直接跑，也可能进审核）。
   *
   * **锁的实测行为**（2026-12 真实平台）：
   * - **完全不传 `lockToken` 字段** —— 正常运行，返回 `taskId`；
   * - 传 `lockToken: ""` 或无效值 —— 报 `{code:-101, 无法发布脚本，可能已被偷锁}`。
   *
   * 所以运行本身**不需要加锁**，"不传"和"传空串"是两种结果，
   * 这里必须在不提供 token 时把字段整个省略，不能写成空串。
   *
   * `at`/`priority` 沿用扩展里的固定值。`at` 取「今天零点的毫秒时间戳」。
   *
   * @param {string} id
   * @param {string} code
   * @param {string} [lockToken] - 可选；仅在已持有有效锁时传。不传等于跳过锁校验。
   * @returns {Promise<{ running?: boolean, taskId?: string, reviewRecordId?: string, raw: unknown }>}
   */
  async codeReviewTest(id, code, lockToken) {
    const data = await this.#request('POST', '/code_review/test', {
      body: {
        id,
        code,
        // 关键：只有确实持锁才带这个字段（空串会被服务端判定为「被偷锁」而拒绝）。
        ...(typeof lockToken === 'string' && lockToken !== '' ? { lockToken } : {}),
        at: Math.floor(Date.now() / 86_400_000) * 86_400_000,
        priority: 1,
      },
      operation: `运行脚本 ${id}`,
    })
    return {
      running: Boolean(data?.running),
      taskId: typeof data?.taskId === 'string' ? data.taskId : undefined,
      reviewRecordId: typeof data?.reviewRecordId === 'string' ? data.reviewRecordId : undefined,
      raw: data,
    }
  }

  /**
   * 任务详情。
   *
   * 真实响应**不含 stdout/stderr**，只有 `_id/type/scheduleId/scheduleAt/priority/status/name`；
   * 日志必须另走 {@link getTaskLog}。
   *
   * 任务不存在时平台返回 HTTP 200 + `{code:-1, message:"...reading 'scheduleId'"}`，
   * 这里显式转成 `NOT_FOUND`，避免上层把「不存在」误判成「还在跑」。
   *
   * @param {string} id
   * @throws {AstrError} NOT_FOUND
   */
  async getTaskDetail(id) {
    const data = await this.#request('GET', `/task/task/${encodeURIComponent(id)}`, {
      operation: `读取任务 ${id}`,
      allowBusinessError: true,
    })
    if (data === undefined || data === null || typeof data?._id !== 'string') {
      throw new AstrError('NOT_FOUND', `任务不存在: ${id}`, {
        details: { taskId: id },
        hint: 'taskId 必须是 astr_run 返回的那个 id；任务过期或 id 抄错都会得到这个错误。',
      })
    }
    return data
  }

  /**
   * 读取任务日志的一个窗口。
   *
   * **实测语义**（2026-12 真实平台）：
   * - `position` 是**字节偏移**，不是字符数。服务端按该偏移从日志文件里切一段返回；
   *   返回的 `position` 是这一次切到的**文件末尾字节偏移**。
   * - `count` 对返回内容**没有任何影响**（实测 0/1/5/99 结果完全一致），
   *   仅为与 VS Code 扩展的调用形态保持一致而保留。
   * - 任务不存在或该流还没有内容时，返回 `{position: 0, data: ""}`（HTTP 200），不报错。
   * - `position` 超过文件长度时，原样返回该 position 和空串。
   *
   * 因为服务端**按字节切**，如果调用方只消费返回内容的一部分，
   * 必须按自己「实际消费的字节数」推进 position，否则会跳字或切坏多字节字符。
   * 这一条由 `mcp/tools.mjs` 负责，见 `astr_task`。
   *
   * @param {string} taskId
   * @param {'stdout'|'stderr'} type
   * @param {number} [position=0] - 起始字节偏移。
   * @param {number} [count=0] - 兼容参数，服务端忽略。
   * @returns {Promise<{ data: string, position: number }>}
   */
  async getTaskLog(taskId, type, position = 0, count = 0) {
    const data = await this.#request('GET', '/task/log', {
      query: { path: `${taskId}.${type}`, position, count },
      operation: `读取任务日志 ${taskId}.${type}`,
    })
    return {
      data: typeof data?.data === 'string' ? data.data : '',
      position: typeof data?.position === 'number' ? data.position : position,
    }
  }

  // ---------------------------------------------------------------- 路径解析

  /**
   * 把 `{ id }` 或 `{ path }` 解析成稳定的脚本信息。
   *
   * @param {string} target - 24 位 id 或从根开始的路径。
   * @returns {Promise<{ id: string, name: string, type: string, path: string }>}
   * @throws {AstrError} NOT_FOUND / AMBIGUOUS_PATH / INVALID_TARGET。
   */
  async resolveTarget(target) {
    const value = String(target ?? '').trim()
    if (value === '') {
      throw new AstrError('INVALID_TARGET', 'target 不能为空。')
    }
    if (looksLikeId(value)) {
      // id 直达：额外取一次详情，让结果里带 name/path，便于后续用路径交流。
      const detail = await this.getScript(value)
      return {
        id: value,
        name: typeof detail?.name === 'string' ? detail.name : value,
        type: typeof detail?.type === 'string' ? detail.type : 'task',
        path: typeof detail?.name === 'string' ? detail.name : value,
      }
    }
    return this.#resolvePath(value)
  }

  /**
   * 逐级解析路径。
   * @param {string} path
   * @returns {Promise<{ id: string, name: string, type: string, path: string }>}
   */
  async #resolvePath(path) {
    const parts = splitPath(path)
    if (parts.length === 0) {
      throw new AstrError('INVALID_TARGET', `路径为空: ${path}`)
    }
    /** @type {Array<{ _id: string, name: string }>} */
    const ancestors = []
    let groupId = ''

    for (let index = 0; index < parts.length; index += 1) {
      const name = parts[index]
      const isLeaf = index === parts.length - 1
      const currentPath = joinPath(ancestors, name)
      const listing = await this.list(groupId)

      if (isLeaf) {
        // 叶子优先当脚本；只有当它恰好是个分组时，才回报「这是目录」。
        const scripts = listing.scripts
        const groups = listing.groups
        const scriptHit = scripts.filter((entry) => entry?.name === name)
        if (scriptHit.length === 1) {
          const hit = scriptHit[0]
          if (typeof hit?._id !== 'string') {
            throw new AstrError('UPSTREAM_ERROR', `服务端返回的脚本缺少 _id: ${currentPath}`)
          }
          return {
            id: hit._id,
            name: typeof hit.name === 'string' ? hit.name : name,
            type: typeof hit.type === 'string' ? hit.type : 'task',
            path: currentPath,
          }
        }
        if (scriptHit.length > 1) {
          throw new AstrError('AMBIGUOUS_PATH', `路径重名，无法确定指向哪个脚本: ${currentPath}`, {
            details: {
              name,
              candidates: scriptHit.map((hit) => ({ id: hit?._id, type: hit?.type })),
            },
            hint: 'astr 允许同目录重名；请改用候选 id 调用。',
          })
        }
        if (groups.some((entry) => entry?.name === name)) {
          throw new AstrError('INVALID_TARGET', `${currentPath} 是一个分组，不是脚本。`, {
            hint: '用 astr_list 查看该分组下的脚本。',
          })
        }
        throw new AstrError('NOT_FOUND', `路径不存在: ${currentPath}`, {
          details: {
            missing: name,
            parentCandidates: [
              ...listing.scripts.map((entry) => entry?.name),
              ...listing.groups.map((entry) => `${entry?.name}/`),
            ]
              .filter((candidate) => typeof candidate === 'string')
              .slice(0, 50),
          },
        })
      }

      // 中间层必须是分组。
      const hit = pickUnique(listing.groups, name, currentPath)
      ancestors.push({ _id: hit._id, name })
      groupId = hit._id
    }

    throw new AstrError('NOT_FOUND', `路径不存在: ${path}`)
  }

  /**
   * 解析一个分组路径，用于「在某个目录下新建」。
   * @param {string} target - 分组 id 或路径；空串/`/` 表示根。
   * @returns {Promise<{ id: string, path: string }>}
   */
  async resolveGroup(target) {
    const value = String(target ?? '').trim()
    if (value === '' || value === '/' || value === '.') {
      return { id: '', path: '/' }
    }
    if (looksLikeId(value)) {
      return { id: value, path: value }
    }
    const parts = splitPath(value)
    /** @type {Array<{ _id: string, name: string }>} */
    const ancestors = []
    let groupId = ''
    for (const name of parts) {
      const currentPath = joinPath(ancestors, name)
      const listing = await this.list(groupId)
      const hit = pickUnique(listing.groups, name, currentPath)
      ancestors.push({ _id: hit._id, name })
      groupId = hit._id
    }
    return { id: groupId, path: `/${parts.join('/')}` }
  }
}
