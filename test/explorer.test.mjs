/**
 * Astr Explorer (DSH Host half) tests.
 *
 * The integration cases use a local fake astr HTTP server, so they exercise
 * the vendored AstrClient transport without depending on another package.
 * They assert that listing
 * and reading never acquire a lock and never touch a colleague's lock.
 */

import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { after, before, describe, it } from 'node:test'
import {
  AstrExplorer,
  ExplorerRequestError,
  errorPayload,
  normalizeListing,
  normalizeScript,
  statusForErrorCode,
} from '../lib/service.mjs'
import {
  inspectHostAuthorization,
  pickPowerShellEnv,
  resolveHostAuthorization,
} from '../lib/credentials.mjs'
import { AstrAccount, ExplorerStoreUnavailableError } from '../lib/account.mjs'
import { apply } from '../index.js'
import { AstrError } from '../lib/astr/errors.mjs'
import {
  VIEW_STORAGE_KEY,
  clearStoredView,
  normalizeStoredView,
  readStoredView,
  writeStoredView,
} from '../src/client/view-state.js'
import { EXPECTED_AUTH, IDS, createState, startFakeAstr } from './fake-astr.mjs'

const FAST = { timeoutMs: 5000 }

describe('Astr Explorer: Host read-only service', () => {
  /** @type {Awaited<ReturnType<typeof startFakeAstr>>} */
  let fake
  /** @type {AstrExplorer} */
  let explorer

  before(async () => {
    fake = await startFakeAstr()
    explorer = new AstrExplorer({
      baseUrl: fake.url,
      timeoutMs: FAST.timeoutMs,
      getAuthorization: () => EXPECTED_AUTH,
    })
  })

  after(async () => {
    await fake.close()
  })

  it('lists root, nested groups, and duplicate script names keyed by id', async () => {
    const root = await explorer.list('')
    assert.equal(root.groupId, '')
    assert.deepEqual(root.groups, [{ id: IDS.GROUP_TEMP, name: 'temp', type: 'group' }])
    assert.deepEqual(root.scripts, [])

    const temp = await explorer.list(IDS.GROUP_TEMP)
    assert.deepEqual(temp.groups, [{ id: IDS.GROUP_SUB, name: 'sub', type: 'group' }])
    assert.deepEqual(
      temp.scripts.map((item) => [item.id, item.name, item.type]),
      [
        [IDS.SCRIPT_HELLO, 'hello', 'task'],
        [IDS.SCRIPT_DUP_A, 'dup', 'task'],
        [IDS.SCRIPT_DUP_B, 'dup', 'hook'],
      ],
    )
    assert.equal(new Set(temp.scripts.map((item) => item.id)).size, 3)
  })

  it('reads full saved content with a stable content revision', async () => {
    const first = await explorer.read(IDS.SCRIPT_HELLO)
    assert.deepEqual(first, {
      id: IDS.SCRIPT_HELLO,
      name: 'hello',
      type: 'task',
      code: 'console.log("hello")\n',
      bytes: 21,
      lines: 2,
      revision: first.revision,
    })
    assert.match(first.revision, /^[0-9a-f]{16}$/)

    const again = await explorer.read(IDS.SCRIPT_HELLO)
    assert.equal(again.revision, first.revision)

    const hook = await explorer.read(IDS.SCRIPT_DUP_B)
    assert.equal(hook.name, 'dup')
    assert.equal(hook.type, 'hook')
    assert.equal(hook.code, '// b\n')

    fake.state.scripts.get(IDS.SCRIPT_HELLO).code = 'console.log("changed")\n'
    const changed = await explorer.read(IDS.SCRIPT_HELLO)
    assert.equal(changed.code, 'console.log("changed")\n')
    assert.notEqual(changed.revision, first.revision)
  })

  it('never acquires, releases, or steals a lock while listing and reading', async () => {
    fake.state.journal.length = 0
    fake.state.locks.clear()
    fake.state.foreignLocks.set(IDS.SCRIPT_HELLO, 'colleague')
    try {
      await explorer.list('')
      await explorer.list(IDS.GROUP_TEMP)
      await explorer.read(IDS.SCRIPT_HELLO)
      await explorer.read(IDS.SCRIPT_DUP_A)
      await explorer.read(IDS.SCRIPT_DUP_B)
      assert.equal(fake.state.locks.size, 0, 'Explorer must not hold a lock token')
      assert.equal(fake.state.foreignLocks.get(IDS.SCRIPT_HELLO), 'colleague', 'colleague lock must survive')
      assert.deepEqual(fake.state.journal, [], 'no POST/PATCH request may reach astr')
    } finally {
      fake.state.foreignLocks.delete(IDS.SCRIPT_HELLO)
    }
  })

  it('rejects malformed ids before making a request', async () => {
    await assert.rejects(() => explorer.read(''), ExplorerRequestError)
    await assert.rejects(() => explorer.read(42), ExplorerRequestError)
    await assert.rejects(() => explorer.read('a\u0000b'), ExplorerRequestError)
    await assert.rejects(() => explorer.list(42), ExplorerRequestError)
    await assert.rejects(() => explorer.list('x'.repeat(257)), ExplorerRequestError)
  })

  it('maps upstream and input failures to stable bridge errors', async () => {
    await assert.rejects(
      () => explorer.read('000000000000000000000099'),
      (error) => error instanceof AstrError && error.code === 'NOT_FOUND',
    )
    const missing = errorPayload(new AstrError('NOT_FOUND', 'missing'))
    assert.equal(missing.code, 'NOT_FOUND')
    assert.equal(statusForErrorCode(missing.code), 404)

    const badAuth = new AstrExplorer({
      baseUrl: fake.url,
      timeoutMs: FAST.timeoutMs,
      getAuthorization: () => 'Basic invalid',
    })
    await assert.rejects(
      () => badAuth.list(''),
      (error) => error instanceof AstrError && error.code === 'AUTH_FAILED',
    )
    const auth = errorPayload(new AstrError('AUTH_FAILED', 'upstream detail'))
    assert.equal(auth.code, 'AUTH_FAILED')
    assert.equal(statusForErrorCode(auth.code), 401)
    assert.doesNotMatch(auth.message, /upstream detail/)
  })
})

describe('Astr Explorer: normalization', () => {
  it('keeps duplicate names, ignores unusable ids, and defaults unknown script types', () => {
    const listing = normalizeListing({
      groups: [{ _id: 'g1', name: 'same' }, { _id: 'g2', name: 'same' }, { name: 'no id' }],
      scripts: [
        { _id: 's1', name: 'same', type: 'task' },
        { _id: 's2', name: 'same', type: 'hook' },
        { _id: 's3', name: 'notes', type: 'comment' },
        { _id: 's4', name: 'odd', type: 'future-type' },
      ],
    })
    assert.deepEqual(listing.groups.map((item) => item.id), ['g1', 'g2'])
    assert.deepEqual(listing.scripts.map((item) => item.type), ['task', 'hook', 'comment', 'task'])
  })

  it('normalizes missing or non-string code to an empty document', () => {
    const script = normalizeScript('requested-id', { name: 'draft', type: 'comment' })
    assert.deepEqual({ ...script, revision: 'checked-separately' }, {
      id: 'requested-id',
      name: 'draft',
      type: 'comment',
      code: '',
      bytes: 0,
      lines: 0,
      revision: 'checked-separately',
    })
    assert.equal(normalizeScript('id', { code: 'a\nb\nc' }).lines, 3)
  })
})

describe('Astr Explorer: Host credentials', () => {
  it('parses the supported PowerShell $env lines without executing them', () => {
    const profile = [
      '$env:OTHER = "ignore"',
      '$env:ASTR_USER = \'alice\'',
      '$env:ASTR_PASS="p@ss:with=chars"',
    ].join('\r\n')
    assert.equal(pickPowerShellEnv(profile, 'ASTR_USER'), 'alice')
    assert.equal(pickPowerShellEnv(profile, 'ASTR_PASS'), 'p@ss:with=chars')
    assert.equal(pickPowerShellEnv(profile, 'MISSING'), '')
    assert.equal(pickPowerShellEnv('$env:ASTR_USER = "$(whoami)"', 'ASTR_USER'), '$(whoami)')
  })

  it('keeps the legacy ASTR_AUTH, profile, and process-variable fallback order', async () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), 'astr-explorer-cred-'))
    const profile = path.join(dir, 'profile.ps1')
    writeFileSync(profile, '$env:ASTR_USER = "profile-user"\n$env:ASTR_PASS = "profile-pass"\n', 'utf8')
    try {
      const expected = (value) => `Basic ${Buffer.from(value, 'utf8').toString('base64')}`
      assert.equal(
        await resolveHostAuthorization({ env: { ASTR_AUTH: 'direct-token', ASTR_USER: 'x', ASTR_PASS: 'y' }, files: [profile] }),
        'direct-token',
      )
      assert.equal(
        await resolveHostAuthorization({ env: { ASTR_USER: 'env-user', ASTR_PASS: 'env-pass' }, files: [profile] }),
        expected('profile-user:profile-pass'),
      )
      assert.equal(
        await resolveHostAuthorization({ env: { ASTR_USER: 'env-user', ASTR_PASS: 'env-pass' }, files: [path.join(dir, 'absent.ps1')] }),
        expected('env-user:env-pass'),
      )
      await assert.rejects(
        () => resolveHostAuthorization({ env: {}, files: [path.join(dir, 'absent.ps1')] }),
        (error) => error instanceof AstrError && error.code === 'AUTH_MISSING',
      )
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  it('reads ASTR_AUTH from ctx.credentials before every legacy source', async () => {
    const expected = (value) => `Basic ${Buffer.from(value, 'utf8').toString('base64')}`
    const reads = []
    const credentials = {
      async resolve(ref) {
        reads.push(ref)
        return ref === 'ASTR_AUTH' ? { value: 'vault-user:vault-pass', source: 'file' } : undefined
      },
    }
    const authorization = await resolveHostAuthorization({
      credentials,
      env: { ASTR_AUTH: 'legacy-token', ASTR_USER: 'env-user', ASTR_PASS: 'env-pass' },
      files: [],
    })
    assert.equal(authorization, expected('vault-user:vault-pass'))
    assert.deepEqual(reads, ['ASTR_AUTH'])
  })

  it('accepts an already-normalized ASTR_AUTH from ctx.credentials', async () => {
    const credentials = { async resolve(ref) { return ref === 'ASTR_AUTH' ? { value: 'Basic dmF1bHQ6cGFzcw==', source: 'file' } : undefined } }
    assert.equal(await resolveHostAuthorization({ credentials, env: {}, files: [] }), 'Basic dmF1bHQ6cGFzcw==')
  })

  it('reads ASTR_USER and ASTR_PASS from ctx.credentials together', async () => {
    const expected = (value) => `Basic ${Buffer.from(value, 'utf8').toString('base64')}`
    const reads = []
    const credentials = {
      async resolve(ref) {
        reads.push(ref)
        if (ref === 'ASTR_USER') return { value: 'vault-user', source: 'file' }
        if (ref === 'ASTR_PASS') return { value: 'p@ss:with:colons', source: 'file' }
        return undefined
      },
    }
    const authorization = await resolveHostAuthorization({ credentials, env: { ASTR_AUTH: 'legacy-token' }, files: [] })
    assert.equal(authorization, expected('vault-user:p@ss:with:colons'))
    assert.deepEqual(reads, ['ASTR_AUTH', 'ASTR_USER', 'ASTR_PASS'])
  })

  it('falls back to the PowerShell profile when ctx.credentials has no astr refs', async () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), 'astr-explorer-cred-'))
    const profile = path.join(dir, 'profile.ps1')
    writeFileSync(profile, '$env:ASTR_USER = "profile-user"\n$env:ASTR_PASS = "profile-pass"\n', 'utf8')
    try {
      const expected = (value) => `Basic ${Buffer.from(value, 'utf8').toString('base64')}`
      const credentials = { async resolve() { return undefined } }
      assert.equal(
        await resolveHostAuthorization({ credentials, env: {}, files: [profile] }),
        expected('profile-user:profile-pass'),
      )
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  it('reports an incomplete ASTR_USER/ASTR_PASS pair instead of silently mixing sources', async () => {
    const credentials = {
      async resolve(ref) {
        return ref === 'ASTR_USER' ? { value: 'only-user', source: 'file' } : undefined
      },
    }
    await assert.rejects(
      () => resolveHostAuthorization({ credentials, env: {}, files: [] }),
      (error) => error instanceof AstrError
        && error.code === 'AUTH_MISSING'
        && error.message.includes('ASTR_USER')
        && error.message.includes('ASTR_PASS'),
    )
    await assert.rejects(
      () => resolveHostAuthorization({ credentials: { async resolve() { return undefined } }, env: {}, files: [] }),
      (error) => error instanceof AstrError && error.code === 'AUTH_MISSING',
    )
  })
})

/** In-memory stand-in for dsh-credentials-local, including describe metadata. */
function createCredentialStore(initial = {}, ambient = {}) {
  const values = new Map(Object.entries(initial))
  return {
    values,
    async resolve(ref) {
      const value = values.get(ref)
      if (value !== undefined) return { value, source: 'file' }
      return ambient[ref] === undefined ? undefined : { value: ambient[ref], source: 'env' }
    },
    async describe(ref) {
      const value = values.get(ref)
      if (value !== undefined) return { configured: true, source: 'file', writable: true, masked: '***' }
      return ambient[ref] === undefined
        ? { configured: false, writable: true }
        : { configured: true, source: 'env', writable: true }
    },
    async set(ref, value) {
      if (typeof value !== 'string' || value === '') throw new Error('empty credential')
      values.set(ref, value)
    },
    async unset(ref) {
      values.delete(ref)
    },
  }
}

describe('Astr Explorer: Account form, status, and logout', () => {
  /** @type {Awaited<ReturnType<typeof startFakeAstr>>} */
  let fake
  before(async () => { fake = await startFakeAstr() })
  after(async () => { await fake.close() })

  function accountWith(credentials, env = {}) {
    return new AstrAccount({
      credentials,
      baseUrl: fake.url,
      timeoutMs: 5000,
      resolveOptions: { env, files: [] },
    })
  }

  it('reports missing credentials without exposing any secret material', async () => {
    const status = await accountWith(createCredentialStore()).status()
    assert.deepEqual(status, { configured: false, username: null, source: 'missing', canLogout: false })
  })

  it('logs in with a verified username/password and stores the two refs separately', async () => {
    const store = createCredentialStore()
    const account = accountWith(store)
    const status = await account.login({ username: ' user ', password: 'pass' })
    assert.deepEqual([...store.values.entries()].sort(), [['ASTR_PASS', 'pass'], ['ASTR_USER', 'user']])
    assert.equal(store.values.has('ASTR_AUTH'), false)
    assert.deepEqual(status, { configured: true, username: 'user', source: 'stored', canLogout: true })
    assert.equal(JSON.stringify(status).includes('pass'), false)
  })

  it('rejects empty input and wrong passwords without writing to the store', async () => {
    const store = createCredentialStore()
    const account = accountWith(store)
    for (const input of [
      { username: '', password: 'pass' },
      { username: 'user', password: '' },
      { username: 'bad:name', password: 'pass' },
      { username: 42, password: 'pass' },
    ]) {
      await assert.rejects(() => account.login(input), ExplorerRequestError)
    }
    await assert.rejects(
      () => account.login({ username: 'user', password: 'wrong-password' }),
      (error) => error instanceof AstrError && error.code === 'AUTH_FAILED'
        && !error.message.includes('wrong-password'),
    )
    assert.equal(store.values.size, 0)
  })

  it('status describes stored ASTR_AUTH and extracted Basic username, never the password', async () => {
    const store = createCredentialStore({ ASTR_AUTH: 'vault-user:vault-secret' })
    const status = await accountWith(store).status()
    assert.deepEqual(status, { configured: true, username: 'vault-user', source: 'stored', canLogout: true })
    assert.equal(JSON.stringify(status).includes('vault-secret'), false)
  })

  it('logout removes stored ASTR_* refs and reveals external fallback without claiming to clear it', async () => {
    const store = createCredentialStore({ ASTR_USER: 'user', ASTR_PASS: 'pass', OTHER_SECRET: 'keep-me' })
    const account = accountWith(store)
    const afterLogout = await account.logout()
    assert.deepEqual([...store.values.entries()], [['OTHER_SECRET', 'keep-me']])
    assert.deepEqual(afterLogout, { configured: false, username: null, source: 'missing', canLogout: false })

    const fallbackStore = createCredentialStore(
      { ASTR_USER: 'stored-user', ASTR_PASS: 'stored-pass' },
      { ASTR_AUTH: 'env-user:env-pass' },
    )
    const withFallback = accountWith(fallbackStore)
    const before = await withFallback.status()
    assert.equal(before.username, 'env-user')
    assert.equal(before.source, 'external')
    const after = await withFallback.logout()
    assert.deepEqual(after, { configured: true, username: 'env-user', source: 'external', canLogout: false })
  })

  it('reports STORE_UNAVAILABLE outside a composition with a writable credentials service', async () => {
    const account = accountWith(undefined)
    assert.deepEqual(await account.status(), { configured: false, username: null, source: 'missing', canLogout: false })
    await assert.rejects(() => account.login({ username: 'user', password: 'pass' }), ExplorerStoreUnavailableError)
    await assert.rejects(() => account.logout(), ExplorerStoreUnavailableError)
    const payload = errorPayload(new ExplorerStoreUnavailableError())
    assert.equal(payload.code, 'STORE_UNAVAILABLE')
    assert.equal(statusForErrorCode(payload.code), 503)
  })

  it('resolves ctx.credentials lazily so plugin activation order does not matter', async () => {
    let credentials
    const account = new AstrAccount({
      getCredentials: () => credentials,
      baseUrl: fake.url,
      timeoutMs: 5000,
      resolveOptions: { env: {}, files: [] },
    })
    // Simulates this plugin activating before DSH's credentials row is ready.
    assert.deepEqual(await account.status(), { configured: false, username: null, source: 'missing', canLogout: false })
    await assert.rejects(
      () => account.login({ username: 'user', password: 'pass' }),
      (error) => error instanceof ExplorerStoreUnavailableError && error.reason === 'service-unavailable',
    )

    // Once the Host service is available, the same instance uses it directly.
    credentials = createCredentialStore()
    const status = await account.login({ username: 'user', password: 'pass' })
    assert.deepEqual([...credentials.values.entries()].sort(), [['ASTR_PASS', 'pass'], ['ASTR_USER', 'user']])
    assert.deepEqual(status, { configured: true, username: 'user', source: 'stored', canLogout: true })
    assert.deepEqual(await account.logout(), { configured: false, username: null, source: 'missing', canLogout: false })
    assert.equal(credentials.values.size, 0)
  })

  it('rolls back a partial write and reports the underlying storage failure safely', async () => {
    const store = createCredentialStore()
    const originalSet = store.set.bind(store)
    store.set = async (ref, value) => {
      if (ref === 'ASTR_USER') throw new Error('EACCES: credential file is not writable')
      return originalSet(ref, value)
    }
    const account = accountWith(store)
    await assert.rejects(
      () => account.login({ username: 'user', password: 'pass' }),
      (error) => error instanceof ExplorerStoreUnavailableError
        && error.reason === 'write-failed'
        && error.causeMessage === 'EACCES: credential file is not writable'
        && !error.message.includes('pass'),
    )
    assert.equal(store.values.size, 0)
    const payload = errorPayload(new ExplorerStoreUnavailableError(
      '无法把 meideng-astr 凭据保存到 DSH 凭据库。',
      { reason: 'write-failed', cause: new Error('EACCES: credential file is not writable') },
    ))
    assert.equal(payload.code, 'STORE_UNAVAILABLE')
    assert.equal(payload.message, '无法把 meideng-astr 凭据保存到 DSH 凭据库。')
    assert.match(payload.hint, /credential file is not writable/)
    assert.equal(payload.hint.includes('pass'), false)
  })

  it('inspectHostAuthorization reports missing for incomplete stored refs', async () => {
    const info = await inspectHostAuthorization({
      credentials: createCredentialStore({ ASTR_USER: 'only-user' }),
      env: {},
      files: [],
    })
    assert.deepEqual(info, { configured: false, username: null, source: 'missing', canLogout: false })
  })
})

describe('Astr Explorer: Host bridge routes', () => {
  /** @type {Awaited<ReturnType<typeof startFakeAstr>>} */
  let fake
  /** @type {Map<string, { methods: string[], requestBody: string, fetch: (request: Request) => Promise<Response> }>} */
  let routes
  /** @type {Array<() => unknown>} */
  let disposers
  let previousAuth
  let previousBase
  const credentialReads = []
  /** @type {ReturnType<typeof createCredentialStore>} */
  let store

  before(async () => {
    fake = await startFakeAstr()
    previousAuth = process.env.ASTR_AUTH
    previousBase = process.env.ASTR_BASE
    // A wrong legacy value proves the live routes really use ctx.credentials.
    process.env.ASTR_AUTH = 'wrong-legacy-token'
    delete process.env.ASTR_BASE
    routes = new Map()
    disposers = []
    // Deliberately apply before the credentials service exists: this is the
    // fresh-start ordering that broke the first npm release.
    apply({
      get(name) {
        if (name !== 'credentials') return undefined
        return store
      },
      connection: {
        fetch: {
          register(route) {
            routes.set(route.path, route)
            return () => Promise.resolve()
          },
        },
      },
      effect(fn) {
        disposers.push(fn())
      },
    }, { baseUrl: fake.url, timeoutMs: FAST.timeoutMs })
    store = createCredentialStore({ ASTR_AUTH: 'user:pass' })
    const storedResolve = store.resolve
    store.resolve = async (ref) => {
      credentialReads.push(ref)
      return storedResolve(ref)
    }
  })

  after(async () => {
    for (const dispose of disposers) await dispose()
    if (previousAuth === undefined) delete process.env.ASTR_AUTH
    else process.env.ASTR_AUTH = previousAuth
    if (previousBase === undefined) delete process.env.ASTR_BASE
    else process.env.ASTR_BASE = previousBase
    await fake.close()
  })

  async function post(pathname, body) {
    const route = routes.get(pathname)
    assert.ok(route, `route ${pathname} should be registered`)
    assert.deepEqual(route.methods, ['POST'])
    assert.equal(route.requestBody, 'buffered')
    return route.fetch(new Request(`http://127.0.0.1${pathname}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }))
  }

  it('registers only the list, read, and account routes', () => {
    assert.deepEqual([...routes.keys()].sort(), [
      '/api/astr-explorer/auth/login',
      '/api/astr-explorer/auth/logout',
      '/api/astr-explorer/auth/status',
      '/api/astr-explorer/list',
      '/api/astr-explorer/read',
    ])
  })

  it('serves listings and script reads as JSON, without taking locks', async () => {
    fake.state.journal.length = 0
    const listed = await post('/api/astr-explorer/list', { groupId: IDS.GROUP_TEMP })
    assert.equal(listed.status, 200)
    assert.equal(listed.headers.get('cache-control'), 'no-store')
    const listing = await listed.json()
    assert.equal(listing.ok, true)
    assert.equal(credentialReads.includes('ASTR_AUTH'), true)
    assert.equal(listing.value.groups[0].id, IDS.GROUP_SUB)
    assert.equal(listing.value.scripts.filter((item) => item.name === 'dup').length, 2)

    const read = await post('/api/astr-explorer/read', { scriptId: IDS.SCRIPT_HELLO })
    assert.equal(read.status, 200)
    assert.equal(read.headers.get('cache-control'), 'no-store')
    const script = await read.json()
    assert.equal(script.ok, true)
    assert.equal(script.value.name, 'hello')
    assert.equal(script.value.code, 'console.log("hello")\n')
    assert.deepEqual(fake.state.journal, [])
  })

  it('returns structured 400/404 responses instead of throwing across the bridge', async () => {
    for (const [pathname, body] of [
      ['/api/astr-explorer/list', '{not json'],
      ['/api/astr-explorer/list', '[]'],
      ['/api/astr-explorer/list', { groupId: 7 }],
      ['/api/astr-explorer/read', {}],
    ]) {
      const response = await post(pathname, body)
      assert.equal(response.status, 400, `${pathname} ${JSON.stringify(body)}`)
      const payload = await response.json()
      assert.equal(payload.ok, false)
      assert.equal(payload.error.code, 'BAD_REQUEST')
    }

    const missing = await post('/api/astr-explorer/read', { scriptId: '000000000000000000000099' })
    assert.equal(missing.status, 404)
    const missingPayload = await missing.json()
    assert.equal(missingPayload.ok, false)
    assert.equal(missingPayload.error.code, 'NOT_FOUND')
    assert.ok(missingPayload.error.hint)
  })

  it('serves account status, verified login, and logout over the same-origin bridge without returning secrets', async () => {
    const statusResponse = await post('/api/astr-explorer/auth/status', {})
    assert.equal(statusResponse.status, 200)
    assert.equal(statusResponse.headers.get('cache-control'), 'no-store')
    const status = await statusResponse.json()
    assert.deepEqual(status.value, { configured: true, username: 'user', source: 'stored', canLogout: true })
    assert.equal(JSON.stringify(status).includes('user:pass'), false)

    // Remove ambient sources for this assertion so logout reveals the form.
    const savedEnv = {
      AUTH: process.env.ASTR_AUTH,
      USER: process.env.ASTR_USER,
      PASS: process.env.ASTR_PASS,
      PROFILE: process.env.USERPROFILE,
    }
    delete process.env.ASTR_AUTH
    delete process.env.ASTR_USER
    delete process.env.ASTR_PASS
    process.env.USERPROFILE = path.join(os.tmpdir(), 'astr-explorer-no-such-home')
    try {
      const logoutResponse = await post('/api/astr-explorer/auth/logout', {})
      assert.equal(logoutResponse.status, 200)
      assert.deepEqual((await logoutResponse.json()).value, { configured: false, username: null, source: 'missing', canLogout: false })
      assert.equal(store.values.size, 0)

      const badLogin = await post('/api/astr-explorer/auth/login', { username: 'user', password: 'wrong-secret' })
      assert.equal(badLogin.status, 401)
      const badPayload = await badLogin.json()
      assert.equal(badPayload.ok, false)
      assert.equal(badPayload.error.code, 'AUTH_FAILED')
      assert.equal(JSON.stringify(badPayload).includes('wrong-secret'), false)
      assert.equal(store.values.size, 0)

      const loginResponse = await post('/api/astr-explorer/auth/login', { username: 'user', password: 'pass' })
      assert.equal(loginResponse.status, 200)
      const login = await loginResponse.json()
      assert.deepEqual(login.value, { configured: true, username: 'user', source: 'stored', canLogout: true })
      assert.deepEqual([...store.values.entries()].sort(), [['ASTR_PASS', 'pass'], ['ASTR_USER', 'user']])
      assert.equal(JSON.stringify(login).includes('"pass"'), false)
    } finally {
      for (const [key, value] of Object.entries(savedEnv)) {
        const envKey = key === 'PROFILE' ? 'USERPROFILE' : `ASTR_${key}`
        if (value === undefined) delete process.env[envKey]
        else process.env[envKey] = value
      }
    }
  })
})

describe('Astr Explorer: Client bundle contract', () => {
  it('registers its own right-sidebar tab type, locale, body and title through public slots', async () => {
    const previousWindow = globalThis.window
    let captured
    globalThis.window = { __ModuleLoader__: { load(entry) { captured = entry } } }
    try {
      await import(`../client.js?contract=${Date.now()}`)
    } finally {
      if (previousWindow === undefined) delete globalThis.window
      else globalThis.window = previousWindow
    }
    assert.equal(captured.id, '@yixikkjkj/dsh-meideng-astr-explorer')
    const react = {
      Fragment: Symbol('Fragment'),
      createElement() { throw new Error('render is exercised in the live DSH page, not this Node contract test') },
    }
    const plugin = captured.factory((request) => {
      assert.equal(request, 'react')
      return react
    })
    assert.deepEqual(plugin.inject, ['slots', 'sidebarRightTabs', 'locale'])

    const calls = []
    const disposers = []
    const ctx = {
      effect(fn, label) {
        calls.push(label)
        const dispose = fn()
        if (typeof dispose === 'function') disposers.push(dispose)
        return dispose
      },
      locale: {
        bind(ns) { return (key) => `${ns}:${key}` },
        register(ns, dictionaries) {
          calls.push(`locale:${ns}:${Object.keys(dictionaries).sort().join(',')}`)
          return () => {}
        },
      },
      sidebarRightTabs: {
        register(definition) {
          calls.push('tab')
          assert.equal(definition.id, '@yixikkjkj/dsh-meideng-astr-explorer')
          assert.equal(definition.kind, 'astr-explorer')
          assert.equal(definition.priority, 'extension')
          assert.equal(definition.patterns, undefined, 'Explorer is a page type, not an override of disk file addresses')
          assert.equal(definition.title(), 'astrExplorer:tab.title')
          assert.equal(definition.guide.length, 1)
          assert.equal(definition.guide[0].title(), 'astrExplorer:guide.title')
          assert.equal(typeof definition.guide[0].icon, 'function')
          return () => {}
        },
      },
      slots: {
        inject(name, callback) {
          calls.push(`inject:${name}`)
          return callback()
        },
        register(options) {
          calls.push(`slot:${options.name}:${options.key}`)
          assert.equal(options.key, '@yixikkjkj/dsh-meideng-astr-explorer')
          assert.equal(options.locale, 'astrExplorer')
          return () => {}
        },
        },
    }
    plugin.apply(ctx)
    assert.deepEqual(calls, [
      'astr-explorer: dictionaries',
      'locale:astrExplorer:en,zh',
      'astr-explorer: tab type',
      'tab',
      'astr-explorer: tab body',
      'inject:sidebar.right.pane.tab',
      'slot:sidebar.right.pane.tab:@yixikkjkj/dsh-meideng-astr-explorer',
      'astr-explorer: tab title',
      'inject:sidebar.right.pane.tab.title',
      'slot:sidebar.right.pane.tab.title:@yixikkjkj/dsh-meideng-astr-explorer',
    ])
    assert.equal(disposers.length, 4)
  })

  it('keeps the browser bundle read-only and free of Harness runtime imports', () => {
    const source = readFileSync(new URL('../src/client/entry.js', import.meta.url), 'utf8')
    const generated = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
    assert.match(generated, /^\/\*\*|window\.__ModuleLoader__\.load/)
    assert.match(generated, /createPlugin/)
    assert.match(source, /const API_ROOT = '\/api\/astr-explorer'/)
    assert.deepEqual(
      [...source.matchAll(/bridge\('([a-z/-]+)'/g)].map((match) => match[1]).sort(),
      ['auth/login', 'auth/logout', 'auth/status', 'list', 'read'],
    )
    for (const forbidden of ['lock_script', 'unlock_script', 'steal_lock', 'requireLock', 'withLock', 'lockToken', '@deepseek-ai/']) {
      assert.equal(source.includes(forbidden), false, `client source must not contain ${forbidden}`)
    }
    // Third-party markdown tokenizer code may contain unrelated substrings
    // such as `blockTokens`; only endpoint/function names are meaningful here.
    for (const forbidden of ['lock_script', 'unlock_script', 'steal_lock', 'requireLock', 'withLock', '@deepseek-ai/']) {
      assert.equal(generated.includes(forbidden), false, `client bundle must not contain ${forbidden}`)
    }
    assert.equal(/require\(['"]([^'"]+)['"]\)/.test(source.replace("require('react')", '')), false)
    assert.equal(/require\(["'](?!react["'])/.test(generated), false, 'React is the only external module request')
  })

  it('routes task/hook through JavaScript highlighting and comment through sanitized Markdown', () => {
    const source = readFileSync(new URL('../src/client/entry.js', import.meta.url), 'utf8')
    const generated = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
    assert.match(source, /const isMarkdown = type === 'comment'/)
    assert.match(source, /hljs\.highlight\(code, \{ language: 'javascript', ignoreIllegals: true \}\)/)
    assert.match(source, /marked\.parse\(code, \{ async: false, gfm: true, breaks: false \}\)/)
    assert.match(source, /purifier\.sanitize\(raw, \{/)
    assert.match(source, /FORBID_TAGS:/)
    assert.match(source, /__html: rendered/)
    for (const marker of ['hljs-keyword', 'astr-markdown', 'astr-doc-language', 'JavaScript', 'Markdown']) {
      assert.equal(generated.includes(marker), true, `built client must include ${marker}`)
    }
  })

  it('includes the AUTH_MISSING sign-in form and username sign-out popover', () => {
    const source = readFileSync(new URL('../src/client/entry.js', import.meta.url), 'utf8')
    const generated = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
    assert.match(source, /function LoginForm\(\{ onSubmit, t \}\)/)
    assert.match(source, /type: 'password',\s+name: 'password',\s+autoComplete: 'current-password'/)
    assert.match(source, /const authMissing = \(authState\.status === 'ready' && !authState\.configured\)/)
    assert.match(source, /\? h\(LoginForm, \{ onSubmit: signIn, t \}\)/)
    assert.match(source, /className: 'astr-account-trigger'/)
    assert.match(source, /'data-astr-logout': ''/)
    assert.match(source, /setPassword\(''\)/)
    for (const marker of ['astr-login', 'astr-account-popover', 'astr-logout-button']) {
      assert.equal(generated.includes(marker), true, `built client must include ${marker}`)
    }
  })

  it('declares compatibility with both the tested DSH 0.3 and 0.4 release lines', () => {
    const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
    assert.equal(manifest.name, '@yixikkjkj/dsh-meideng-astr-explorer')
    assert.equal(manifest.engines.dsh, '^0.3.0-rc.3 || ^0.4.0-rc.1')
    assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml')
    assert.equal(manifest.dsh.client.platform, 'web')
  })
})

describe('Astr Explorer: View state cache', () => {
  function memoryStorage() {
    const values = new Map()
    return {
      values,
      getItem(key) { return values.has(key) ? values.get(key) : null },
      setItem(key, value) { values.set(key, String(value)) },
    }
  }

  const hello = { id: '000000000000000000000010', name: 'hello', type: 'task', path: '/temp/hello' }
  const notes = { id: '000000000000000000000011', name: 'notes', type: 'comment', path: '/temp/notes' }
  const hook = { id: '000000000000000000000012', name: 'hook', type: 'hook', path: '/temp/hook' }
  const empty = { expanded: [], tabs: [], selected: null }

  it('round-trips multiple open tabs, the active tab, and expanded ids per Session', () => {
    const storage = memoryStorage()
    const first = writeStoredView(storage, 'session:a', {
      expanded: [IDS.GROUP_TEMP, IDS.GROUP_SUB],
      tabs: [hello, notes, hook],
      selected: notes,
    })
    assert.deepEqual(first, { expanded: [IDS.GROUP_TEMP, IDS.GROUP_SUB], tabs: [hello, notes, hook], selected: notes })
    writeStoredView(storage, 'session:b', { expanded: [], tabs: [], selected: null })
    assert.deepEqual(readStoredView(storage, 'session:a'), first)
    assert.deepEqual(readStoredView(storage, 'session:b'), empty)
    assert.deepEqual(readStoredView(storage, 'session:missing'), empty)
    assert.equal(typeof VIEW_STORAGE_KEY, 'string')
    assert.equal(JSON.parse(storage.getItem(VIEW_STORAGE_KEY)).version, 2)
  })

  it('migrates a 0.1.3 single-file record into a one-tab workspace', () => {
    const storage = memoryStorage()
    storage.setItem(VIEW_STORAGE_KEY, JSON.stringify({
      version: 1,
      entries: [['session:legacy', { expanded: ['group-1'], selected: hello }]],
    }))
    assert.deepEqual(readStoredView(storage, 'session:legacy'), {
      expanded: ['group-1'],
      tabs: [hello],
      selected: hello,
    })
  })

  it('persists only locator metadata for every tab, never script source or arbitrary fields', () => {
    const storage = memoryStorage()
    const normalized = writeStoredView(storage, 'session:a', {
      expanded: [IDS.GROUP_TEMP, IDS.GROUP_TEMP, '', 42, 'bad\nid', 'x'.repeat(300)],
      tabs: [
        { ...hello, code: 'TOP_SECRET_SOURCE', password: 'TOP_SECRET_PASSWORD' },
        { ...notes, code: 'ANOTHER_SECRET' },
        { ...notes, name: 'duplicate id must be ignored' },
      ],
      selected: { ...notes, code: 'TOP_SECRET_SELECTED' },
    })
    assert.deepEqual(normalized.expanded, [IDS.GROUP_TEMP])
    assert.deepEqual(normalized.tabs, [hello, notes])
    assert.deepEqual(normalized.selected, notes)
    assert.deepEqual(Object.keys(normalized.selected).sort(), ['id', 'name', 'path', 'type'])
    const raw = storage.getItem(VIEW_STORAGE_KEY)
    assert.equal(raw.includes('TOP_SECRET'), false)
    assert.equal(raw.includes('ANOTHER_SECRET'), false)
    assert.equal(raw.includes('"code"'), false)
  })

  it('drops malformed stored values and tolerates corrupt JSON or unavailable storage', () => {
    const storage = memoryStorage()
    storage.setItem(VIEW_STORAGE_KEY, '{not json')
    assert.deepEqual(readStoredView(storage, 'session:a'), empty)
    storage.setItem(VIEW_STORAGE_KEY, JSON.stringify({ version: 1, entries: [['session:a', { expanded: ['g1', 'g1'], selected: { id: 's1', name: 'x', type: 'unknown', path: '/x' } }]] }))
    assert.deepEqual(readStoredView(storage, 'session:a'), { expanded: ['g1'], tabs: [], selected: null })
    assert.deepEqual(normalizeStoredView({ tabs: [notes, hello], selected: hook }), {
      expanded: [],
      tabs: [hook, notes, hello],
      selected: hook,
    })
    assert.deepEqual(normalizeStoredView({ tabs: [notes], selected: hello }), {
      expanded: [],
      tabs: [hello, notes],
      selected: hello,
    })
    const broken = { getItem() { throw new Error('denied') }, setItem() { throw new Error('quota') } }
    assert.deepEqual(readStoredView(broken, 'session:a'), empty)
    assert.doesNotThrow(() => writeStoredView(broken, 'session:a', { expanded: ['g1'], tabs: [hello], selected: hello }))
    assert.deepEqual(normalizeStoredView(null), empty)
  })

  it('clears one Session on logout and bounds the stored book', () => {
    const storage = memoryStorage()
    for (let index = 0; index < 70; index += 1) {
      writeStoredView(storage, `session:${index}`, { expanded: [`group-${index}`], tabs: [hello], selected: hello })
    }
    const book = JSON.parse(storage.getItem(VIEW_STORAGE_KEY))
    assert.equal(book.entries.length, 64)
    assert.equal(book.entries.some(([key]) => key === 'session:0'), false)
    clearStoredView(storage, 'session:69')
    assert.equal(JSON.parse(storage.getItem(VIEW_STORAGE_KEY)).entries.length, 63)
    assert.equal(JSON.parse(storage.getItem(VIEW_STORAGE_KEY)).entries.some(([key]) => key === 'session:69'), false)
  })

  it('reuses a page-lifetime cache and restores all open tabs on mount', () => {
    const source = readFileSync(new URL('../src/client/entry.js', import.meta.url), 'utf8')
    const generated = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
    assert.match(source, /const runtimeStores = new Map\(\)/)
    assert.match(source, /function getRuntimeStore\(instanceKey\)/)
    assert.match(source, /runtimeStores\.size >= MAX_RUNTIME_STORES/)
    assert.match(source, /runtime\.levelLoadedAt\.set\(groupId, Date\.now\(\)\)/)
    assert.match(source, /runtime\.fileLoadedAt\.set\(scriptId, Date\.now\(\)\)/)
    assert.match(source, /for \(const groupId of runtime\.expanded\)/)
    assert.match(source, /for \(const tab of runtime\.openTabs\)/)
    assert.match(source, /if \(!freshFile\) readScript\(tab, lifecycle\.signal\)/)
    assert.match(source, /writeStoredView\(browserStorage\(\), instanceKey, \{ expanded: \[\.\.\.expanded\], selected, tabs: openTabs \}\)/)
    assert.match(source, /clearStoredView\(browserStorage\(\), instanceKey\)/)
    assert.match(source, /runtime\.treeScrollTop = event\.currentTarget\.scrollTop/)
    for (const marker of ['dsh.meideng-astr-explorer.navigation.v1', 'session:', 'astr-tree-scroll']) {
      assert.equal(generated.includes(marker), true, `built client must include ${marker}`)
    }
  })

  it('opens scripts as closable internal tabs with independent cached contents', () => {
    const source = readFileSync(new URL('../src/client/entry.js', import.meta.url), 'utf8')
    const generated = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
    assert.match(source, /const \[openTabs, setOpenTabs\] = useState/)
    assert.match(source, /const \[fileStates, setFileStates\] = useState/)
    assert.match(source, /const fileControllers = useRef\(new Map\(\)\)/)
    assert.match(source, /function activateTab\(tabId\)/)
    assert.match(source, /function closeTab\(tabId\)/)
    assert.match(source, /setOpenTabs\(\(old\) => old\.some\(\(tab\) => tab\.id === target\.id\)/)
    assert.match(source, /role: 'tablist'/)
    assert.match(source, /className: 'astr-doc-tab-main'/)
    assert.match(source, /'data-astr-doc-close': tab\.id/)
    assert.match(source, /for \(const tab of openTabs\) readScript\(tab\)/)
    for (const marker of ['astr-doc-tabs', 'data-astr-doc-tab', 'astr-doc-tab-close']) {
      assert.equal(generated.includes(marker), true, `built client must include ${marker}`)
    }
  })
})
