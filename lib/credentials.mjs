/**
 * Host-side astr credential resolution for the Explorer.
 *
 * Credentials never cross into the browser half. The preferred source is
 * DSH's own credential store (`ctx.credentials`), which already layers its
 * stored file over the launch environment and `.env` files. For compatibility
 * with the existing MCP setup, the PowerShell profile and Host environment
 * remain fallbacks when the DSH store has no complete astr credential.
 *
 * Nothing in this module logs or returns a credential to a caller other than
 * the AstrClient constructor.
 */

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { AstrError } from './astr/errors.mjs'
import { extractAuthUser, normalizeAuth } from './astr/auth.mjs'

const DOUBLE_QUOTE = String.fromCharCode(34)
const SINGLE_QUOTE = String.fromCharCode(39)

/** Environment-variable-shaped references read from `ctx.credentials`. */
export const ASTR_CREDENTIAL_REFS = Object.freeze({
  auth: 'ASTR_AUTH',
  user: 'ASTR_USER',
  pass: 'ASTR_PASS',
})

/**
 * Pick `$env:NAME = "value"` / `'value'` from a PowerShell profile without
 * executing it. The parser intentionally accepts only a single-line value.
 *
 * @param {string} text
 * @param {string} name
 * @returns {string}
 */
export function pickPowerShellEnv(text, name) {
  const prefix = `$env:${name}`
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed.startsWith(prefix)) continue
    let value = trimmed.slice(prefix.length).trim()
    if (value.startsWith('=')) value = value.slice(1).trim()
    if (value.length >= 2 && (value[0] === DOUBLE_QUOTE || value[0] === SINGLE_QUOTE)) {
      const quote = value[0]
      const end = value.indexOf(quote, 1)
      if (end > 0) return value.slice(1, end)
    } else if (value.length > 0) {
      return value
    }
  }
  return ''
}

/**
 * Candidate PowerShell profile files, in the same order as the MCP bundle.
 *
 * @param {NodeJS.ProcessEnv} env
 * @returns {string[]}
 */
export function profileFiles(env = process.env) {
  const home = env.USERPROFILE || os.homedir()
  return [
    path.join(home, 'Documents', 'PowerShell', 'Microsoft.PowerShell_profile.ps1'),
    path.join(home, 'Documents', 'WindowsPowerShell', 'Microsoft.PowerShell_profile.ps1'),
  ]
}

/**
 * Resolve an Authorization header value for astr on the Host.
 *
 * With DSH's `ctx.credentials` available, priority is:
 * 1. `ASTR_AUTH` through `ctx.credentials.resolve` (stored file, launch
 *    environment, project `.env`, then harness-home `.env`);
 * 2. `ASTR_USER` + `ASTR_PASS` through the same service.
 *
 * When the service is absent or holds no complete astr pair, the existing MCP
 * configuration remains a compatibility fallback:
 * 3. `ASTR_AUTH` in the Host process environment;
 * 4. `ASTR_USER` / `ASTR_PASS` in the PowerShell profile;
 * 5. `ASTR_USER` / `ASTR_PASS` in the Host process environment.
 *
 * Values read from the credential service are only normalized in memory and
 * are never logged or returned to the browser.
 *
 * @param {object} [options]
 * @param {{ resolve(ref: string): Promise<{ value: string } | undefined> } | undefined} [options.credentials]
 *   DSH Host `ctx.credentials` service. `credentialRef` is an identity at runtime,
 *   so its plain-string form is accepted here without importing DSH at runtime.
 * @param {NodeJS.ProcessEnv} [options.env]
 * @param {string[]} [options.files] - override profile file candidates (tests).
 * @returns {string} normalized Authorization value
 * @throws {AstrError} AUTH_MISSING when no complete credential source exists.
 */
export async function resolveHostAuthorization(options = {}) {
  const env = options.env ?? process.env
  const credentials = options.credentials
  let incomplete = undefined

  if (credentials !== undefined && credentials !== null && typeof credentials.resolve === 'function') {
    const direct = await credentials.resolve(ASTR_CREDENTIAL_REFS.auth)
    const directValue = typeof direct?.value === 'string' ? direct.value.trim() : ''
    if (directValue !== '') return normalizeAuth(directValue)

    const userHit = await credentials.resolve(ASTR_CREDENTIAL_REFS.user)
    const passHit = await credentials.resolve(ASTR_CREDENTIAL_REFS.pass)
    const user = typeof userHit?.value === 'string' ? userHit.value.trim() : ''
    const pass = typeof passHit?.value === 'string' ? passHit.value : ''
    if (user !== '' && pass !== '') return normalizeAuth(`${user}:${pass}`)
    if (user !== '' || pass !== '') incomplete = user !== '' ? ASTR_CREDENTIAL_REFS.user : ASTR_CREDENTIAL_REFS.pass
  }

  try {
    return resolveLegacyHostAuthorization({ env, files: options.files })
  } catch (error) {
    if (incomplete !== undefined && error instanceof AstrError && error.code === 'AUTH_MISSING') {
      const missing = incomplete === ASTR_CREDENTIAL_REFS.user ? ASTR_CREDENTIAL_REFS.pass : ASTR_CREDENTIAL_REFS.user
      throw new AstrError(
        'AUTH_MISSING',
        `Meideng Astr Explorer 在 DSH 凭据库中只找到了 ${incomplete}，还缺少 ${missing}。`,
        { hint: '在 DSH 凭据库中同时设置 ASTR_USER 和 ASTR_PASS，或只设置 ASTR_AUTH。' },
      )
    }
    throw error
  }
}

/**
 * Compatibility sources used before the Explorer joined `ctx.credentials`.
 * Kept synchronous and pure so it is easy to test independently.
 *
 * @param {object} [options]
 * @param {NodeJS.ProcessEnv} [options.env]
 * @param {string[]} [options.files]
 * @returns {string}
 */
export function resolveLegacyHostAuthorization(options = {}) {
  const env = options.env ?? process.env
  const direct = typeof env.ASTR_AUTH === 'string' ? env.ASTR_AUTH.trim() : ''
  if (direct !== '') return normalizeAuth(direct)

  const files = options.files ?? profileFiles(env)
  for (const file of files) {
    try {
      const text = fs.readFileSync(file, 'utf8')
      const user = pickPowerShellEnv(text, 'ASTR_USER')
      const pass = pickPowerShellEnv(text, 'ASTR_PASS')
      if (user !== '' && pass !== '') return normalizeAuth(`${user}:${pass}`)
    } catch {
      // Missing/unreadable profile: try the next source.
    }
  }

  const user = typeof env.ASTR_USER === 'string' ? env.ASTR_USER.trim() : ''
  const pass = typeof env.ASTR_PASS === 'string' ? env.ASTR_PASS : ''
  if (user !== '' && pass !== '') return normalizeAuth(`${user}:${pass}`)

  throw new AstrError(
    'AUTH_MISSING',
    'Meideng Astr Explorer 没有取得 meideng-astr 凭据。请在 DSH 凭据库中设置 ASTR_AUTH，或同时设置 ASTR_USER / ASTR_PASS；也可以继续使用 PowerShell profile 或环境变量。',
    { hint: '凭据只在 DSH Host 进程内使用，不会发送到浏览器。' },
  )
}

/**
 * Describe the active astr login without exposing its secret. Used by the
 * account footer and the sign-out popover.
 *
 * `source` is a UI-facing summary:
 * - `missing`: no complete credential is available;
 * - `stored`: active credential comes from DSH's stored credential file;
 * - `mixed`: active credential uses the store and an ambient fallback;
 * - `external`: active credential comes from the environment or legacy
 *   PowerShell profile, or a stored fallback remains behind an ambient one.
 *
 * `canLogout` is true when at least one ASTR_* reference is physically stored
 * in DSH's writable credential file. Signing out removes those stored values,
 * never the user's environment or PowerShell profile.
 *
 * @param {Parameters<typeof resolveHostAuthorization>[0]} [options]
 * @returns {Promise<{ configured: boolean, username: string | null, source: 'missing' | 'stored' | 'mixed' | 'external', canLogout: boolean }>}
 */
export async function inspectHostAuthorization(options = {}) {
  const credentials = options.credentials
  let authorization
  try {
    authorization = await resolveHostAuthorization(options)
  } catch (error) {
    if (error instanceof AstrError && error.code === 'AUTH_MISSING') {
      return { configured: false, username: null, source: 'missing', canLogout: false }
    }
    throw error
  }
  const username = extractAuthUser(authorization) ?? null
  let canLogout = false
  let usesStore = false
  let usesAmbient = false

  if (credentials !== undefined && credentials !== null && typeof credentials.resolve === 'function') {
    const direct = await credentials.resolve(ASTR_CREDENTIAL_REFS.auth)
    const directValue = typeof direct?.value === 'string' ? direct.value.trim() : ''
    const user = await credentials.resolve(ASTR_CREDENTIAL_REFS.user)
    const pass = await credentials.resolve(ASTR_CREDENTIAL_REFS.pass)
    const userValue = typeof user?.value === 'string' ? user.value.trim() : ''
    const passValue = typeof pass?.value === 'string' ? pass.value : ''
    const activeRefs = directValue !== '' ? [ASTR_CREDENTIAL_REFS.auth] : userValue !== '' && passValue !== '' ? [ASTR_CREDENTIAL_REFS.user, ASTR_CREDENTIAL_REFS.pass] : []

    if (activeRefs.length > 0 && typeof credentials.describe === 'function') {
      for (const ref of activeRefs) {
        const info = await credentials.describe(ref)
        if (info?.source === 'file' && info.writable === true) usesStore = true
        else usesAmbient = true
      }
    }
    if (typeof credentials.describe === 'function') {
      for (const ref of Object.values(ASTR_CREDENTIAL_REFS)) {
        const hit = await credentials.resolve(ref)
        if (typeof hit?.value !== 'string' || hit.value === '') continue
        const info = await credentials.describe(ref)
        if (info?.source === 'file' && info.writable === true) canLogout = true
      }
    }
  }

  return {
    configured: true,
    username,
    source: usesStore && !usesAmbient ? 'stored' : usesStore ? 'mixed' : 'external',
    canLogout,
  }
}
