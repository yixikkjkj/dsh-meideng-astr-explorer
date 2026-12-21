/**
 * 假 astr 平台：按真实接口形状回应，用于端到端测试。
 *
 * 只实现被本 server 用到的 15 个接口，并刻意复刻两个易错点：
 * - `/scripts/list?group=` 的空 group 表示根目录；
 * - `/task/log` 是 `(position, count)` 的窗口式读取。
 *
 * @module test/fake-astr
 */

import { createServer } from 'node:http'

/** 期望的凭据（Basic dXNlcjpwYXNz 即 user:pass）。 */
export const EXPECTED_AUTH = 'Basic ' + Buffer.from('user:pass', 'utf8').toString('base64')

/** 脚本 id 用 24 位十六进制，和真实平台一致。 */
const ROOT = '000000000000000000000001'
const GROUP_TEMP = '000000000000000000000002'
const GROUP_SUB = '000000000000000000000003'
const SCRIPT_HELLO = '000000000000000000000010'
const SCRIPT_DUP_A = '000000000000000000000011'
const SCRIPT_DUP_B = '000000000000000000000012'
const TASK_ID = '000000000000000000000020'

/** 可变状态：测试会改写脚本内容与任务输出。 */
export function createState() {
  return {
    scripts: new Map([
      [
        SCRIPT_HELLO,
        {
          _id: SCRIPT_HELLO,
          name: 'hello',
          type: 'task',
          group: GROUP_TEMP,
          code: 'console.log("hello")\n',
        },
      ],
      [
        SCRIPT_DUP_A,
        { _id: SCRIPT_DUP_A, name: 'dup', type: 'task', group: GROUP_TEMP, code: '// a\n' },
      ],
      [
        SCRIPT_DUP_B,
        { _id: SCRIPT_DUP_B, name: 'dup', type: 'hook', group: GROUP_TEMP, code: '// b\n' },
      ],
    ]),
    groups: new Map([
      [GROUP_TEMP, { _id: GROUP_TEMP, name: 'temp', group: ROOT }],
      [GROUP_SUB, { _id: GROUP_SUB, name: 'sub', group: GROUP_TEMP }],
    ]),
    locks: new Map(),
    tasks: new Map([
      [
        TASK_ID,
        {
          _id: TASK_ID,
          name: 'hello',
          type: 'task',
          status: 'done',
          stdout: 'line1\nline2\n',
          stderr: '',
        },
      ],
    ]),
    /** 记录收到的写请求，便于断言。 */
    journal: [],
    nextId: 100,
    /** 预置一把别人的锁。 */
    foreignLocks: new Map(),
  }
}

/** 生成新的 24 位 id。 */
function nextObjectId(state) {
  state.nextId += 1
  return String(state.nextId).padStart(24, '0')
}

/**
 * 启动假服务器。
 * @param {ReturnType<typeof createState>} [state]
 * @param {{ port?: number }} [options] - 默认让系统分配端口。
 * @returns {Promise<{ url: string, close: () => Promise<void>, state: ReturnType<typeof createState> }>}
 */
export async function startFakeAstr(state = createState(), options = {}) {
  const server = createServer(async (request, response) => {
    const url = new URL(request.url ?? '/', 'http://localhost')
    const send = (status, payload) => {
      const text = JSON.stringify(payload)
      response.writeHead(status, {
        'Content-Type': 'application/json',
        'Content-Length': String(Buffer.byteLength(text)),
      })
      response.end(text)
    }

    if (request.headers.authorization !== EXPECTED_AUTH) {
      response.writeHead(401, { 'WWW-Authenticate': 'Basic realm="LDAP"' })
      response.end('<html>401 Unauthorized</html>')
      return
    }

    let body
    if (request.method !== 'GET') {
      const chunks = []
      for await (const chunk of request) chunks.push(chunk)
      const text = Buffer.concat(chunks).toString('utf8')
      body = text === '' ? {} : JSON.parse(text)
      state.journal.push({ method: request.method, path: url.pathname, body, query: url.search })
    }

    const path = url.pathname.replace(/^\/api/, '')

    // GET /get_user_name
    if (path === '/get_user_name' && request.method === 'GET') {
      send(200, { ok: 1, data: 'user' })
      return
    }

    // GET /scripts/list
    if (path === '/scripts/list' && request.method === 'GET') {
      const groupId = url.searchParams.get('group') ?? ''
      const groups = [...state.groups.values()]
        .filter((group) => group.group === (groupId === '' ? ROOT : groupId))
        .map((group) => ({ _id: group._id, name: group.name, type: 'group' }))
      const scripts = [...state.scripts.values()]
        .filter((script) => script.group === (groupId === '' ? ROOT : groupId))
        .map((script) => ({ _id: script._id, name: script.name, type: script.type }))
      send(200, { ok: 1, data: { groups, scripts } })
      return
    }

    // GET /scripts/script/:id
    const scriptMatch = /^\/scripts\/script\/([^/]+)$/.exec(path)
    if (scriptMatch !== null) {
      const script = state.scripts.get(scriptMatch[1])
      if (script === undefined) {
        send(404, { ok: 0, message: '脚本不存在' })
        return
      }
      if (request.method === 'GET') {
        send(200, { ok: 1, data: script })
        return
      }
      // PATCH 需要有效 lockToken
      if (request.method === 'PATCH') {
        const expected = state.locks.get(script._id)
        if (expected === undefined || expected !== body.lockToken) {
          send(400, { ok: 0, message: '锁无效' })
          return
        }
        script.code = body.code
        send(200, { ok: 1 })
        return
      }
    }

    // POST /scripts/lock_script
    if (path === '/scripts/lock_script' && request.method === 'POST') {
      const id = body.id
      const foreign = state.foreignLocks.get(id)
      if (foreign !== undefined) {
        send(200, { ok: 1, data: { gotLock: 0, lockOwner: foreign } })
        return
      }
      const token = `token-${nextObjectId(state)}`
      state.locks.set(id, token)
      send(200, { ok: 1, data: { gotLock: 1, lockOwner: 'user', lockToken: token } })
      return
    }

    // POST /scripts/unlock_script
    if (path === '/scripts/unlock_script' && request.method === 'POST') {
      const current = state.locks.get(body.id)
      if (current !== undefined && current === body.lockToken) {
        state.locks.delete(body.id)
      }
      send(200, { ok: 1 })
      return
    }

    // POST /scripts/steal_lock
    if (path === '/scripts/steal_lock' && request.method === 'POST') {
      const previousOwner = state.foreignLocks.get(body.id) ?? 'unknown'
      state.foreignLocks.delete(body.id)
      const token = `token-${nextObjectId(state)}`
      state.locks.set(body.id, token)
      send(200, { ok: 1, data: { gotLock: 1, lockOwner: previousOwner, lockToken: token } })
      return
    }

    // POST /scripts/create-script
    if (path === '/scripts/create-script' && request.method === 'POST') {
      const id = nextObjectId(state)
      state.scripts.set(id, {
        _id: id,
        name: body.name,
        type: body.type ?? 'task',
        group: body.group ?? ROOT,
        code: '',
      })
      send(200, { ok: 1, data: id })
      return
    }

    // POST /scripts/create-group
    if (path === '/scripts/create-group' && request.method === 'POST') {
      const id = nextObjectId(state)
      state.groups.set(id, { _id: id, name: body.name, group: body.group ?? ROOT })
      send(200, { ok: 1, data: id })
      return
    }

    // PATCH /scripts/rename/:id
    const renameMatch = /^\/scripts\/rename\/([^/]+)$/.exec(path)
    if (renameMatch !== null && request.method === 'PATCH') {
      const script = state.scripts.get(renameMatch[1])
      if (script === undefined) {
        send(404, { ok: 0, message: '脚本不存在' })
        return
      }
      script.name = body.name
      send(200, { ok: 1 })
      return
    }

    // PATCH /scripts/group/:id
    const groupMatch = /^\/scripts\/group\/([^/]+)$/.exec(path)
    if (groupMatch !== null && request.method === 'PATCH') {
      const group = state.groups.get(groupMatch[1])
      if (group === undefined) {
        send(404, { ok: 0, message: '分组不存在' })
        return
      }
      group.name = body.name
      send(200, { ok: 1 })
      return
    }

    // POST /code_review/test
    // 复刻真实平台（实测 2026-12）：
    // - 不传 lockToken 字段 -> 正常运行；
    // - 传了 lockToken 但不是当前有效锁 -> {code:-101, 无法发布脚本}。
    if (path === '/code_review/test' && request.method === 'POST') {
      if (body.lockToken !== undefined && body.lockToken !== '') {
        const expected = state.locks.get(body.id)
        if (expected === undefined || expected !== body.lockToken) {
          send(200, { code: -101, message: '无法发布脚本，可能已被偷锁' })
          return
        }
      }
      // 名为 review 的脚本进入审核；其余直接跑。
      const script = state.scripts.get(body.id)
      if (script?.name === 'review') {
        send(200, { ok: 1, data: { running: false, reviewRecordId: 'review-1' } })
        return
      }
      const taskId = nextObjectId(state)
      state.tasks.set(taskId, {
        _id: taskId,
        name: script?.name ?? 'task',
        type: 'task',
        status: 'running',
        // 记录本次实际执行的代码，便于断言「跑的是传入的 code 还是已保存内容」
        code: typeof body.code === 'string' ? body.code : '',
        stdout: 'started\n',
        stderr: '',
      })
      send(200, { ok: 1, data: { running: true, taskId } })
      return
    }

    // GET /task/task/:id
    // 复刻真实平台：任务不存在时返回 HTTP 200 + {code:-1,message}，
    // 既没有 ok 也没有 data（这个形状曾让旧实现把「不存在」当成「还在跑」）。
    const taskMatch = /^\/task\/task\/([^/]+)$/.exec(path)
    if (taskMatch !== null && request.method === 'GET') {
      const task = state.tasks.get(taskMatch[1])
      if (task === undefined) {
        send(200, { code: -1, message: "Cannot read properties of null (reading 'scheduleId')" })
        return
      }
      // 真实详情不含 stdout/stderr，日志必须另走 /task/log。
      send(200, {
        ok: 1,
        data: {
          _id: task._id,
          type: 'test',
          scheduleId: 'schedule-1',
          scheduleAt: 0,
          priority: 1,
          status: task.status,
          name: task.name,
        },
      })
      return
    }

    // GET /task/log?path=<id>.stdout&position=<n>&count=<k>
      // 复刻真实平台语义（实测 2026-12）：
      // - position 是**字节偏移**，服务端按字节切（不是字符）；
      // - count 对结果没有任何影响；
      // - 任务不存在时返回 HTTP 200 + {ok:1,data:{position:0,data:""}}，不是 404。
      if (path === '/task/log' && request.method === 'GET') {
        const logPath = url.searchParams.get('path') ?? ''
        const position = Number.parseInt(url.searchParams.get('position') ?? '0', 10)
        const dot = logPath.lastIndexOf('.')
        const taskId = logPath.slice(0, dot)
        const kind = logPath.slice(dot + 1)
        const task = state.tasks.get(taskId)
        if (task === undefined) {
          send(200, { ok: 1, data: { data: '', position: 0 } })
          return
        }
        const full = kind === 'stderr' ? task.stderr : task.stdout
        const buffer = Buffer.from(full, 'utf8')
        const start = Math.max(0, Math.min(position, buffer.length))
        const slice = buffer.subarray(start).toString('utf8')
        send(200, { ok: 1, data: { data: slice, position: buffer.length } })
        return
      }

    // GET /scripts/search?s=<关键词>&type=<类型>
    // 复刻真实平台的两个坑：固定最多 10 条；s 为空时返回前 10 条而不是空集。
    if (path === '/scripts/search' && request.method === 'GET') {
      const keyword = url.searchParams.get('s') ?? ''
      const type = url.searchParams.get('type') ?? ''
      const hits = [...state.scripts.values()]
        .filter((script) => (type === '' ? true : script.type === type))
        .filter((script) => (keyword === '' ? true : script.name.includes(keyword)))
        .slice(0, 10)
        .map((script) => {
          const ancestors = []
          let cursor = script.group
          while (cursor !== ROOT && cursor !== undefined) {
            const group = state.groups.get(cursor)
            if (group === undefined) break
            ancestors.unshift({ _id: group._id, name: group.name, group: group.group })
            cursor = group.group
          }
          return { _id: script._id, name: script.name, path: ancestors }
        })
      send(200, { ok: 1, data: hits })
      return
    }

    // GET /scripts/content-search
    if (path === '/scripts/content-search' && request.method === 'GET') {
      const text = url.searchParams.get('text') ?? ''
      const hits = [...state.scripts.values()]
        .filter((script) => script.code.includes(text))
        .map((script) => {
          const ancestors = []
          let cursor = script.group
          while (cursor !== ROOT && cursor !== undefined) {
            const group = state.groups.get(cursor)
            if (group === undefined) break
            ancestors.unshift({ _id: group._id, name: group.name, group: group.group })
            cursor = group.group
          }
          return {
            _id: script._id,
            name: script.name,
            code: script.code,
            path: ancestors,
          }
        })
      send(200, { ok: 1, data: { data: hits, haveNext: false } })
      return
    }

    send(404, { ok: 0, message: `未实现的接口: ${request.method} ${path}` })
  })

  await new Promise((resolve) => server.listen(options.port ?? 0, '127.0.0.1', resolve))
  const address = server.address()
  const port = typeof address === 'object' && address !== null ? address.port : 0

  return {
    url: `http://127.0.0.1:${port}/api`,
    state,
    close: () =>
      new Promise((resolve) => {
        server.close(() => resolve())
        server.closeAllConnections?.()
      }),
  }
}

/** 测试里常用的固定 id。 */
export const IDS = Object.freeze({
  ROOT,
  GROUP_TEMP,
  GROUP_SUB,
  SCRIPT_HELLO,
  SCRIPT_DUP_A,
  SCRIPT_DUP_B,
  TASK_ID,
})