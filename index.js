/**
 * DSH Host half of Meideng Astr Explorer.
 *
 * Registers two same-origin POST routes on DSH's authenticated connection:
 *   /api/astr-explorer/list  { groupId }
 *   /api/astr-explorer/read  { scriptId }
 *
 * The route handlers are thin adapters over AstrExplorer, which only performs
 * read-only astr requests. No edit lock is acquired or released anywhere here.
 */

import { AstrExplorer, errorPayload, statusForErrorCode } from './lib/service.mjs'
import { resolveHostAuthorization } from './lib/credentials.mjs'
import { AstrAccount } from './lib/account.mjs'

/** Host services required by this plugin. */
export const inject = ['connection']

const MAX_REQUEST_BYTES = 16 * 1024
const NO_STORE = { 'cache-control': 'no-store' }

/** @param {unknown} value */
function ok(value) {
  return Response.json({ ok: true, value }, { headers: NO_STORE })
}

/** @param {unknown} error */
function failure(error) {
  const payload = errorPayload(error)
  return Response.json(
    { ok: false, error: payload },
    { status: statusForErrorCode(payload.code), headers: NO_STORE },
  )
}

/**
 * Parse the small JSON object a browser request is allowed to send.
 * @param {Request} request
 * @returns {Promise<Record<string, unknown>>}
 */
async function readBody(request) {
  const text = await request.text()
  if (Buffer.byteLength(text, 'utf8') > MAX_REQUEST_BYTES) {
    const error = new Error('request body is too large')
    error.code = 'BAD_REQUEST'
    throw error
  }
  if (text.trim() === '') return {}
  let body
  try {
    body = JSON.parse(text)
  } catch {
    const error = new Error('request body must be JSON')
    error.code = 'BAD_REQUEST'
    throw error
  }
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    const error = new Error('request body must be a JSON object')
    error.code = 'BAD_REQUEST'
    throw error
  }
  return body
}

/**
 * @param {Request} request
 * @param {AstrExplorer} explorer
 */
async function handleList(request, explorer) {
  try {
    const body = await readBody(request)
    return ok(await explorer.list(body.groupId ?? '', { signal: request.signal }))
  } catch (error) {
    return failure(error)
  }
}

/**
 * @param {Request} request
 * @param {AstrExplorer} explorer
 */
async function handleRead(request, explorer) {
  try {
    const body = await readBody(request)
    return ok(await explorer.read(body.scriptId, { signal: request.signal }))
  } catch (error) {
    return failure(error)
  }
}

/** @param {Request} request @param {AstrAccount} account */
async function handleAuthStatus(request, account) {
  try {
    await readBody(request)
    return ok(await account.status())
  } catch (error) {
    return failure(error)
  }
}

/** @param {Request} request @param {AstrAccount} account */
async function handleLogin(request, account) {
  try {
    const body = await readBody(request)
    return ok(await account.login({ username: body.username, password: body.password }))
  } catch (error) {
    return failure(error)
  }
}

/** @param {Request} request @param {AstrAccount} account */
async function handleLogout(request, account) {
  try {
    await readBody(request)
    return ok(await account.logout())
  } catch (error) {
    return failure(error)
  }
}

/**
 * Register the Explorer's Host bridge.
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {{ baseUrl?: string, timeoutMs?: number }} [config]
 */
export function apply(ctx, config = {}) {
  const explorer = new AstrExplorer({
    ...(typeof config.baseUrl === 'string' && config.baseUrl !== '' ? { baseUrl: config.baseUrl } : {}),
    ...(typeof config.timeoutMs === 'number' && config.timeoutMs > 0 ? { timeoutMs: config.timeoutMs } : {}),
    // Optional service: when a custom composition has no credentials store,
    // AstrExplorer falls through to the legacy profile/environment sources.
    getAuthorization: () => resolveHostAuthorization({ credentials: ctx.get('credentials') }),
  })
  const account = new AstrAccount({
    // Resolve lazily on every operation. On a fresh DSH start this plugin can
    // activate before the optional credentials service is mounted; capturing
    // ctx.get('credentials') here would freeze an undefined reference until
    // the plugin is reloaded.
    getCredentials: () => ctx.get('credentials'),
    baseUrl: explorer.baseUrl,
    timeoutMs: explorer.timeoutMs,
  })

  const routes = [
    {
      path: '/api/astr-explorer/list',
      handler: (request) => handleList(request, explorer),
      label: 'astr-explorer: list route',
    },
    {
      path: '/api/astr-explorer/read',
      handler: (request) => handleRead(request, explorer),
      label: 'astr-explorer: read route',
    },
    {
      path: '/api/astr-explorer/auth/status',
      handler: (request) => handleAuthStatus(request, account),
      label: 'astr-explorer: auth status route',
    },
    {
      path: '/api/astr-explorer/auth/login',
      handler: (request) => handleLogin(request, account),
      label: 'astr-explorer: auth login route',
    },
    {
      path: '/api/astr-explorer/auth/logout',
      handler: (request) => handleLogout(request, account),
      label: 'astr-explorer: auth logout route',
    },
  ]
  for (const route of routes) {
    ctx.effect(
      () => ctx.connection.fetch.register({
        path: route.path,
        methods: ['POST'],
        requestBody: 'buffered',
        fetch: route.handler,
      }),
      route.label,
    )
  }
}
