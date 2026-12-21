# Changelog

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
