/**
 * Account operations for Meideng Astr Explorer's sign-in form and sign-out popover.
 *
 * Passwords travel only from the same-origin DSH page to this Host module.
 * They are verified once against astr, then written to DSH's own credential
 * store as the separate ASTR_PASS reference. Reads and status responses never
 * return the stored secret.
 */

import { AstrClient } from './astr/client.mjs'
import { normalizeAuth } from './astr/auth.mjs'
import {
  ASTR_CREDENTIAL_REFS,
  inspectHostAuthorization,
} from './credentials.mjs'
import { ExplorerRequestError } from './service.mjs'

/** The running DSH composition has no writable credential store. */
export class ExplorerStoreUnavailableError extends Error {
  constructor(message = 'DSH credential store is unavailable') {
    super(message)
    this.name = 'ExplorerStoreUnavailableError'
    this.code = 'STORE_UNAVAILABLE'
  }
}

/**
 * @param {unknown} credentials
 * @returns {{ resolve: Function, describe?: Function, set: Function, unset: Function }}
 */
function requireWritableStore(credentials) {
  if (
    credentials === undefined
    || credentials === null
    || typeof credentials.set !== 'function'
    || typeof credentials.unset !== 'function'
  ) {
    throw new ExplorerStoreUnavailableError()
  }
  return credentials
}

/**
 * @param {unknown} value
 * @param {string} label
 */
function requireText(value, label) {
  if (typeof value !== 'string') throw new ExplorerRequestError(`${label} must be a string`)
  return value
}

/** Account status, login verification/storage, and stored-credential logout. */
export class AstrAccount {
  /**
   * @param {object} options
   * @param {unknown} [options.credentials] - DSH Host ctx.credentials (optional).
   * @param {string} options.baseUrl - astr API base URL.
   * @param {number} [options.timeoutMs]
   * @param {object} [options.resolveOptions] - test overrides for ambient fallback.
   */
  constructor(options) {
    this.credentials = options.credentials
    this.baseUrl = options.baseUrl
    this.timeoutMs = options.timeoutMs ?? 30_000
    this.resolveOptions = options.resolveOptions ?? {}
  }

  /** @returns {Promise<{configured:boolean,username:string|null,source:string,canLogout:boolean}>} */
  status() {
    return inspectHostAuthorization({
      credentials: this.credentials,
      env: this.resolveOptions.env ?? process.env,
      files: this.resolveOptions.files,
    })
  }

  /**
   * Verify a username/password pair against astr before saving it. On success
   * the two values are written separately as ASTR_USER and ASTR_PASS; the
   * password is never echoed back or included in a failure message.
   *
   * @param {unknown} input
   * @returns {Promise<{configured:boolean,username:string|null,source:string,canLogout:boolean}>}
   */
  async login(input) {
    const credentials = requireWritableStore(this.credentials)
    const rawUsername = requireText(input?.username, 'username')
    const password = requireText(input?.password, 'password')
    const username = rawUsername.trim()
    if (username === '') throw new ExplorerRequestError('username is required')
    if (password === '') throw new ExplorerRequestError('password is required')
    if (/[:\u0000-\u001f\u007f]/.test(username)) {
      throw new ExplorerRequestError('username contains unsupported characters')
    }
    if (/\u0000/.test(password)) {
      throw new ExplorerRequestError('password contains unsupported characters')
    }

    // Verify against the real platform first: invalid credentials must not
    // overwrite a working stored credential or leave a partial pair behind.
    const authorization = normalizeAuth(`${username}:${password}`)
    const client = new AstrClient({
      authorization,
      baseUrl: this.baseUrl,
      timeoutMs: this.timeoutMs,
    })
    await client.getUserName()

    let wrotePassword = false
    try {
      // Store the password first. Until ASTR_USER is written the pair is
      // incomplete, so a failure between writes cannot authenticate anyone.
      await credentials.set(ASTR_CREDENTIAL_REFS.pass, password)
      wrotePassword = true
      await credentials.set(ASTR_CREDENTIAL_REFS.user, username)
    } catch (error) {
      if (wrotePassword && typeof credentials.unset === 'function') {
        try {
          await credentials.unset(ASTR_CREDENTIAL_REFS.pass)
        } catch {
          // Best-effort rollback; report the original storage failure below.
        }
      }
      throw new ExplorerStoreUnavailableError(
        `Unable to save astr credentials in DSH: ${error instanceof Error ? error.message : String(error)}`,
      )
    }

    return this.status()
  }

  /**
   * Remove the ASTR_* values stored in DSH's credential file. Environment and
   * PowerShell profile fallbacks are deliberately left alone; the returned
   * status tells the UI whether one of them is still active.
   *
   * @returns {Promise<{configured:boolean,username:string|null,source:string,canLogout:boolean}>}
   */
  async logout() {
    const credentials = requireWritableStore(this.credentials)
    try {
      for (const ref of [
        ASTR_CREDENTIAL_REFS.pass,
        ASTR_CREDENTIAL_REFS.user,
        ASTR_CREDENTIAL_REFS.auth,
      ]) {
        await credentials.unset(ref)
      }
    } catch (error) {
      throw new ExplorerStoreUnavailableError(
        `Unable to clear astr credentials in DSH: ${error instanceof Error ? error.message : String(error)}`,
      )
    }
    return this.status()
  }
}
