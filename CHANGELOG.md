# Changelog

## 0.1.4 — 2026-12-29

- Open multiple scripts at once as internal document tabs inside Meideng Astr Explorer, without leaving the pane or losing the other open files.
- Clicking a script adds a tab or activates the existing tab for that script id. Each tab has a close button; closing the active tab activates its nearest remaining neighbour, and closing the last tab returns to the normal empty/tree state.
- Keep one independent cached document state and request controller per open script, so switching/opening tabs never abandons another tab in a permanent loading state.
- Refresh now revalidates every open script tab. Switching tabs reuses fresh content immediately and refreshes stale/error content in the background while keeping its previous successful content visible.
- Persist the ordered open-tab list, active tab, and expanded folders per Session. The storage codec is now version 2, persists only locator metadata, and migrates version-1 single-file records from 0.1.3 into a one-tab workspace automatically.
- Keep the tab strip visible when returning to the tree in narrow mode, and clear all tabs plus cached script bodies on logout.

## 0.1.3 — 2026-12-29

- Remember the open view per DSH Session/tab. Switching to another right-sidebar tab and back no longer loses expanded folders or the current script.
- Keep a page-lifetime in-memory cache of directory listings, script content, and tree scroll position. Returning within 30 seconds reuses it immediately; older entries are shown immediately and revalidated in the background.
- Persist only navigation locators (expanded group ids and the selected script's id/name/type/path) in browser `localStorage` under a versioned key. Script source, credentials, and directory contents are never written to durable browser storage.
- Restore persisted navigation after a page reload by fetching the needed groups and the selected script again. Signing out clears both the memory cache and the persisted locator for that instance.
- Add a malformed/quota-safe storage codec and regression tests for per-Session isolation, credential/source exclusion, bounds, and restoration paths.

## 0.1.2 — 2026-12-29

- Widen `engines.dsh` from `^0.3.0-rc.3` to `^0.3.0-rc.3 || ^0.4.0-rc.1`, so DSH 0.4 release candidates accept the bundle again.
- Verified against the running DSH 0.4.0-rc.1 Host, Client module loader, right-sidebar slots, credentials service, and credential store APIs. No plugin API migration was required for 0.4.0-rc.1.
- No runtime dependency or browser bundle changes are needed for this compatibility release.

## 0.1.1 — 2026-12-23

- Fix `STORE_UNAVAILABLE` on fresh DSH starts: the account service now resolves `ctx.credentials` lazily for every status, sign-in, and sign-out operation instead of capturing it when the plugin activates. This removes the activation-order race with DSH's optional credentials service.
- Improve credential-store diagnostics: a real write/clear failure now names the failed operation and includes a bounded underlying error hint, while a missing service is reported distinctly. Partial two-ref writes are rolled back.
- Add regression tests that activate the plugin before `ctx.credentials` exists and then supply the store later.

## 0.1.0 — 2026-12-21

- First read-only release as the standalone `@yixikkjkj/dsh-meideng-astr-explorer` DSH bundle.
- Adds a **Meideng Astr** page to the DSH right sidebar with lazy meideng-astr folders and scripts keyed by id.
- Highlights `task` and `hook` scripts as JavaScript with line numbers; renders `comment` scripts as sanitized GitHub-flavored Markdown.
- Copies the original source from either viewer.
- Reads credentials from DSH `ctx.credentials`, with PowerShell profile and environment fallbacks.
- Shows a sign-in form directly on `AUTH_MISSING`; verifies credentials with astr and saves `ASTR_USER` / `ASTR_PASS` separately in the DSH credential store.
- Shows the signed-in username in the footer with an account/sign-out popover.
- Never acquires a meideng-astr edit lock while browsing, signing in, refreshing, or signing out.
- Bundles the browser dependencies and Host astr client inside this package; no runtime dependency on the parent MCP server checkout.
