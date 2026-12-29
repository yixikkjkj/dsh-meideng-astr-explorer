# Meideng Astr Explorer (`@yixikkjkj/dsh-meideng-astr-explorer`)

只读的 meideng-astr 脚本浏览器，作为 DeepSeek Harness 的右侧栏标签页运行。本仓库是名为 `@yixikkjkj/dsh-meideng-astr-explorer` 的独立 DSH 双端插件包，可独立安装、测试、打包发布。

- GitHub: [yixikkjkj/dsh-meideng-astr-explorer](https://github.com/yixikkjkj/dsh-meideng-astr-explorer)
- npm（发布后）: `@yixikkjkj/dsh-meideng-astr-explorer`
- DSH 兼容范围：`^0.3.0-rc.3 || ^0.4.0-rc.1`（保留 0.3 支持，同时适配 0.4 release candidate）。

## 使用

1. 在已有 Session 的右侧栏点击 **+**（添加标签页），选择 **Meideng Astr**。
2. 点击分组展开下一层；分组每次展开都会重新读取，折叠后再展开也会重新读取。
3. 点击脚本查看当前**已保存**的内容，查看器按脚本类型渲染：
   - `task` / `hook`：按 **JavaScript** 做语法高亮，带行号和横向/纵向滚动；
   - `comment`：按 **GitHub Flavored Markdown** 渲染标题、段落、列表、引用、表格、链接和代码块；
   - 右上角复制按钮始终复制**原始源码**（Markdown 复制的是原始 Markdown，而不是渲染后的 HTML）。
4. 顶部刷新按钮会刷新根目录、所有已展开分组和当前脚本。刷新失败时保留上次成功读取的内容。
5. 阅读区标题栏下方会显示所在分组路径、语言（`JavaScript` / `Markdown`）和只读状态，避免重名脚本混淆。
6. 底栏显示当前 meideng-astr **用户名**。点击用户名会弹出账号 popover：由 DSH 凭据库保存的账号可直接点 **退出登录**；由环境变量或 PowerShell profile 提供的账号会说明来源，不会假装已经清除那些外部配置。
7. 未取得凭据（Host 返回 `AUTH_MISSING`）时不显示文件树，直接在标签页中显示 **登录 meideng-astr** 表单。
8. **多文件标签**：点击脚本会在 Explorer 顶部新增并激活一个文件标签；再次打开同一脚本只激活原标签。可同时保留多个已打开脚本，点击标签即可在它们之间切换，无需回到文件树。每个标签右侧有独立关闭按钮；关闭当前标签会自动激活相邻标签，关闭最后一个标签回到空状态/文件树。窄模式下点阅读区返回文件树时，顶部已打开的标签仍保留，点击任意标签即可返回阅读。

### 状态记忆与缓存

- **切到其他右侧栏标签再回来**：当前 Session 的展开分组、全部已打开文件标签、当前活动标签和树滚动位置都会保持；目录条目与每个已打开脚本的正文分别在同一页面生命周期内缓存，无需重新逐层展开或重新打开。
- **标签之间切换**：每个打开脚本有独立的加载状态、错误状态和请求控制器。30 秒内切到已加载标签直接复用缓存；缓存过期或上次失败时保留旧内容并在后台刷新。顶部刷新按钮会重新读取根目录、已展开分组和**所有已打开的脚本标签**。
- **刷新页面后**：只恢复导航定位信息（已展开分组的 `_id`、有序的打开标签列表，以及当前活动标签的 `id/name/type/path`），并重新向 Host 读取所需目录和每个标签正文，不存储旧源码。0.1.3 保存的单文件记录会自动迁移成一个标签。
- **持久化边界**：浏览器 `localStorage` 中的 `dsh.meideng-astr-explorer.navigation.v1`（版本 2 编码，最多 32 个打开标签）只保存轻量定位元数据；脚本正文、目录条目和凭据都不会写入持久存储。退出登录会同时清除全部标签、内存脚本缓存与该 Session 的持久化导航。多个 Session 各自独立保存。

右侧栏较宽时（本页宽度 ≥ 620px）文件树与脚本并排显示；较窄时先显示文件树，点开脚本后显示阅读区，阅读区左上角的返回按钮回到文件树。把右侧栏拖宽或拖成浮动面板，即可同时查看两者。

## 数据与锁

- 浏览只调用 `GET /scripts/list?group=…` 和 `GET /scripts/script/:id`；登录表单提交后用 `GET /get_user_name` 验证账号。账号状态和登录/退出只读写 DSH 自己的凭据库，不修改 meideng-astr 平台。
- 不调用 `lock_script`、`unlock_script`、`steal_lock`，不发起保存、新建、重命名或运行。
- 凭据只在 DSH Host 进程内读取和使用，不会发往浏览器。优先通过 DSH 的 `ctx.credentials` 读取：先取 `ASTR_AUTH`，否则同时取 `ASTR_USER` + `ASTR_PASS`；两者都不存在时才兼容回退到 PowerShell profile / DSH Host 环境变量。
- 不修改 DSH 的 `ctx.fs`、本地文件标签页或 MCP 工具。

## 配置凭据（无需环境变量）

### 方式一：在 Explorer 登录表单中保存（推荐）

当 DSH 凭据库、环境变量、PowerShell profile 都没有完整的 meideng-astr 凭据时，打开 **Meideng Astr** 标签页会直接看到登录表单：

1. 输入 meideng-astr（LDAP）用户名和密码，点击 **登录**。
2. Host 先用这组凭据调用 `GET /get_user_name` 验证；验证失败不会写入或覆盖凭据。
3. 验证成功后，Host 调用 `ctx.credentials.set` **分别保存** `ASTR_USER` 和 `ASTR_PASS` 两个 ref（不合并保存 `ASTR_AUTH`）。
4. 浏览器只收到 `{configured, username, source, canLogout}`，永远收不到已保存的密码；输入框提交后会立即清空密码。
5. 登录成功后自动重新读取文件树；底栏显示用户名，点击可退出。

退出登录只移除 **DSH 凭据文件中保存的** `ASTR_PASS`、`ASTR_USER`、`ASTR_AUTH`，不会改 PowerShell profile、环境变量或删除其他插件的凭据。如果退出后环境/PowerShell 仍提供可用 meideng-astr 账号，Explorer 会继续显示那个账号并注明它来自外部来源；因此这种情况不显示误导性的“退出”按钮。

DSH 目前没有一个面向任意自定义引用的通用“凭据管理器”页面；Settings 里的密钥表单只服务内置模型、联网搜索和连接器等条目。所以 Explorer 自带了这个表单。也保留下面两种由管理员预置的方式：

### 方式二：直接编辑 DSH 本地凭据文件

默认文件是 `%USERPROFILE%\.dsh\.credentials.yaml`（`DSH_HOME` 改变时位于其下的 `.credentials.yaml`）。若文件已有其他条目，只在其 `refs` 映射中添加，不要覆盖现有内容：

```yaml
version: 1
refs:
  # 任选一种：单个 ASTR_AUTH，或者分开的 ASTR_USER / ASTR_PASS
  ASTR_AUTH: "你的用户名:你的密码"
  # ASTR_USER: "你的用户名"
  # ASTR_PASS: "你的密码"
```

`ASTR_AUTH` 也接受已经是 `Basic ...` 形式的值。保存后 DSH 会自动重载文件，下一次刷新 Explorer 即生效，无需重启。凭据值只应写在本机这个 DSH 凭据文件中，不要写进插件的 `cordis.patch.yml` 或提交到仓库。

### 方式三：由 Host 插件或脚本调用 DSH 凭据 API

```js
await ctx.credentials.set(credentialRef('ASTR_AUTH'), '你的用户名:你的密码')
// 或者分别保存：
// await ctx.credentials.set(credentialRef('ASTR_USER'), '你的用户名')
// await ctx.credentials.set(credentialRef('ASTR_PASS'), '你的密码')
```

`ctx.credentials.describe(...)` 只返回是否配置、来源和掩码，不会返回明文；`unset(...)` 移除已保存值并回退到环境来源。表单、文件方式与 API 方式写入的是同一个 store。

注意：DSH 文档说明，这个本地 store 用于让密钥不进入配置、日志或模型上下文，不是针对同一个 OS 用户下运行的 Agent 工具进程的隔离边界。

## 边界

- 第一版是只读查看，不提供编辑、保存、运行或内容搜索。
- meideng-astr 没有给该接口提供推送；内容变化通过重新点击、手动刷新或重新展开目录获取。
- 树节点和请求以 meideng-astr 的 `_id` 为准；路径只用于展示，因为平台允许重名。
- 这不是一个对 AI 模型暴露的虚拟文件系统；模型仍然使用已有的 MCP 工具。

## 渲染与安全

- JavaScript 高亮使用随插件打包的 `highlight.js` 核心与 JavaScript 语法；颜色全部映射到 DSH 主题 token，随明暗主题变化。
- Markdown 使用 `marked` 解析，再用 `DOMPurify` 清洗：脚本、事件处理属性、内联样式和 `iframe`/`object`/`svg` 等嵌入内容会被移除。
- Markdown 中的 `http(s)` / `mailto` 链接会在新窗口打开，其他相对链接不会导航当前 DSH 页面。围栏代码块以代码块样式显示，不额外做语法高亮。
- 浏览器 bundle 自带这些库（约 180 KB 未压缩），不从 CDN 加载；React 仍来自 DSH 内置共享模块表。第三方许可见 [`THIRD_PARTY_NOTICES/`](THIRD_PARTY_NOTICES/README.md)。

## 开发与构建

- Host 端是普通 ESM：[`index.js`](index.js)、[`lib/service.mjs`](lib/service.mjs)、[`lib/credentials.mjs`](lib/credentials.mjs)、[`lib/account.mjs`](lib/account.mjs)，不需要构建。
- [`lib/astr/`](lib/astr/) 是本插件内置的纯 HTTP 客户端（`client/http/auth/errors/paths`），随包发布，不依赖其他仓库或额外运行时依赖。该目录最初从 MCP server 的共享客户端 vendoring 而来，今后在本仓库独立维护。
- Client 端源码在 [`src/client/entry.js`](src/client/entry.js)。仓库里的 [`client.js`](client.js) 是构建产物，由 DSH 直接加载，请不要手改。
- 在本目录执行 `npm ci` 安装构建依赖（`esbuild`、`highlight.js`、`marked`、`dompurify`，全部是 `devDependencies`）。
- 修改 Client 后运行 `npm run build`（`npm pack` 的 `prepack` 也会自动执行）。[`scripts/build-explorer-client.mjs`](scripts/build-explorer-client.mjs) 把源码和第三方渲染库打成单个 bundle，再包装成 DSH 的 `window.__ModuleLoader__.load(...)` 工厂。
- 独立测试：在本目录运行 `node test/explorer.test.mjs` 或 `npm test`。测试自带 [`test/fake-astr.mjs`](test/fake-astr.mjs) 假服务器，覆盖 Host 服务、凭据/账号流程、路由、无锁断言和 Client bundle 契约。

## 本地打包与发布前检查

```powershell
# 在本目录执行
npm ci
npm test
npm run check
npm pack --dry-run        # 查看最终 tarball 文件清单
npm pack --pack-destination dist
npm publish --access public   # 由维护者在本机登录 npm 后执行
```

- `files` 白名单包含 Host 入口、全部 `lib/`（包括 `lib/astr/`）、`client.js`、Client 源码（含 `view-state.js`）和构建脚本、locale、图标、README、CHANGELOG、LICENSE、第三方许可证；不会打入 `node_modules`、测试或构建缓存。
- 当前 scoped 包名是 `@yixikkjkj/dsh-meideng-astr-explorer`，版本 `0.1.0`，已移除 `private`，并在 `publishConfig.access` 声明 `public`（scoped npm 包默认 restricted，必须显式公开）。`LICENSE` 为 MIT，`CHANGELOG.md` 记录首个版本；`package.json` 的 `repository`、`homepage`、`bugs` 指向本仓库的 GitHub 地址。发布时 npm 账号需有 `@yixikkjkj` scope 的权限。
- dshmarket 列表可选的市场卡片图标已备在 [`assets/icon-512.png`](assets/icon-512.png)，基于官方 Astr 图案裁切缩放，可由 GitHub raw 地址直接引用；说明见 [`assets/README.md`](assets/README.md)。
- 商店截图是可选项。因真实界面包含内部系统内容，本仓库目前刻意不提交截图，也不添加 `screenshots.json`。
