/**
 * Navigation persistence for Meideng Astr Explorer.
 *
 * Only UI locator metadata is durable: which group ids were expanded and which
 * script was open. Directory entries, script source and credentials stay in
 * the in-memory runtime cache for the current page lifetime and are never
 * written to localStorage.
 */

export const VIEW_STORAGE_KEY = 'dsh.meideng-astr-explorer.navigation.v1'
const MAX_STORED_SESSIONS = 64
const MAX_EXPANDED = 500

/** @param {unknown} value @param {number} max */
function text(value, max) {
  return typeof value === 'string' && value !== '' && value.length <= max && !/[\u0000-\u001f\u007f]/.test(value)
    ? value
    : undefined
}

/**
 * Accept only the locator fields this plugin understands.
 * @param {unknown} raw
 * @returns {{ expanded: string[], selected: { id: string, name: string, type: 'task' | 'hook' | 'comment', path: string } | null }}
 */
export function normalizeStoredView(raw) {
  const expanded = []
  const seen = new Set()
  const input = Array.isArray(raw?.expanded) ? raw.expanded : []
  for (const candidate of input) {
    const id = text(candidate, 256)
    if (id === undefined || seen.has(id)) continue
    seen.add(id)
    expanded.push(id)
    if (expanded.length >= MAX_EXPANDED) break
  }

  let selected = null
  const target = raw?.selected
  if (typeof target === 'object' && target !== null && !Array.isArray(target)) {
    const id = text(target.id, 256)
    const name = text(target.name, 1024)
    const path = text(target.path, 8192)
    const type = target.type === 'task' || target.type === 'hook' || target.type === 'comment' ? target.type : undefined
    if (id !== undefined && name !== undefined && path !== undefined && type !== undefined) {
      selected = { id, name, type, path }
    }
  }
  return { expanded, selected }
}

/** @param {unknown} storage */
function validStorage(storage) {
  return typeof storage?.getItem === 'function' && typeof storage?.setItem === 'function' ? storage : undefined
}

/**
 * @param {unknown} storage - browser Storage-like object (tests pass a mock).
 * @returns {{ expanded: string[], selected: { id: string, name: string, type: string, path: string } | null }}
 */
export function readStoredView(storage, instanceKey) {
  const empty = normalizeStoredView(undefined)
  if (validStorage(storage) === undefined) return empty
  try {
    const parsed = JSON.parse(storage.getItem(VIEW_STORAGE_KEY) ?? 'null')
    if (parsed?.version !== 1 || !Array.isArray(parsed.entries)) return empty
    const hit = parsed.entries.find((entry) => Array.isArray(entry) && entry[0] === instanceKey)
    return normalizeStoredView(hit?.[1])
  } catch {
    return empty
  }
}

/**
 * Store one session's locators, dropping the oldest entries past the cap.
 * Storage failures are non-fatal: the in-memory cache still works.
 *
 * @param {unknown} storage
 * @returns {{ expanded: string[], selected: { id: string, name: string, type: string, path: string } | null }}
 */
export function writeStoredView(storage, instanceKey, view) {
  const normalized = normalizeStoredView(view)
  if (validStorage(storage) === undefined) return normalized
  try {
    let entries = []
    try {
      const parsed = JSON.parse(storage.getItem(VIEW_STORAGE_KEY) ?? 'null')
      if (parsed?.version === 1 && Array.isArray(parsed.entries)) {
        entries = parsed.entries.filter((entry) => Array.isArray(entry) && typeof entry[0] === 'string' && entry[0] !== instanceKey)
      }
    } catch {
      // A corrupt or older value is replaced by a clean book.
    }
    entries.push([instanceKey, normalized])
    while (entries.length > MAX_STORED_SESSIONS) entries.shift()
    storage.setItem(VIEW_STORAGE_KEY, JSON.stringify({ version: 1, entries }))
  } catch {
    // Quota/privacy/storage-disabled errors only disable cross-reload restore.
  }
  return normalized
}

/**
 * Remove one session from the durable book, used when signing out clears the
 * Explorer's cached directory and script data.
 */
export function clearStoredView(storage, instanceKey) {
  if (validStorage(storage) === undefined) return
  try {
    const parsed = JSON.parse(storage.getItem(VIEW_STORAGE_KEY) ?? 'null')
    if (parsed?.version !== 1 || !Array.isArray(parsed.entries)) return
    const entries = parsed.entries.filter((entry) => !Array.isArray(entry) || entry[0] !== instanceKey)
    storage.setItem(VIEW_STORAGE_KEY, JSON.stringify({ version: 1, entries }))
  } catch {
    // Storage may be unavailable or contain an older value; nothing to clear.
  }
}
