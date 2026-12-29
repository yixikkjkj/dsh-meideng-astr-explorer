/**
 * DSH Client half of Meideng Astr Explorer — source entry.
 *
 * The shipped client.js is generated from this file by
 * scripts/build-explorer-client.mjs. React comes from DSH's shared module
 * table; marked, DOMPurify and highlight.js are bundled into the browser
 * artifact. Network calls are limited to the read-only Host bridge routes
 * /api/astr-explorer/list and /api/astr-explorer/read.
 */
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import { clearStoredView, readStoredView, writeStoredView } from './view-state.js'

hljs.registerLanguage('javascript', javascript)

export function createPlugin(require) {
    'use strict'
    const React = require('react')
    const h = React.createElement
    const {
      Fragment,
      useCallback,
      useEffect,
      useMemo,
      useRef,
      useState,
    } = React

    const TAB_ID = '@yixikkjkj/dsh-meideng-astr-explorer'
    const TAB_KIND = 'astr-explorer'
    const NS = 'astrExplorer'
    const API_ROOT = '/api/astr-explorer'
    const ROOT = ''
    const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })
    const RUNTIME_CACHE_TTL_MS = 30_000
    const MAX_RUNTIME_STORES = 24
    /** Page-lifetime cache by Session identity: entries/source never leave memory. */
    const runtimeStores = new Map()

    function browserStorage() {
      try {
        return window.localStorage
      } catch {
        return undefined
      }
    }

    function initialAuthState() {
      return { status: 'checking', configured: false, username: null, source: 'missing', canLogout: false, error: null }
    }

    function getRuntimeStore(instanceKey) {
      const known = runtimeStores.get(instanceKey)
      if (known !== undefined) {
        // Refresh LRU position for still-used tabs.
        runtimeStores.delete(instanceKey)
        runtimeStores.set(instanceKey, known)
        return known
      }
      if (runtimeStores.size >= MAX_RUNTIME_STORES) {
        const oldest = runtimeStores.keys().next().value
        runtimeStores.delete(oldest)
      }
      const persisted = readStoredView(browserStorage(), instanceKey)
      const fileStates = new Map()
      for (const tab of persisted.tabs) {
        fileStates.set(tab.id, {
          status: tab.id === persisted.selected?.id ? 'loading' : 'idle',
          data: null,
          error: null,
        })
      }
      const created = {
        levels: new Map([[ROOT, { status: 'loading', entries: null, error: null }]]),
        expanded: new Set(persisted.expanded),
        selected: persisted.selected,
        openTabs: persisted.tabs,
        fileStates,
        browsingTree: persisted.selected === null,
        authState: initialAuthState(),
        levelLoadedAt: new Map(),
        fileLoadedAt: new Map(),
        treeScrollTop: 0,
      }
      runtimeStores.set(instanceKey, created)
      return created
    }

    function isFresh(timestamp, now) {
      return typeof timestamp === 'number' && now >= timestamp && now - timestamp < RUNTIME_CACHE_TTL_MS
    }

    // ------------------------------------------------------------------ copy

    const zh = {
      'tab.title': 'Meideng Astr',
      'guide.title': 'Meideng Astr',
      'guide.description': '只读浏览 meideng-astr 分组和脚本，不占用编辑锁',
      refresh: '刷新文件树和当前脚本',
      'tree.label': 'meideng-astr 脚本目录',
      'tree.loading': '正在读取脚本目录…',
      'tree.failed': '脚本目录读取失败',
      'tabs.label': '已打开的脚本',
      'tabs.close': '关闭 {name}',
      'status.busy': '正在读取…',
      'status.ready': '读取完成',
      'bridge.unavailable': '请确认 Meideng Astr Explorer 插件已在 DSH 中启用，且当前窗口仍与 DSH 连接。',
      'account.checking': '正在检查登录状态…',
      'account.notSignedIn': '未登录',
      'account.signedIn': '已登录',
      'account.open': '打开账号菜单',
      'account.title': 'meideng-astr 账号',
      'account.sourceStored': '凭据已保存在 DSH 凭据库',
      'account.sourceMixed': '当前凭据部分来自 DSH 凭据库，部分来自环境配置',
      'account.sourceExternal': '当前凭据由环境变量或 PowerShell 配置提供',
      'account.externalNote': '当前登录不来自 DSH 凭据库，无法在这里退出。',
      'account.logout': '退出登录',
      'account.loggingOut': '正在退出…',
      'account.logoutFailed': '退出失败',
      'login.title': '登录 meideng-astr',
      'login.description': '输入 meideng-astr（LDAP）用户名和密码即可查看脚本。用户名和密码会分别保存到 DSH 凭据库，只在 DSH Host 端使用。',
      'login.username': '用户名',
      'login.password': '密码',
      'login.usernamePlaceholder': '请输入 meideng-astr 用户名',
      'login.passwordPlaceholder': '请输入密码',
      'login.submit': '登录',
      'login.submitting': '正在登录…',
      'login.required': '请输入用户名和密码。',
      'login.footnote': '只读浏览 · 不占用编辑锁 · 密码不会回显或写入日志',
      'node.loading': '正在读取…',
      'node.empty': '空分组',
      'node.retry': '重试',
      'node.refreshFailed': '刷新失败',
      'empty.title': '选择一个脚本开始阅读',
      'empty.description': '展开左侧分组，点击 task、hook 或 comment 脚本。查看操作不会向 astr 申请加锁。',
      'viewer.loading': '正在读取脚本内容…',
      'viewer.failed': '脚本读取失败',
      'viewer.retry': '重新读取',
      'viewer.copy': '复制源码',
      'viewer.copied': '已复制',
      'viewer.copyFailed': '复制失败',
      'viewer.back': '返回文件树',
      'viewer.stale': '刷新失败，仍显示上次读取的内容',
      'viewer.readonly': '只读',
      'viewer.emptyMarkdown': '这个 comment 脚本还没有内容。',
      'viewer.lines': '{count} 行',
      'type.task': 'task 任务脚本',
      'type.hook': 'hook 脚本',
      'type.comment': 'comment 注释',
      'type.group': '分组',
    }

    const en = {
      'tab.title': 'Meideng Astr',
      'guide.title': 'Meideng Astr',
      'guide.description': 'Read meideng-astr folders and scripts without taking edit locks',
      refresh: 'Refresh the tree and current script',
      'tree.label': 'meideng-astr script folders',
      'tree.loading': 'Reading script folders…',
      'tree.failed': 'Could not read the script folders',
      'tabs.label': 'Open scripts',
      'tabs.close': 'Close {name}',
      'status.busy': 'Reading…',
      'status.ready': 'Reading finished',
      'bridge.unavailable': 'Make sure Meideng Astr Explorer is enabled in DSH and this window is still connected.',
      'account.checking': 'Checking sign-in…',
      'account.notSignedIn': 'Not signed in',
      'account.signedIn': 'Signed in',
      'account.open': 'Open account menu',
      'account.title': 'meideng-astr account',
      'account.sourceStored': 'Credentials are saved in the DSH credential store',
      'account.sourceMixed': 'Credentials partly come from the DSH store and partly from the environment',
      'account.sourceExternal': 'Credentials come from environment variables or PowerShell configuration',
      'account.externalNote': 'This sign-in does not come from the DSH credential store, so it cannot be ended here.',
      'account.logout': 'Sign out',
      'account.loggingOut': 'Signing out…',
      'account.logoutFailed': 'Sign-out failed',
      'login.title': 'Sign in to meideng-astr',
      'login.description': 'Enter your meideng-astr (LDAP) username and password to read scripts. They are saved separately in the DSH credential store and used only on the DSH Host.',
      'login.username': 'Username',
      'login.password': 'Password',
      'login.usernamePlaceholder': 'Enter your meideng-astr username',
      'login.passwordPlaceholder': 'Enter your password',
      'login.submit': 'Sign in',
      'login.submitting': 'Signing in…',
      'login.required': 'Enter both your username and password.',
      'login.footnote': 'Read-only · no edit locks · password is never echoed or logged',
      'node.loading': 'Reading…',
      'node.empty': 'Empty folder',
      'node.retry': 'Retry',
      'node.refreshFailed': 'Refresh failed',
      'empty.title': 'Select a script to start reading',
      'empty.description': 'Expand a folder on the left and open a task, hook, or comment. Viewing never asks astr for a lock.',
      'viewer.loading': 'Reading script content…',
      'viewer.failed': 'Could not read the script',
      'viewer.retry': 'Read again',
      'viewer.copy': 'Copy source',
      'viewer.copied': 'Copied',
      'viewer.copyFailed': 'Copy failed',
      'viewer.back': 'Back to the file tree',
      'viewer.stale': 'Refresh failed; still showing the last content read',
      'viewer.readonly': 'Read-only',
      'viewer.emptyMarkdown': 'This comment script is empty.',
      'viewer.lines': '{count} lines',
      'type.task': 'task script',
      'type.hook': 'hook script',
      'type.comment': 'comment',
      'type.group': 'folder',
    }

    /** Translate and replace `{name}` placeholders without altering other text. */
    function translate(t, key, params) {
      let text = t(key)
      if (params !== undefined) {
        for (const [name, value] of Object.entries(params)) {
          text = text.split(`{${name}}`).join(String(value))
        }
      }
      return text
    }

    function countLines(code) {
      if (typeof code !== 'string' || code === '') return 1
      return code.split('\n').length
    }

    // ----------------------------------------------------- content renderers

    /**
     * Highlight a task/hook script as JavaScript. highlight.js escapes the
     * source while tokenizing; its output consists only of escaped text and
     * span.hljs-* wrappers, which the scoped theme rules below colour.
     */
    function highlightJavaScript(code) {
      if (code === '') return ''
      try {
        return hljs.highlight(code, { language: 'javascript', ignoreIllegals: true }).value
      } catch {
        return escapeHtml(code)
      }
    }

    function escapeHtml(text) {
      return String(text)
        .split('&').join('&amp;')
        .split('<').join('&lt;')
        .split('>').join('&gt;')
        .split('"').join('&quot;')
        .split("'").join('&#39;')
    }

    /**
     * Render a comment as GitHub-flavoured Markdown, then sanitize the result.
     * Raw HTML in the script is never trusted: DOMPurify removes scripts,
     * event handlers, unsafe URL schemes, styles and embedding elements.
     * Fenced code is intentionally left in its escaped <pre><code> form.
     */
    function renderMarkdown(code, t) {
      if (code.trim() === '') {
        return `<p class="astr-markdown-empty">${escapeHtml(t('viewer.emptyMarkdown'))}</p>`
      }
      try {
        const raw = marked.parse(code, { async: false, gfm: true, breaks: false })
        if (typeof raw !== 'string') throw new TypeError('Markdown parser did not return text')
        const purifier = typeof DOMPurify?.sanitize === 'function' ? DOMPurify : DOMPurify(window)
        return purifier.sanitize(raw, {
          USE_PROFILES: { html: true },
          FORBID_TAGS: [
            'style', 'form', 'button', 'textarea', 'select', 'option',
            'iframe', 'object', 'embed', 'svg', 'math',
            'audio', 'video', 'source', 'track', 'link', 'meta', 'base',
          ],
          FORBID_ATTR: ['style', 'id', 'name', 'autofocus', 'contenteditable', 'tabindex', 'formaction'],
          ALLOW_DATA_ATTR: false,
        })
      } catch {
        return `<pre>${escapeHtml(code)}</pre>`
      }
    }

    /** Open only explicit web/mail links from rendered Markdown in a new window. */
    function handleMarkdownClick(event) {
      const target = event.target
      if (target === null || typeof target?.closest !== 'function') return
      const anchor = target.closest('a')
      if (anchor === null || anchor === undefined) return
      event.preventDefault()
      const href = anchor.getAttribute('href') ?? ''
      if (/^(?:https?:|mailto:)/i.test(href.trim())) {
        window.open(href.trim(), '_blank', 'noopener,noreferrer')
      }
    }

    // ------------------------------------------------------------- bridge I/O

    class ExplorerApiError extends Error {
      constructor(payload, status) {
        super(typeof payload?.message === 'string' && payload.message !== ''
          ? payload.message
          : 'The Meideng Astr Explorer host bridge is unavailable')
        this.name = 'ExplorerApiError'
        this.code = typeof payload?.code === 'string' ? payload.code : 'BRIDGE_UNAVAILABLE'
        this.hint = typeof payload?.hint === 'string' ? payload.hint : undefined
        this.status = status
      }
    }

    function isAbort(error, signal) {
      return signal?.aborted === true || error?.name === 'AbortError' || error?.code === 'ABORTED'
    }

    function toUiError(error) {
      if (error instanceof ExplorerApiError) {
        return {
          code: error.code,
          message: error.message,
          ...(error.hint === undefined ? {} : { hint: error.hint }),
        }
      }
      return {
        code: 'BRIDGE_UNAVAILABLE',
        message: error instanceof Error ? error.message : String(error),
      }
    }

    async function bridge(path, body, signal) {
      let response
      try {
        response = await fetch(`${API_ROOT}/${path}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          credentials: 'same-origin',
          cache: 'no-store',
          body: JSON.stringify(body),
          signal,
        })
      } catch (error) {
        if (isAbort(error, signal)) throw error
        throw new ExplorerApiError({
          code: 'BRIDGE_UNAVAILABLE',
          message: error instanceof Error ? error.message : String(error),
        }, 0)
      }
      let payload
      try {
        payload = await response.json()
      } catch (error) {
        if (isAbort(error, signal)) throw error
        throw new ExplorerApiError({ code: 'BRIDGE_UNAVAILABLE', message: `HTTP ${response.status}` }, response.status)
      }
      if (!response.ok || payload?.ok !== true) {
        throw new ExplorerApiError(payload?.error, response.status)
      }
      return payload.value
    }

    // ---------------------------------------------------------------- artwork

    const STROKE = {
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.5,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
    }

    function AstrMark({ size = 16 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 36 36', 'aria-hidden': true, focusable: false,
        className: 'astr-mark',
      },
      h('rect', { x: 7, y: 12, width: 7, height: 12, rx: 2, fill: 'currentColor' }),
      h('rect', { x: 22, y: 12, width: 7, height: 12, rx: 2, fill: 'currentColor' }),
      h('path', {
        d: 'M14 18h8m-3-3 3 3-3 3', fill: 'none', stroke: 'currentColor', strokeWidth: 2,
        strokeLinecap: 'round', strokeLinejoin: 'round',
      }))
    }

    /** Folder and code brackets: the same subject as the package icon. */
    function GuideArtwork({ size = 36, className }) {
      return h('svg', {
        xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, viewBox: '0 0 36 36',
        className, 'aria-hidden': true, focusable: false,
      },
      h('path', { d: 'M5 11.5A2.5 2.5 0 0 1 7.5 9h5.7c.66 0 1.3.26 1.77.73l1.63 1.77h11.9A2.5 2.5 0 0 1 31 14v3H5v-5.5Z', fill: '#3b8fd4' }),
      h('rect', { x: 5, y: 14, width: 26, height: 15, rx: 2.7, fill: '#247bbf' }),
      h('path', {
        d: 'M13.2 18.2 10.4 21l2.8 2.8M22.8 18.2 25.6 21l-2.8 2.8M19.8 17.2l-3.6 7.6',
        fill: 'none', stroke: '#fbbf5a', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round',
      }))
    }

    function ChevronIcon() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false },
        h('path', { d: 'm6 3.5 4.5 4.5L6 12.5', ...STROKE, strokeWidth: 1.6 }))
    }

    function FolderIcon() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false },
        h('path', {
          d: 'M2 4.4A1.4 1.4 0 0 1 3.4 3h3.1l1.5 1.5h4.6A1.4 1.4 0 0 1 14 5.9v5.7A1.4 1.4 0 0 1 12.6 13H3.4A1.4 1.4 0 0 1 2 11.6V4.4Z',
          ...STROKE, strokeWidth: 1.35,
        }))
    }

    function ScriptIcon({ type }) {
      if (type === 'hook') {
        return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false, className: 'astr-type-icon astr-type-hook' },
          h('path', { d: 'M9.1 1.6 3.4 9h3.8l-.6 5.4L12.6 7H8.5l.6-5.4Z', fill: 'currentColor' }))
      }
      if (type === 'comment') {
        return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false, className: 'astr-type-icon astr-type-comment' },
          h('path', {
            d: 'M3 3.2h10a1.4 1.4 0 0 1 1.4 1.4v5.2a1.4 1.4 0 0 1-1.4 1.4H8.6L5.8 13.7v-2.5H3a1.4 1.4 0 0 1-1.4-1.4V4.6A1.4 1.4 0 0 1 3 3.2Z',
            ...STROKE, strokeWidth: 1.35,
          }),
          h('path', { d: 'M4.8 6.5h6.4M4.8 8.7h4.2', ...STROKE, strokeWidth: 1.25 }))
      }
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false, className: 'astr-type-icon astr-type-task' },
        h('rect', { x: 2, y: 2.25, width: 12, height: 11.5, rx: 2.25, ...STROKE, strokeWidth: 1.35 }),
        h('path', { d: 'M6.3 6 4.6 8l1.7 2M9.7 6 11.4 8l-1.7 2M8.6 5.4l-1.2 5.2', ...STROKE, strokeWidth: 1.25 }))
    }

    function RefreshIcon() {
      return h('svg', { width: 15, height: 15, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false },
        h('path', { d: 'M13.25 8a5.25 5.25 0 1 1-1.54-3.71', ...STROKE }),
        h('path', { d: 'M13.3 2.6v3.3H10', ...STROKE }))
    }

    function CloseIcon() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false },
        h('path', { d: 'm3.8 3.8 8.4 8.4M12.2 3.8l-8.4 8.4', ...STROKE, strokeWidth: 1.55 }))
    }

    function BackIcon() {
      return h('svg', { width: 15, height: 15, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false },
        h('path', { d: 'm9.6 3.4-4.6 4.6 4.6 4.6', ...STROKE, strokeWidth: 1.6 }))
    }

    function CopyIcon({ state }) {
      if (state === 'copied') {
        return h('svg', { width: 15, height: 15, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false },
          h('path', { d: 'm3.1 8.3 3.1 3.1 6.7-7', ...STROKE, strokeWidth: 1.7 }))
      }
      if (state === 'failed') return h(AlertIcon, { size: 15 })
      return h('svg', { width: 15, height: 15, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false },
        h('rect', { x: 5.4, y: 5.4, width: 8.1, height: 8.1, rx: 1.5, ...STROKE, strokeWidth: 1.35 }),
        h('path', { d: 'M10.6 5.4V4A1.5 1.5 0 0 0 9.1 2.5H4A1.5 1.5 0 0 0 2.5 4v5.1a1.5 1.5 0 0 0 1.5 1.5h1.4', ...STROKE, strokeWidth: 1.35 }))
    }

    function LockIcon() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false },
        h('rect', { x: 3, y: 7, width: 10, height: 6.8, rx: 1.6, ...STROKE, strokeWidth: 1.35 }),
        h('path', { d: 'M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7', ...STROKE, strokeWidth: 1.35 }))
    }

    function UserIcon({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false },
        h('circle', { cx: 8, cy: 5.2, r: 2.65, ...STROKE, strokeWidth: 1.4 }),
        h('path', { d: 'M2.9 13.3c.45-2.35 2.45-3.85 5.1-3.85s4.65 1.5 5.1 3.85', ...STROKE, strokeWidth: 1.4 }))
    }

    function LogoutIcon() {
      return h('svg', { width: 14, height: 14, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false },
        h('path', { d: 'M6.4 2.6H3.8A1.3 1.3 0 0 0 2.5 3.9v8.2a1.3 1.3 0 0 0 1.3 1.3h2.6', ...STROKE, strokeWidth: 1.4 }),
        h('path', { d: 'M6.5 8h6.9M10.6 5.2 13.4 8l-2.8 2.8', ...STROKE, strokeWidth: 1.4 }))
    }

    function AlertIcon({ size = 16 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false },
        h('path', { d: 'M8 2.1 14.2 13H1.8L8 2.1Z', ...STROKE, strokeWidth: 1.4 }),
        h('path', { d: 'M8 6.1v3.4', ...STROKE, strokeWidth: 1.5 }),
        h('circle', { cx: 8, cy: 11.35, r: 0.8, fill: 'currentColor' }))
    }

    function Spinner() {
      return h('span', { className: 'astr-spinner', 'aria-hidden': true })
    }

    // ------------------------------------------------------------------- tree

    function orderedEntries(entries) {
      const groups = entries.filter((entry) => entry.kind === 'group')
      const files = entries.filter((entry) => entry.kind !== 'group')
      groups.sort((a, b) => collator.compare(a.name, b.name) || a.id.localeCompare(b.id))
      files.sort((a, b) => collator.compare(a.name, b.name) || a.id.localeCompare(b.id))
      return [...groups, ...files]
    }

    function levelEntries(value) {
      const groups = Array.isArray(value?.groups)
        ? value.groups.filter((entry) => typeof entry?.id === 'string' && entry.id !== '')
          .map((entry) => ({ id: entry.id, name: String(entry.name ?? entry.id), type: 'group', kind: 'group' }))
        : []
      const scripts = Array.isArray(value?.scripts)
        ? value.scripts.filter((entry) => typeof entry?.id === 'string' && entry.id !== '')
          .map((entry) => ({ id: entry.id, name: String(entry.name ?? entry.id), type: entry.type === 'hook' || entry.type === 'comment' ? entry.type : 'task', kind: 'file' }))
        : []
      return [...groups, ...scripts]
    }

    function RetryButton({ onClick, t }) {
      return h('button', { type: 'button', className: 'astr-button astr-button-small', onClick },
        t('node.retry'))
    }

    function ErrorState({ error, onRetry, title, retryLabel, t }) {
      return h('div', { className: 'astr-state astr-state-error', role: 'alert', 'data-astr-error': error.code },
        h('div', { className: 'astr-state-art is-error' }, h(AlertIcon, { size: 20 })),
        h('p', { className: 'astr-state-title' }, title),
        h('p', { className: 'astr-state-message' }, error.message),
        (error.hint !== undefined || error.code === 'BRIDGE_UNAVAILABLE') &&
          h('p', { className: 'astr-state-hint' }, error.hint ?? t('bridge.unavailable')),
        typeof onRetry === 'function' && h('button', { type: 'button', className: 'astr-button', onClick: onRetry, 'data-astr-retry': '' },
          retryLabel ?? t('node.retry')))
    }

    function Level({ groupId, depth, levels, expanded, loadLevel, trail, selectedId, onToggle, onOpen, rememberRow, t }) {
      const level = levels.get(groupId)
      if (level === undefined || (level.status === 'loading' && level.entries === null)) {
        return h('p', { className: 'astr-note', role: 'status', 'data-astr-level-loading': groupId },
          h(Spinner), h('span', null, t('node.loading')))
      }
      const entries = level.entries === null ? [] : orderedEntries(level.entries)
      return h(Fragment, null,
        entries.length > 0 && h('ul', { className: 'astr-level' },
          entries.map((entry) => entry.kind === 'group'
            ? h(GroupNode, {
                key: `group:${entry.id}`, entry, depth, levels, expanded, loadLevel, trail,
                selectedId, onToggle, onOpen, rememberRow, t,
              })
            : h(ScriptNode, {
                key: `script:${entry.id}`, entry, depth, trail, selectedId, onOpen, rememberRow, t,
              }))),
        level.status === 'error' && h('div', { className: 'astr-note is-error', role: 'status', 'data-astr-level-error': groupId },
          h(AlertIcon, { size: 13 }),
          h('span', { className: 'astr-note-text' },
            entries.length > 0 ? `${t('node.refreshFailed')}: ${level.error.message}` : level.error.message),
          h(RetryButton, { onClick: () => { loadLevel(groupId) }, t })),
        level.status !== 'error' && level.entries !== null && entries.length === 0 &&
          h('p', { className: 'astr-note astr-note-empty', role: 'status' }, t('node.empty')))
    }

    function GroupNode({ entry, depth, levels, expanded, loadLevel, trail, selectedId, onToggle, onOpen, rememberRow, t }) {
      const open = expanded.has(entry.id)
      const childTrail = [...trail, entry]
      return h('li', { className: 'astr-item' },
        h('button', {
          type: 'button',
          className: 'astr-row astr-group-row',
          'aria-expanded': open,
          title: `${entry.name} · ${t('type.group')}`,
          'data-astr-group': entry.id,
          onClick: () => { onToggle(entry) },
        },
        h('span', { className: open ? 'astr-chevron is-open' : 'astr-chevron' }, h(ChevronIcon)),
        h('span', { className: 'astr-folder-icon' }, h(FolderIcon)),
        h('span', { className: 'astr-name' }, entry.name)),
        open && h('div', { className: 'astr-children' },
          h(Level, {
            groupId: entry.id, depth: depth + 1, levels, expanded, loadLevel, trail: childTrail,
            selectedId, onToggle, onOpen, rememberRow, t,
          })))
    }

    function ScriptNode({ entry, trail, selectedId, onOpen, rememberRow, t }) {
      const current = selectedId === entry.id
      return h('li', { className: 'astr-item' },
        h('button', {
          type: 'button',
          className: current ? 'astr-row astr-script-row is-current' : 'astr-row astr-script-row',
          'aria-current': current || undefined,
          title: `${entry.name} · ${t(`type.${entry.type}`)}`,
          'data-astr-script': entry.id,
          'data-astr-kind': entry.type,
          onClick: (event) => {
            rememberRow(event.currentTarget)
            onOpen(entry, trail)
          },
        },
        h('span', { className: 'astr-script-icon' }, h(ScriptIcon, { type: entry.type })),
        h('span', { className: 'astr-name' }, entry.name)))
    }

    // ----------------------------------------------------------------- viewer

    /**
     * Sign-in form shown directly whenever the Host reports AUTH_MISSING.
     * Passwords stay in this component's memory only until submission; they
     * are never persisted in browser storage or written back into the DOM.
     */
    function LoginForm({ onSubmit, t }) {
      const [username, setUsername] = useState('')
      const [password, setPassword] = useState('')
      const [submitting, setSubmitting] = useState(false)
      const [error, setError] = useState(null)
      const usernameRef = useRef(null)

      useEffect(() => {
        const input = usernameRef.current
        if (input !== null && typeof input.focus === 'function') input.focus()
      }, [])

      async function submit(event) {
        event.preventDefault()
        if (submitting) return
        const name = username.trim()
        if (name === '' || password === '') {
          setError({ code: 'INVALID_INPUT', message: t('login.required') })
          return
        }
        const presentedPassword = password
        setPassword('')
        setSubmitting(true)
        setError(null)
        try {
          await onSubmit({ username: name, password: presentedPassword })
          // Success unmounts this form as the Host status becomes configured.
        } catch (cause) {
          setSubmitting(false)
          setError(toUiError(cause))
        }
      }

      return h('div', { className: 'astr-auth-pane', 'data-astr-auth-pane': '' },
        h('form', { className: 'astr-login', onSubmit: submit, noValidate: true, 'data-astr-login': '', 'aria-busy': submitting },
          h('div', { className: 'astr-login-art' }, h(AstrMark, { size: 30 })),
          h('h2', { className: 'astr-login-title' }, t('login.title')),
          h('p', { className: 'astr-login-description' }, t('login.description')),
          error !== null && h('div', { className: 'astr-login-error', role: 'alert', 'data-astr-login-error': error.code },
            h(AlertIcon, { size: 15 }),
            h('div', { className: 'astr-login-error-copy' },
              h('span', { className: 'astr-login-error-message' }, error.message),
              error.hint !== undefined && h('span', { className: 'astr-login-error-hint' }, error.hint))),
          h('label', { className: 'astr-field' },
            h('span', { className: 'astr-field-label' }, t('login.username')),
            h('input', {
              ref: usernameRef,
              className: 'astr-input',
              type: 'text',
              name: 'username',
              autoComplete: 'username',
              autoCapitalize: 'none',
              autoCorrect: 'off',
              spellCheck: false,
              placeholder: t('login.usernamePlaceholder'),
              value: username,
              disabled: submitting,
              'data-astr-login-username': '',
              onChange: (event) => {
                setUsername(event.target.value)
                if (error !== null) setError(null)
              },
            })),
          h('label', { className: 'astr-field' },
            h('span', { className: 'astr-field-label' }, t('login.password')),
            h('input', {
              className: 'astr-input',
              type: 'password',
              name: 'password',
              autoComplete: 'current-password',
              placeholder: t('login.passwordPlaceholder'),
              value: password,
              disabled: submitting,
              'data-astr-login-password': '',
              onChange: (event) => {
                setPassword(event.target.value)
                if (error !== null) setError(null)
              },
            })),
          h('button', {
            type: 'submit',
            className: 'astr-login-submit',
            disabled: submitting,
            'data-astr-login-submit': '',
          }, submitting
            ? h(Fragment, null, h(Spinner), h('span', null, t('login.submitting')))
            : h('span', null, t('login.submit'))),
          h('p', { className: 'astr-login-footnote' }, h(LockIcon), h('span', null, t('login.footnote')))))
    }

    function ViewerEmpty({ t }) {
      return h('div', { className: 'astr-state astr-empty', 'data-astr-empty': '' },
        h('div', { className: 'astr-empty-art' }, h(AstrMark, { size: 30 })),
        h('p', { className: 'astr-empty-title' }, t('empty.title')),
        h('p', { className: 'astr-empty-description' }, t('empty.description')))
    }

    function ViewerLoading({ t }) {
      return h('div', { className: 'astr-state', role: 'status', 'data-astr-viewer-loading': '' },
        h(Spinner),
        h('p', { className: 'astr-state-message' }, t('viewer.loading')))
    }

    function Viewer({ selected, fileState, onBack, onRetry, onCopy, copied, backRef, t }) {
      const data = fileState.data
      const code = data !== null && typeof data.code === 'string' ? data.code : ''
      const type = data?.type || selected?.type || 'task'
      const isMarkdown = type === 'comment'
      const rendered = useMemo(
        () => (isMarkdown ? renderMarkdown(code, t) : highlightJavaScript(code)),
        [code, isMarkdown, t],
      )
      if (selected === null) return h(ViewerEmpty, { t })
      const error = fileState.error
      const heading = data?.name || selected.name
      const path = selected.path
      const slash = path.lastIndexOf('/')
      const folderPath = slash <= 0 ? '/' : path.slice(0, slash)
      const copyLabel = copied === 'copied' ? t('viewer.copied') : copied === 'failed' ? t('viewer.copyFailed') : t('viewer.copy')
      const languageLabel = isMarkdown ? 'Markdown' : 'JavaScript'
      return h(Fragment, null,
        h('div', { className: 'astr-viewer-head' },
          h('button', {
            type: 'button', className: 'astr-tool astr-back', ref: backRef,
            onClick: onBack, 'aria-label': t('viewer.back'), title: t('viewer.back'), 'data-astr-back': '',
          }, h(BackIcon)),
          h('div', { className: 'astr-file-identity', title: path },
            h('span', { className: 'astr-script-icon' }, h(ScriptIcon, { type })),
            h('span', { className: 'astr-file-name', 'data-astr-file-name': heading }, heading),
            h('span', { className: `astr-kind-badge is-${type}`, title: t(`type.${type}`) }, type),
            data !== null && h('span', { className: 'astr-file-meta' }, translate(t, 'viewer.lines', { count: countLines(data.code) }))),
          data !== null && h('button', {
            type: 'button',
            className: copied === 'copied' ? 'astr-tool is-success' : copied === 'failed' ? 'astr-tool is-error' : 'astr-tool',
            title: copyLabel,
            'aria-label': copyLabel,
            'data-astr-copy': copied,
            onClick: onCopy,
          }, h(CopyIcon, { state: copied })),
          h('span', { className: 'astr-sr-only', role: 'status', 'aria-live': 'polite' },
            copied === 'copied' ? t('viewer.copied') : copied === 'failed' ? t('viewer.copyFailed') : '')),
        h('div', { className: 'astr-doc-meta' },
          h('span', { className: 'astr-doc-path', title: path }, folderPath),
          h('span', { className: 'astr-doc-facts' },
            h('span', { className: 'astr-doc-language', 'data-astr-language': isMarkdown ? 'markdown' : 'javascript' }, languageLabel),
            h('span', { className: 'astr-doc-readonly' }, h(LockIcon), h('span', null, t('viewer.readonly'))))),
        h('div', {
          className: 'astr-viewer-body',
          'data-astr-viewer': selected.id,
          'data-astr-render': isMarkdown ? 'markdown' : 'javascript',
        },
          data === null && fileState.status === 'loading' && h(ViewerLoading, { t }),
          data === null && error !== null && h(ErrorState, {
            error, onRetry, title: t('viewer.failed'), retryLabel: t('viewer.retry'), t,
          }),
          data !== null && h(Fragment, null,
            error !== null && h('div', { className: 'astr-stale-banner', role: 'status' },
              h(AlertIcon, { size: 14 }),
              h('span', { className: 'astr-stale-text' }, `${t('viewer.stale')}: ${error.message}`),
              h('button', { type: 'button', className: 'astr-link-button', onClick: onRetry }, t('viewer.retry'))),
            isMarkdown
              ? h('div', {
                  className: 'astr-markdown-scroll',
                  tabIndex: 0,
                  role: 'region',
                  'aria-label': `${heading} · ${languageLabel} · ${t('viewer.readonly')}`,
                  'data-astr-markdown': '',
                },
                h('article', {
                  className: 'astr-markdown',
                  onClick: handleMarkdownClick,
                  dangerouslySetInnerHTML: { __html: rendered },
                }))
              : h('div', {
                className: 'astr-code-scroll',
                tabIndex: 0,
                role: 'region',
                'aria-label': `${heading} · ${languageLabel} · ${t('viewer.readonly')}`,
                'data-astr-code': '',
              },
              h('div', { className: 'astr-code-table' },
                h('pre', { className: 'astr-gutter', 'aria-hidden': true }, lineNumbers(code)),
                h('pre', { className: 'astr-code' }, h('code', { dangerouslySetInnerHTML: { __html: rendered } }))
              )
              )
            )
          )
        )
    }

    function lineNumbers(code) {
      const count = Math.max(1, countLines(code))
      const numbers = new Array(count)
      for (let index = 0; index < count; index += 1) numbers[index] = String(index + 1)
      return numbers.join('\n')
    }

    // ------------------------------------------------------------------ styles

    // Only DSH alias tokens supplied by the running theme are used for chrome,
    // ink, borders, status colours and interaction states. Literal values are
    // limited to geometry and the monospace font stack.
    const CSS = `
.astr-root {
  container-type: inline-size;
  container-name: astr-explorer;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  color: var(--dsw-alias-label-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: 1.5;
  background: var(--dsw-alias-bg-base);
  --astr-code-accent: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
}
.astr-root *, .astr-root *::before, .astr-root *::after { box-sizing: border-box; }
.astr-header {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 4px;
  height: 38px;
  padding: 0 6px 0 16px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-header-label {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 7px;
  min-width: 0;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.astr-header-label .astr-mark { flex: none; color: var(--dsw-alias-brand-primary); }
.astr-doc-tabs {
  display: flex;
  flex: 0 0 auto;
  align-items: stretch;
  gap: 2px;
  min-width: 0;
  height: 36px;
  padding: 4px 6px 0;
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 3%, transparent);
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  scrollbar-width: thin;
  overscroll-behavior-x: contain;
}
.astr-doc-tab {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  min-width: 76px;
  max-width: 220px;
  height: 31px;
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  border-radius: var(--dsw-radius-sm, 6px) var(--dsw-radius-sm, 6px) 0 0;
  transition: color 120ms ease, background 120ms ease;
}
@media (hover: hover) {
  .astr-doc-tab:not(.is-active):hover {
    color: var(--dsw-alias-label-primary);
    background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
  }
}
.astr-doc-tab.is-active {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  box-shadow: inset 0 -2px 0 var(--astr-code-accent);
}
.astr-doc-tab-main {
  display: inline-flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 100%;
  padding: 0 3px 0 8px;
  color: inherit;
  font: inherit;
  font-size: 12px;
  line-height: 1;
  text-align: left;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px) 0 0 0;
  cursor: pointer;
}
.astr-doc-tab.is-active .astr-doc-tab-main { font-weight: 500; }
.astr-doc-tab-main:focus-visible, .astr-doc-tab-close:focus-visible {
  outline: 1.5px solid var(--astr-code-accent);
  outline-offset: -1.5px;
}
.astr-doc-tab-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
}
.astr-doc-tab[data-state="loading"] .astr-doc-tab-icon { opacity: 0.55; }
.astr-doc-tab-name {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.astr-doc-tab-close {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 25px;
  margin-right: 3px;
  padding: 0;
  color: var(--dsw-alias-label-secondary);
  line-height: 1;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
}
.astr-doc-tab-close:hover {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 9%, transparent);
}
.astr-tool {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 6px;
  color: var(--dsw-alias-label-secondary);
  line-height: 1;
  background: transparent;
  border: none;
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
}
@media (hover: hover) {
  .astr-tool:hover { color: var(--dsw-alias-label-primary); background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent); }
}
.astr-tool:active { background: color-mix(in srgb, var(--dsw-alias-label-primary) 11%, transparent); }
.astr-tool:focus-visible, .astr-row:focus-visible, .astr-button:focus-visible, .astr-link-button:focus-visible {
  outline: 1.5px solid var(--dsw-alias-brand-primary);
  outline-offset: -1.5px;
}
.astr-tool.is-success { color: var(--dsw-alias-state-success-primary); }
.astr-tool.is-error { color: var(--dsw-alias-state-error-primary); }
.astr-body { display: flex; flex: 1 1 auto; min-width: 0; min-height: 0; }
.astr-tree-pane {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  width: auto;
  min-width: 0;
  min-height: 0;
  background: var(--dsw-alias-bg-base);
}
.astr-tree-scroll {
  flex: 1 1 auto;
  min-height: 0;
  margin-right: 2px;
  padding: 8px 0 8px 8px;
  overflow: auto;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
}
.astr-footer {
  position: relative;
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  min-width: 0;
  height: 32px;
  padding: 0 8px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.4;
  background: var(--dsw-alias-bg-base);
  border-top: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-account-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 4px 7px;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  line-height: 1.4;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
}
.astr-account-trigger svg { flex: none; }
.astr-account-trigger:hover, .astr-account-trigger[aria-expanded="true"] {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
}
.astr-account-trigger:focus-visible, .astr-logout-button:focus-visible {
  outline: 1.5px solid var(--dsw-alias-brand-primary);
  outline-offset: -1.5px;
}
.astr-account-name {
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.astr-account-caret {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-secondary);
  transform: rotate(-90deg);
  transition: transform 120ms ease;
}
.astr-account-caret.is-open { transform: rotate(90deg); }
.astr-account-anonymous {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding: 4px 7px;
  color: var(--dsw-alias-label-secondary);
}
.astr-account-anonymous svg { flex: none; }
.astr-account-popover {
  position: absolute;
  left: 8px;
  bottom: calc(100% + 6px);
  z-index: 30;
  width: min(264px, calc(100% - 16px));
  padding: 6px;
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 1.5;
  background: var(--dsw-alias-bg-overlay);
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg, 10px);
  box-shadow: var(--dsw-elevation-prominent);
}
.astr-popover-head {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  padding: 8px 8px 9px;
}
.astr-popover-avatar {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  color: var(--astr-code-accent);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  border-radius: 50%;
}
.astr-popover-info { flex: 1 1 auto; min-width: 0; }
.astr-popover-name {
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.astr-popover-source {
  margin-top: 1px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.45;
}
.astr-popover-actions {
  padding-top: 5px;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-logout-button {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  padding: 6px 8px;
  color: var(--dsw-alias-state-error-primary);
  font: inherit;
  font-weight: 500;
  line-height: 1.45;
  text-align: left;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
}
.astr-logout-button svg { flex: none; }
.astr-logout-button:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, transparent);
}
.astr-logout-button:disabled { opacity: 0.6; cursor: default; }
.astr-logout-button:focus-visible { outline-color: var(--dsw-alias-state-error-primary); }
.astr-popover-note {
  margin: 0;
  padding: 6px 8px 7px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.55;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-popover-error {
  margin: 0;
  padding: 4px 8px 7px;
  color: var(--dsw-alias-state-error-primary);
  font-size: 11px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

/* Sign-in shown in place of the browser whenever the Host reports AUTH_MISSING. */
.astr-auth-pane {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 0;
  padding: 24px 20px;
  overflow: auto;
  background: var(--dsw-alias-bg-base);
}
.astr-login {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 340px;
  color: var(--dsw-alias-label-primary);
}
.astr-login-art {
  display: flex;
  align-self: center;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  margin-bottom: 10px;
  color: var(--astr-code-accent);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  border-radius: 16px;
}
.astr-login-art .astr-mark { color: inherit; }
.astr-login-title {
  margin: 0 0 6px;
  color: var(--dsw-alias-label-primary);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
  text-align: center;
}
.astr-login-description {
  margin: 0 0 16px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.65;
  text-align: center;
}
.astr-login-error {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin: 0 0 12px;
  padding: 7px 9px;
  color: var(--dsw-alias-state-error-primary);
  font-size: 11.5px;
  line-height: 1.55;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent);
  border-radius: var(--dsw-radius-md, 8px);
}
.astr-login-error > svg { flex: none; margin-top: 1px; }
.astr-login-error-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.astr-login-error-message { font-weight: 500; overflow-wrap: anywhere; }
.astr-login-error-hint { color: var(--dsw-alias-label-secondary); font-size: 11px; }
.astr-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  margin: 0 0 12px;
}
.astr-field-label {
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.5;
}
.astr-input {
  box-sizing: border-box;
  width: 100%;
  height: 34px;
  padding: 0 10px;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: normal;
  background: var(--dsw-alias-bg-base);
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 8px);
  outline: none;
  transition: border-color 120ms ease, box-shadow 120ms ease;
}
.astr-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.78; }
.astr-input:hover:not(:disabled) { border-color: var(--astr-code-accent); }
.astr-input:focus {
  border-color: var(--astr-code-accent);
  box-shadow: 0 0 0 1px var(--astr-code-accent);
}
.astr-input:disabled { opacity: 0.6; cursor: default; }
.astr-login-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: 100%;
  height: 34px;
  margin-top: 2px;
  padding: 0 14px;
  color: var(--dsw-alias-bg-base);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  background: var(--dsw-alias-brand-primary);
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  cursor: pointer;
}
.astr-login-submit:hover:not(:disabled) { opacity: 0.88; }
.astr-login-submit:disabled { opacity: 0.58; cursor: default; }
.astr-login-submit:focus-visible { outline: 2px solid var(--astr-code-accent); outline-offset: 2px; }
.astr-login-submit .astr-spinner { border-color: currentColor; border-right-color: transparent; }
.astr-login-footnote {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 5px;
  margin: 12px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.55;
  text-align: center;
}
.astr-login-footnote svg { flex: none; margin-top: 2px; }
.astr-sidebar-note { display: none; }
.astr-viewer {
  display: none;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background: var(--dsw-alias-bg-base);
}
.astr-root[data-has-selection="true"] .astr-tree-pane { display: none; }
.astr-root[data-has-selection="true"] .astr-viewer { display: flex; }

@container astr-explorer (min-width: 620px) {
  .astr-tree-pane,
  .astr-root[data-has-selection="true"] .astr-tree-pane {
    display: flex;
    flex: 0 0 240px;
    width: 240px;
    border-right: 0.5px solid var(--dsw-alias-border-l1);
  }
  .astr-viewer, .astr-root[data-has-selection="true"] .astr-viewer { display: flex; }
  .astr-back { display: none; }
  .astr-sidebar-note { display: none; }
}
.astr-viewer-head {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 3px;
  height: 38px;
  padding: 0 6px 0 3px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-file-identity {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding-left: 1px;
}
.astr-file-name {
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.astr-file-meta {
  flex: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  white-space: nowrap;
}
.astr-kind-badge {
  flex: none;
  padding: 0 6px;
  color: var(--dsw-alias-label-secondary);
  font-size: 10px;
  font-weight: 500;
  line-height: 17px;
  letter-spacing: 0.02em;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  border-radius: 9px;
}
.astr-doc-meta {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 10px;
  height: 24px;
  padding: 0 12px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.4;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-doc-path {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  font-family: "Cascadia Mono", "Cascadia Code", Consolas, "SFMono-Regular", Menlo, monospace;
  font-size: 10.5px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.astr-doc-facts {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}
.astr-doc-language {
  padding: 0 5px;
  color: var(--dsw-alias-label-secondary);
  font-family: "Cascadia Mono", "Cascadia Code", Consolas, "SFMono-Regular", Menlo, monospace;
  font-size: 10px;
  line-height: 16px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  border-radius: 4px;
}
.astr-doc-readonly {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.astr-viewer-body {
  position: relative;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}
.astr-code-scroll {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  outline: none;
  overscroll-behavior: contain;
}
.astr-code-scroll:focus-visible, .astr-markdown-scroll:focus-visible { box-shadow: inset 0 0 0 1.5px var(--dsw-alias-brand-primary); }
.astr-code-table {
  display: flex;
  align-items: stretch;
  width: max-content;
  min-width: 100%;
  padding: 10px 0 16px;
  font-family: "Cascadia Mono", "Cascadia Code", Consolas, "SFMono-Regular", Menlo, monospace;
  font-size: 12px;
  font-variant-ligatures: none;
  line-height: 1.65;
  tab-size: 2;
}
.astr-gutter {
  position: sticky;
  left: 0;
  z-index: 1;
  flex: none;
  min-width: 42px;
  margin: 0;
  padding: 0 10px 0 12px;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  text-align: right;
  white-space: pre;
  user-select: none;
  background: var(--dsw-alias-bg-base);
  border-right: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-code {
  margin: 0;
  padding: 0 16px 0 12px;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  white-space: pre;
}
.astr-code code { font: inherit; }

/* JavaScript tokens (task / hook): semantic theme inks, never literal hex. */
.astr-code .hljs-comment, .astr-code .hljs-quote { color: var(--dsw-alias-label-secondary); font-style: italic; }
.astr-code .hljs-keyword, .astr-code .hljs-selector-tag, .astr-code .hljs-doctag,
.astr-code .hljs-variable.language_, .astr-code .hljs-meta .hljs-keyword { color: var(--astr-code-accent); font-weight: 600; }
.astr-code .hljs-title, .astr-code .hljs-title.function_, .astr-code .hljs-title.class_,
.astr-code .hljs-section, .astr-code .hljs-built_in { color: var(--astr-code-accent); }
.astr-code .hljs-title.function_, .astr-code .hljs-title.class_ { font-weight: 500; }
.astr-code .hljs-string, .astr-code .hljs-template-tag, .astr-code .hljs-template-variable,
.astr-code .hljs-link { color: var(--dsw-alias-state-success-primary); }
.astr-code .hljs-number, .astr-code .hljs-literal, .astr-code .hljs-symbol,
.astr-code .hljs-bullet, .astr-code .hljs-regexp { color: var(--dsw-alias-state-warn-primary); }
.astr-code .hljs-attr, .astr-code .hljs-attribute, .astr-code .hljs-property { color: var(--astr-code-accent); }
.astr-code .hljs-meta, .astr-code .hljs-operator, .astr-code .hljs-punctuation { color: var(--dsw-alias-label-secondary); }
.astr-code .hljs-subst { color: var(--dsw-alias-label-primary); }
.astr-code .hljs-addition { color: var(--dsw-alias-state-success-primary); }
.astr-code .hljs-deletion { color: var(--dsw-alias-state-error-primary); }
.astr-code .hljs-emphasis { font-style: italic; }
.astr-code .hljs-strong { font-weight: 600; }

/* Rendered Markdown (comment): all prose, code and tables use theme inks. */
.astr-markdown-scroll {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  outline: none;
  overscroll-behavior: contain;
}
.astr-markdown {
  width: 100%;
  max-width: 920px;
  margin: 0 auto;
  padding: 16px 24px 36px;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 1.72;
  overflow-wrap: anywhere;
}
.astr-markdown > :first-child { margin-top: 0; }
.astr-markdown > :last-child { margin-bottom: 0; }
.astr-markdown h1, .astr-markdown h2, .astr-markdown h3,
.astr-markdown h4, .astr-markdown h5, .astr-markdown h6 {
  margin: 1.35em 0 0.55em;
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  line-height: 1.35;
}
.astr-markdown h1 { padding-bottom: 0.32em; font-size: 21px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
.astr-markdown h2 { padding-bottom: 0.26em; font-size: 17px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
.astr-markdown h3 { font-size: 15px; }
.astr-markdown h4 { font-size: 13.5px; }
.astr-markdown h5 { font-size: 13px; }
.astr-markdown h6 { font-size: 12.5px; color: var(--dsw-alias-label-secondary); }
.astr-markdown p, .astr-markdown ul, .astr-markdown ol, .astr-markdown blockquote,
.astr-markdown pre, .astr-markdown table, .astr-markdown dl { margin: 0 0 0.9em; }
.astr-markdown ul, .astr-markdown ol { padding-left: 1.6em; }
.astr-markdown ul ul, .astr-markdown ul ol, .astr-markdown ol ul, .astr-markdown ol ol { margin-bottom: 0; }
.astr-markdown li + li { margin-top: 0.22em; }
.astr-markdown li > p { margin: 0.3em 0; }
.astr-markdown li::marker { color: var(--dsw-alias-label-secondary); }
.astr-markdown a { color: var(--astr-code-accent); text-decoration: underline; text-underline-offset: 2px; cursor: pointer; }
.astr-markdown strong { font-weight: 600; }
.astr-markdown del { color: var(--dsw-alias-label-secondary); }
.astr-markdown hr { height: 0; margin: 1.25em 0; border: 0; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.astr-markdown blockquote {
  margin-left: 0;
  margin-right: 0;
  padding: 0.1em 0 0.1em 12px;
  color: var(--dsw-alias-label-secondary);
  border-left: 2px solid var(--dsw-alias-border-l2);
}
.astr-markdown blockquote > :last-child { margin-bottom: 0; }
.astr-markdown code {
  padding: 0.12em 0.36em;
  color: var(--dsw-alias-label-primary);
  font-family: "Cascadia Mono", "Cascadia Code", Consolas, "SFMono-Regular", Menlo, monospace;
  font-size: 0.92em;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  border-radius: 4px;
}
.astr-markdown pre {
  padding: 10px 12px;
  overflow: auto;
  color: var(--dsw-alias-label-primary);
  font-family: "Cascadia Mono", "Cascadia Code", Consolas, "SFMono-Regular", Menlo, monospace;
  font-size: 12px;
  line-height: 1.65;
  tab-size: 2;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
  border: 0.5px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-md, 8px);
}
.astr-markdown pre code {
  padding: 0;
  font-size: inherit;
  line-height: inherit;
  background: transparent;
  border-radius: 0;
}
.astr-markdown table {
  display: block;
  width: max-content;
  max-width: 100%;
  overflow-x: auto;
  border-collapse: collapse;
  font-size: 12px;
  line-height: 1.55;
}
.astr-markdown th, .astr-markdown td {
  padding: 5px 10px;
  text-align: left;
  border: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-markdown th {
  font-weight: 600;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
}
.astr-markdown img { max-width: 100%; height: auto; border-radius: var(--dsw-radius-sm, 6px); }
.astr-markdown input[type="checkbox"] { margin: 0 0.35em 0 0; vertical-align: middle; accent-color: var(--astr-code-accent); }
.astr-markdown .astr-markdown-empty { color: var(--dsw-alias-label-secondary); }
.astr-level { margin: 0; padding: 0; list-style: none; }
.astr-item { margin: 0; padding: 0; }
.astr-row {
  display: flex;
  align-items: center;
  gap: 5px;
  width: 100%;
  min-width: 0;
  padding: 5px 10px;
  color: inherit;
  font: inherit;
  text-align: left;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  cursor: pointer;
}
@media (hover: hover) {
  .astr-row:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); }
}
.astr-row.is-current {
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
  box-shadow: inset 2px 0 0 var(--dsw-alias-brand-primary);
}
.astr-chevron {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 16px;
  color: var(--dsw-alias-label-secondary);
  transition: transform 120ms ease;
}
.astr-chevron.is-open { transform: rotate(90deg); }
.astr-folder-icon, .astr-script-icon { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 16px; height: 16px; }
.astr-folder-icon { color: var(--dsw-alias-label-secondary); }
.astr-group-row { padding-left: 6px; }
.astr-type-task { color: var(--dsw-alias-brand-primary); }
.astr-type-hook { color: var(--dsw-alias-state-warn-primary); }
.astr-type-comment { color: var(--dsw-alias-state-success-primary); }
.astr-children { padding-left: 18px; }
.astr-name { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.astr-note {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 4px 10px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.45;
}
.astr-note-empty { padding-left: 29px; }
.astr-note.is-error { color: var(--dsw-alias-state-error-primary); align-items: flex-start; flex-wrap: wrap; }
.astr-note.is-error > svg { flex: none; margin-top: 2px; }
.astr-note-text { flex: 1 1 120px; min-width: 0; overflow-wrap: anywhere; }
.astr-state {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 0;
  padding: 28px 24px;
  text-align: center;
}
.astr-state-title { margin: 4px 0 0; color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 500; }
.astr-state-message { max-width: 360px; margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
.astr-state-hint { max-width: 340px; margin: 0; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 1.6; }
.astr-state-art {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  border-radius: 12px;
}
.astr-state-art.is-error { color: var(--dsw-alias-state-error-primary); }
.astr-empty-art {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  margin-bottom: 4px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  border-radius: 16px;
}
.astr-empty-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 14px; font-weight: 500; }
.astr-empty-description { max-width: 300px; margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.65; }
.astr-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 28px;
  margin-top: 4px;
  padding: 3px 12px;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  cursor: pointer;
}
.astr-button:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 13%, transparent); }
.astr-button-small { min-height: 24px; margin-top: 0; padding: 1px 8px; font-size: 11px; }
.astr-link-button {
  flex: none;
  padding: 0;
  color: var(--dsw-alias-brand-primary);
  font: inherit;
  font-size: 11px;
  font-weight: 500;
  background: transparent;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.astr-stale-banner {
  display: flex;
  flex: 0 0 auto;
  align-items: flex-start;
  gap: 6px;
  padding: 6px 12px;
  color: var(--dsw-alias-state-error-primary);
  font-size: 11px;
  line-height: 1.55;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-stale-banner > svg { flex: none; margin-top: 1px; }
.astr-stale-text { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
.astr-stale-banner .astr-link-button { color: inherit; }
.astr-spinner {
  display: inline-block;
  flex: none;
  width: 12px;
  height: 12px;
  border: 1.5px solid var(--dsw-alias-brand-primary);
  border-right-color: transparent;
  border-radius: 50%;
  animation: astr-spin 0.75s linear infinite;
}
.astr-spinning { animation: astr-spin 0.75s linear infinite; }
.astr-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
@keyframes astr-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .astr-spinner { animation: none; opacity: 0.6; }
  .astr-spinning { animation: none; opacity: 0.5; }
  .astr-chevron, .astr-account-caret, .astr-input, .astr-doc-tab { transition: none; }
}
`

    // ------------------------------------------------------------- component

    function ExplorerBody(props) {
      // The slot binds `t` to our locale namespace. The fallback keeps a bare
      // standalone mount readable in development.
      const t = typeof props?.t === 'function' ? props.t : fallbackT
      const tabInfo = typeof props?.useTabInfo === 'function' ? props.useTabInfo() : undefined
      const sessionId = typeof props?.sessionId === 'string' && props.sessionId !== '' ? props.sessionId : undefined
      const tabId = tabInfo?.tab?.id
      const instanceKey = sessionId !== undefined
        ? `session:${sessionId}`
        : tabId !== undefined ? `tab:${String(tabId)}` : 'default'
      const runtime = getRuntimeStore(instanceKey)
      const [levels, setLevels] = useState(() => runtime.levels)
      const [expanded, setExpanded] = useState(() => runtime.expanded)
      const [selected, setSelected] = useState(() => runtime.selected)
      const [openTabs, setOpenTabs] = useState(() => runtime.openTabs)
      const [fileStates, setFileStates] = useState(() => runtime.fileStates)
      const [browsingTree, setBrowsingTree] = useState(() => runtime.browsingTree)
      const [copied, setCopied] = useState('idle')
      const [authState, setAuthState] = useState(() => runtime.authState)
      const [accountOpen, setAccountOpen] = useState(false)
      const [loggingOut, setLoggingOut] = useState(false)
      const [logoutError, setLogoutError] = useState(null)
      const levelSeq = useRef(new Map())
      const levelControllers = useRef(new Map())
      const fileSeq = useRef(new Map())
      const fileControllers = useRef(new Map())
      const copiedTimer = useRef(null)
      const mounted = useRef(false)
      const selectedRowRef = useRef(null)
      const backRef = useRef(null)
      const pendingFocus = useRef(null)
      const authSeq = useRef(0)
      const footerRef = useRef(null)
      const accountButtonRef = useRef(null)
      const logoutButtonRef = useRef(null)
      const treeScrollRef = useRef(null)
      const tabRefs = useRef(new Map())

      const loadLevel = useCallback(async (groupId, signal) => {
        const seq = (levelSeq.current.get(groupId) ?? 0) + 1
        levelSeq.current.set(groupId, seq)
        const previous = levelControllers.current.get(groupId)
        if (previous !== undefined) previous.abort()
        const controller = new AbortController()
        levelControllers.current.set(groupId, controller)
        const stop = () => { controller.abort() }
        if (signal?.aborted) controller.abort()
        else signal?.addEventListener('abort', stop, { once: true })

        setLevels((old) => {
          const next = new Map(old)
          const prior = next.get(groupId)
          next.set(groupId, {
            status: 'loading',
            entries: prior?.entries ?? null,
            error: null,
          })
          return next
        })
        try {
          const value = await bridge('list', { groupId }, controller.signal)
          if (controller.signal.aborted || levelSeq.current.get(groupId) !== seq) return
          const entries = levelEntries(value)
          if (!mounted.current) return
          runtime.levelLoadedAt.set(groupId, Date.now())
          setLevels((old) => {
            const next = new Map(old)
            next.set(groupId, { status: 'ready', entries, error: null })
            return next
          })
        } catch (error) {
          if (controller.signal.aborted || isAbort(error, controller.signal) || levelSeq.current.get(groupId) !== seq) return
          if (!mounted.current) return
          runtime.levelLoadedAt.delete(groupId)
          setLevels((old) => {
            const next = new Map(old)
            const prior = next.get(groupId)
            next.set(groupId, {
              status: 'error',
              entries: prior?.entries ?? null,
              error: toUiError(error),
            })
            return next
          })
        } finally {
          signal?.removeEventListener('abort', stop)
          if (levelControllers.current.get(groupId) === controller) {
            levelControllers.current.delete(groupId)
          }
        }
      }, [runtime])

      const readScript = useCallback(async (target, signal) => {
        const scriptId = target.id
        const seq = (fileSeq.current.get(scriptId) ?? 0) + 1
        fileSeq.current.set(scriptId, seq)
        const previous = fileControllers.current.get(scriptId)
        if (previous !== undefined) previous.abort()
        const controller = new AbortController()
        fileControllers.current.set(scriptId, controller)
        const stop = () => { controller.abort() }
        if (signal?.aborted) controller.abort()
        else signal?.addEventListener('abort', stop, { once: true })

        setFileStates((old) => {
          const next = new Map(old)
          const prior = next.get(scriptId)
          next.set(scriptId, { status: 'loading', data: prior?.data ?? null, error: null })
          return next
        })
        setCopied('idle')
        try {
          const value = await bridge('read', { scriptId }, controller.signal)
          if (controller.signal.aborted || fileSeq.current.get(scriptId) !== seq) return
          if (!mounted.current) return
          runtime.fileLoadedAt.set(scriptId, Date.now())
          const loadedName = value.name || target.name
          const loadedType = value.type || target.type
          setFileStates((old) => {
            const next = new Map(old)
            next.set(scriptId, { status: 'ready', data: value, error: null })
            return next
          })
          setOpenTabs((old) => old.map((tab) => tab.id === scriptId
            ? { ...tab, name: loadedName, type: loadedType }
            : tab))
          setSelected((old) => {
            if (old === null || old.id !== scriptId) return old
            return { ...old, name: loadedName, type: loadedType }
          })
        } catch (error) {
          if (controller.signal.aborted || isAbort(error, controller.signal) || fileSeq.current.get(scriptId) !== seq) return
          if (!mounted.current) return
          runtime.fileLoadedAt.delete(scriptId)
          setFileStates((old) => {
            const next = new Map(old)
            const prior = next.get(scriptId)
            next.set(scriptId, {
              status: 'error',
              data: prior?.data ?? null,
              error: toUiError(error),
            })
            return next
          })
        } finally {
          signal?.removeEventListener('abort', stop)
          if (fileControllers.current.get(scriptId) === controller) fileControllers.current.delete(scriptId)
        }
      }, [runtime])

      const refreshAuthStatus = useCallback(async (signal) => {
        const seq = authSeq.current + 1
        authSeq.current = seq
        try {
          const value = await bridge('auth/status', {}, signal)
          if (signal?.aborted || authSeq.current !== seq || !mounted.current) return
          setAuthState({
            status: 'ready',
            configured: value?.configured === true,
            username: typeof value?.username === 'string' && value.username !== '' ? value.username : null,
            source: typeof value?.source === 'string' ? value.source : 'external',
            canLogout: value?.canLogout === true,
            error: null,
          })
        } catch (error) {
          if (signal?.aborted || isAbort(error, signal) || authSeq.current !== seq || !mounted.current) return
          setAuthState({
            status: 'error', configured: false, username: null, source: 'missing', canLogout: false, error: toUiError(error),
          })
        }
      }, [])

      useEffect(() => {
        mounted.current = true
        const lifecycle = new AbortController()
        const now = Date.now()
        const cachedRoot = runtime.levels.get(ROOT)
        if (!(cachedRoot?.status === 'ready' && isFresh(runtime.levelLoadedAt.get(ROOT), now))) {
          loadLevel(ROOT, lifecycle.signal)
        }
        for (const groupId of runtime.expanded) {
          const cachedLevel = runtime.levels.get(groupId)
          if (!(cachedLevel?.status === 'ready' && isFresh(runtime.levelLoadedAt.get(groupId), now))) {
            loadLevel(groupId, lifecycle.signal)
          }
        }
        for (const tab of runtime.openTabs) {
          const cachedFile = runtime.fileStates.get(tab.id)
          const freshFile = cachedFile?.status === 'ready'
            && cachedFile.data !== null
            && isFresh(runtime.fileLoadedAt.get(tab.id), now)
          if (!freshFile) readScript(tab, lifecycle.signal)
        }
        refreshAuthStatus(lifecycle.signal)
        return () => {
          mounted.current = false
          authSeq.current += 1
          lifecycle.abort()
          for (const controller of levelControllers.current.values()) controller.abort()
          levelControllers.current.clear()
          for (const controller of fileControllers.current.values()) controller.abort()
          fileControllers.current.clear()
          if (copiedTimer.current !== null) clearTimeout(copiedTimer.current)
        }
      }, [loadLevel, readScript, refreshAuthStatus, runtime])

      // Keep the page-lifetime cache current without writing large/source data
      // to persistent browser storage.
      useEffect(() => {
        runtime.levels = levels
      }, [levels, runtime])

      useEffect(() => {
        runtime.fileStates = fileStates
      }, [fileStates, runtime])

      useEffect(() => {
        runtime.openTabs = openTabs
      }, [openTabs, runtime])

      useEffect(() => {
        runtime.browsingTree = browsingTree
      }, [browsingTree, runtime])

      useEffect(() => {
        runtime.authState = authState
      }, [authState, runtime])

      // Durable state contains only locator metadata (expanded ids and the
      // selected script's identity), keyed per Session/tab instance.
      useEffect(() => {
        runtime.expanded = expanded
        runtime.selected = selected
        writeStoredView(browserStorage(), instanceKey, { expanded: [...expanded], selected, tabs: openTabs })
      }, [expanded, selected, openTabs, instanceKey, runtime])

      // Keep the active internal file tab visible in a horizontally scrolling strip.
      useEffect(() => {
        if (selected === null) return
        const element = tabRefs.current.get(selected.id)
        if (element !== undefined && typeof element.scrollIntoView === 'function') {
          element.scrollIntoView({ block: 'nearest', inline: 'nearest' })
        }
      }, [selected, openTabs.length])

      // Returning to a previously scrolled tree restores its vertical position.
      useEffect(() => {
        const element = treeScrollRef.current
        if (element !== null && runtime.treeScrollTop > 0) element.scrollTop = runtime.treeScrollTop
      }, [levels, expanded, runtime])

      // Wide mode keeps both panes visible and leaves keyboard focus where the
      // reader put it. In narrow mode the tree is hidden while reading, so move
      // focus to the visible Back button and restore it to the chosen row on Back.
      useEffect(() => {
        const pending = pendingFocus.current
        if (pending === null) return
        pendingFocus.current = null
        const target = pending === 'viewer' ? backRef.current : selectedRowRef.current
        if (target !== null && target !== undefined && target.offsetParent !== null && typeof target.focus === 'function') {
          target.focus()
        }
      }, [selected, browsingTree])

      // Account popover: Escape closes and returns focus to the username;
      // a pointer press anywhere outside the footer closes it.
      useEffect(() => {
        if (!accountOpen) return undefined
        const focusTimer = setTimeout(() => {
          const button = logoutButtonRef.current
          if (button !== null && typeof button.focus === 'function') button.focus()
        }, 0)
        const onPointerDown = (event) => {
          if (footerRef.current !== null && !footerRef.current.contains(event.target)) setAccountOpen(false)
        }
        const onKeyDown = (event) => {
          if (event.key !== 'Escape') return
          event.stopPropagation()
          setAccountOpen(false)
          const trigger = accountButtonRef.current
          if (trigger !== null && typeof trigger.focus === 'function') trigger.focus()
        }
        document.addEventListener('pointerdown', onPointerDown)
        document.addEventListener('keydown', onKeyDown)
        return () => {
          clearTimeout(focusTimer)
          document.removeEventListener('pointerdown', onPointerDown)
          document.removeEventListener('keydown', onKeyDown)
        }
      }, [accountOpen])

      useEffect(() => {
        if (!authState.configured && accountOpen) setAccountOpen(false)
      }, [authState.configured, accountOpen])

      function rememberRow(element) {
        selectedRowRef.current = element
      }

      function toggleGroup(entry) {
        const opening = !expanded.has(entry.id)
        setExpanded((old) => {
          const next = new Set(old)
          if (opening) next.add(entry.id)
          else next.delete(entry.id)
          return next
        })
        if (opening) loadLevel(entry.id)
      }

      function openScript(entry, trail) {
        const target = {
          id: entry.id,
          name: entry.name,
          type: entry.type,
          path: `/${[...trail.map((group) => group.name), entry.name].join('/')}`,
        }
        pendingFocus.current = 'viewer'
        setBrowsingTree(false)
        setOpenTabs((old) => old.some((tab) => tab.id === target.id)
          ? old.map((tab) => (tab.id === target.id ? target : tab))
          : [...old, target])
        setSelected(target)
        readScript(target)
      }

      function activateTab(tabId) {
        const tab = openTabs.find((candidate) => candidate.id === tabId)
        if (tab === undefined) return
        pendingFocus.current = null
        setBrowsingTree(false)
        setSelected(tab)
        const cached = fileStates.get(tabId)
        const fresh = cached?.status === 'ready'
          && cached.data !== null
          && isFresh(runtime.fileLoadedAt.get(tabId), Date.now())
        if (!fresh && cached?.status !== 'loading') readScript(tab)
      }

      function closeTab(tabId) {
        const index = openTabs.findIndex((tab) => tab.id === tabId)
        if (index < 0) return
        fileSeq.current.set(tabId, (fileSeq.current.get(tabId) ?? 0) + 1)
        const controller = fileControllers.current.get(tabId)
        if (controller !== undefined) controller.abort()
        fileControllers.current.delete(tabId)
        runtime.fileLoadedAt.delete(tabId)
        const remaining = openTabs.filter((tab) => tab.id !== tabId)
        setOpenTabs(remaining)
        setFileStates((old) => {
          if (!old.has(tabId)) return old
          const next = new Map(old)
          next.delete(tabId)
          return next
        })
        if (selected?.id === tabId) {
          const fallback = remaining[Math.min(index, remaining.length - 1)] ?? null
          setSelected(fallback)
          setBrowsingTree(fallback === null)
          setCopied('idle')
        }
      }

      function goBack() {
        pendingFocus.current = 'tree'
        setBrowsingTree(true)
      }

      /** Abort all reads and forget cached script data after an identity change. */
      function resetExplorerData() {
        for (const controller of levelControllers.current.values()) controller.abort()
        levelControllers.current.clear()
        levelSeq.current = new Map()
        for (const controller of fileControllers.current.values()) controller.abort()
        fileControllers.current.clear()
        fileSeq.current = new Map()
        if (copiedTimer.current !== null) {
          clearTimeout(copiedTimer.current)
          copiedTimer.current = null
        }
        pendingFocus.current = null
        const freshLevels = new Map([[ROOT, { status: 'loading', entries: null, error: null }]])
        const freshFiles = new Map()
        // Clear both page-lifetime content cache and persisted navigation on logout.
        runtime.levels = freshLevels
        runtime.expanded = new Set()
        runtime.selected = null
        runtime.openTabs = []
        runtime.fileStates = freshFiles
        runtime.browsingTree = true
        runtime.levelLoadedAt = new Map()
        runtime.fileLoadedAt = new Map()
        runtime.treeScrollTop = 0
        tabRefs.current.clear()
        clearStoredView(browserStorage(), instanceKey)
        setLevels(freshLevels)
        setExpanded(runtime.expanded)
        setSelected(null)
        setOpenTabs([])
        setFileStates(freshFiles)
        setBrowsingTree(true)
        setCopied('idle')
        setAccountOpen(false)
        setLoggingOut(false)
        setLogoutError(null)
      }

      function adoptAuthStatus(value) {
        setAuthState({
          status: 'ready',
          configured: value?.configured === true,
          username: typeof value?.username === 'string' && value.username !== '' ? value.username : null,
          source: typeof value?.source === 'string' ? value.source : 'external',
          canLogout: value?.canLogout === true,
          error: null,
        })
      }

      async function signIn(credentials) {
        const value = await bridge('auth/login', credentials)
        if (!mounted.current) return
        adoptAuthStatus(value)
        resetExplorerData()
        loadLevel(ROOT)
      }

      async function signOut() {
        if (loggingOut) return
        setLoggingOut(true)
        setLogoutError(null)
        try {
          const value = await bridge('auth/logout', {})
          if (!mounted.current) return
          adoptAuthStatus(value)
          resetExplorerData()
          loadLevel(ROOT)
        } catch (error) {
          if (!mounted.current) return
          setLoggingOut(false)
          setLogoutError(toUiError(error).message)
        }
      }

      function refreshAll() {
        refreshAuthStatus()
        loadLevel(ROOT)
        for (const groupId of expanded) loadLevel(groupId)
        for (const tab of openTabs) readScript(tab)
      }

      async function copyCode() {
        const code = selected === null ? undefined : fileStates.get(selected.id)?.data?.code
        if (typeof code !== 'string') return
        let outcome = 'copied'
        try {
          await navigator.clipboard.writeText(code)
        } catch {
          outcome = 'failed'
        }
        setCopied(outcome)
        if (copiedTimer.current !== null) clearTimeout(copiedTimer.current)
        copiedTimer.current = setTimeout(() => {
          copiedTimer.current = null
          if (mounted.current) setCopied('idle')
        }, outcome === 'failed' ? 3500 : 1600)
      }

      const idleFileState = { status: 'idle', data: null, error: null }
      const activeFileState = selected === null
        ? idleFileState
        : fileStates.get(selected.id) ?? { status: 'loading', data: null, error: null }
      const busy = [...fileStates.values()].some((entry) => entry.status === 'loading')
        || [...levels.values()].some((level) => level.status === 'loading')
      const rootLevel = levels.get(ROOT)
      const showViewer = selected !== null && !browsingTree
      const authMissing = (authState.status === 'ready' && !authState.configured)
        || (rootLevel?.status === 'error' && rootLevel.error?.code === 'AUTH_MISSING')
        || [...fileStates.values()].some((entry) => entry.status === 'error' && entry.error?.code === 'AUTH_MISSING')
      const accountName = authState.configured
        ? (authState.username ?? t('account.signedIn'))
        : (authState.status === 'checking' ? t('account.checking') : t('account.notSignedIn'))
      const sourceNote = authState.source === 'stored'
        ? t('account.sourceStored')
        : authState.source === 'mixed' ? t('account.sourceMixed') : t('account.sourceExternal')

      return h(Fragment, null,
        h('style', null, CSS),
        h('div', {
          className: 'astr-root',
          'data-astr-explorer': '',
          'data-has-selection': showViewer ? 'true' : 'false',
          'data-browsing-tree': browsingTree ? 'true' : 'false',
          'data-open-tabs': openTabs.length,
          'data-astr-busy': busy ? 'true' : 'false',
          'data-auth-missing': authMissing ? 'true' : 'false',
        },
        h('div', { className: 'astr-header' },
          h('div', { className: 'astr-header-label' }, h(AstrMark, { size: 16 }), h('span', null, t('tab.title'))),
          h('button', {
            type: 'button',
            className: busy ? 'astr-tool astr-refresh is-busy' : 'astr-tool astr-refresh',
            title: busy ? t('status.busy') : t('refresh'),
            'aria-label': t('refresh'),
            'aria-busy': busy,
            'data-astr-refresh': '',
            onClick: refreshAll,
          }, h('span', { className: busy ? 'astr-refresh-glyph astr-spinning' : 'astr-refresh-glyph' }, h(RefreshIcon))),
          h('span', { className: 'astr-sr-only', role: 'status', 'aria-live': 'polite' }, busy ? t('status.busy') : t('status.ready'))),
        !authMissing && openTabs.length > 0 && h('div', {
          className: 'astr-doc-tabs',
          role: 'tablist',
          'aria-label': t('tabs.label'),
          'data-astr-tabs': '',
        }, openTabs.map((tab) => {
          const active = selected?.id === tab.id
          const state = fileStates.get(tab.id)
          const closeLabel = translate(t, 'tabs.close', { name: tab.name })
          return h('div', {
            key: `tab:${tab.id}`,
            className: active ? 'astr-doc-tab is-active' : 'astr-doc-tab',
            'data-astr-doc-tab': tab.id,
            'data-state': state?.status ?? 'idle',
          },
          h('button', {
            type: 'button',
            role: 'tab',
            'aria-selected': active,
            className: 'astr-doc-tab-main',
            title: tab.path,
            ref: (element) => {
              if (element !== null) tabRefs.current.set(tab.id, element)
              else tabRefs.current.delete(tab.id)
            },
            onClick: () => activateTab(tab.id),
          },
          h('span', { className: 'astr-doc-tab-icon' }, h(ScriptIcon, { type: tab.type })),
          h('span', { className: 'astr-doc-tab-name' }, tab.name)),
          h('button', {
            type: 'button',
            className: 'astr-doc-tab-close',
            title: closeLabel,
            'aria-label': closeLabel,
            'data-astr-doc-close': tab.id,
            onClick: (event) => {
              event.stopPropagation()
              closeTab(tab.id)
            },
          }, h(CloseIcon)))
        })),
        authMissing
          ? h(LoginForm, { onSubmit: signIn, t })
          : h('div', { className: 'astr-body' },
            h('div', { className: 'astr-tree-pane', role: 'navigation', 'aria-label': t('tree.label') },
              h('div', {
                className: 'astr-tree-scroll',
                ref: treeScrollRef,
                onScroll: (event) => { runtime.treeScrollTop = event.currentTarget.scrollTop },
              },
                rootLevel !== undefined && rootLevel.status === 'error' && (rootLevel.entries === null || rootLevel.entries.length === 0)
                  ? h(ErrorState, { error: rootLevel.error, onRetry: () => { refreshAuthStatus(); loadLevel(ROOT) }, title: t('tree.failed'), t })
                  : rootLevel === undefined || (rootLevel.status === 'loading' && rootLevel.entries === null)
                    ? h('p', { className: 'astr-note', role: 'status' }, h(Spinner), h('span', null, t('tree.loading')))
                    : h('div', { className: 'astr-tree' },
                      h(Level, {
                        groupId: ROOT, depth: 0, levels, expanded, loadLevel, trail: [],
                        selectedId: selected?.id ?? null, onToggle: toggleGroup, onOpen: openScript,
                        rememberRow, t,
                      })))),
            h('section', { className: 'astr-viewer', 'aria-label': t('tab.title') },
              h(Viewer, {
                selected, fileState: activeFileState, onBack: goBack,
                onRetry: () => { if (selected !== null) readScript(selected) },
                onCopy: copyCode, copied, backRef, t,
              }))),
        h('div', { className: 'astr-footer', ref: footerRef, 'data-astr-footer': '' },
          authState.configured
            ? h('button', {
              type: 'button',
              ref: accountButtonRef,
              className: 'astr-account-trigger',
              title: t('account.open'),
              'aria-haspopup': 'dialog',
              'aria-expanded': accountOpen,
              'aria-controls': accountOpen ? 'astr-account-popover' : undefined,
              'data-astr-account': '',
              'data-astr-source': authState.source,
              onClick: () => {
                setLogoutError(null)
                setAccountOpen((open) => !open)
              },
            },
            h(UserIcon),
            h('span', { className: 'astr-account-name', 'data-astr-username': authState.username ?? '' }, accountName),
            h('span', { className: accountOpen ? 'astr-account-caret is-open' : 'astr-account-caret' }, h(ChevronIcon)))
            : h('span', { className: 'astr-account-anonymous', 'data-astr-account-state': authState.status },
              h(UserIcon),
              h('span', { 'data-astr-username': '' }, accountName)),
          accountOpen && authState.configured && h('div', {
            id: 'astr-account-popover',
            className: 'astr-account-popover',
            role: 'dialog',
            'aria-label': t('account.title'),
            'data-astr-account-popover': '',
          },
          h('div', { className: 'astr-popover-head' },
            h('span', { className: 'astr-popover-avatar' }, h(UserIcon, { size: 17 })),
            h('div', { className: 'astr-popover-info' },
              h('div', { className: 'astr-popover-name', title: accountName }, accountName),
              h('div', { className: 'astr-popover-source' }, sourceNote))),
          authState.canLogout
            ? h('div', { className: 'astr-popover-actions' },
              h('button', {
                type: 'button',
                ref: logoutButtonRef,
                className: 'astr-logout-button',
                disabled: loggingOut,
                'data-astr-logout': '',
                onClick: signOut,
              },
              loggingOut ? h(Spinner) : h(LogoutIcon),
              h('span', null, loggingOut ? t('account.loggingOut') : t('account.logout'))))
            : h('p', { className: 'astr-popover-note' }, t('account.externalNote')),
          logoutError !== null && h('p', { className: 'astr-popover-error', role: 'alert' },
            `${t('account.logoutFailed')}: ${logoutError}`)))))
    }

    function fallbackT(key) { return zh[key] ?? key }

    function ExplorerTitle(props) {
      const t = typeof props?.t === 'function' ? props.t : fallbackT
      return h(Fragment, null,
        h('span', { className: 'astr-title-mark', style: { display: 'inline-flex', flex: 'none', color: 'var(--dsw-alias-brand-primary)' } }, h(AstrMark, { size: 16 })),
        h('span', null, t('tab.title')))
    }

    function apply(ctx) {
      const t = ctx.locale.bind(NS)
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'astr-explorer: dictionaries')
      ctx.effect(() => ctx.sidebarRightTabs.register({
        id: TAB_ID,
        kind: TAB_KIND,
        priority: 'extension',
        title: () => t('tab.title'),
        guide: [{
          id: 'astr',
          order: 30,
          title: () => t('guide.title'),
          description: () => t('guide.description'),
          icon: GuideArtwork,
        }],
      }), 'astr-explorer: tab type')
      ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
        name: 'sidebar.right.pane.tab', key: TAB_ID, locale: NS,
      }, ExplorerBody)), 'astr-explorer: tab body')
      ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
        name: 'sidebar.right.pane.tab.title', key: TAB_ID, locale: NS,
      }, ExplorerTitle)), 'astr-explorer: tab title')
    }

    return {
      inject: ['slots', 'sidebarRightTabs', 'locale'],
      apply,
    }
}
