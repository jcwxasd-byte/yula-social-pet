# Yula · 小猫信使

## Grok Build 手机预览

在仓库根目录运行 `node preview.mjs` 或 `npm start`，无需安装依赖或登录 Vercel。建议 Node 24。默认监听 127.0.0.1:3000，受保护的预览环境需要时可设置 HOST=0.0.0.0 和 PORT。不要将开发预览公开部署。

- 打开「连接」或检查 GET /api/x/status。ready 只表示配置齐全，connected 表示当前浏览器持有未过期的授权会话。无配置时授权入口返回 503。预览不读取真实帖子，不调用付费接口，不启用双端信箱。
- 可选登录测试使用 api/ 适配器。仅在受信任的私密 HTTPS 环境设置 X_CLIENT_ID、X_CLIENT_SECRET、SESSION_SECRET（至少32字符）、APP_URL（精确 HTTPS 源，不带末尾斜线）。须登记同一源的 /api/auth/x/callback。不要打印或提交凭据。此预览与线上 Worker 的会话独立。
- 若 Grok 自带 X 搜索工具，可独立按 GROK-BOT.md 运行并带回公开帖。工具可用不能证明网页获得 OAuth。离线测试为 node check.mjs、node test-brief.mjs、node test-worker.mjs，均不验证真实 X 访问。

Hosted private beta: https://yula-pawpost-4297.tweedykingfisher128.chatgpt.site

The deployed Worker uses Sites authenticated identity and a D1 DB binding. Run node test-worker.mjs on Node 24 for local SQLite pairing, isolation and receipt tests. Run node check.mjs for browser simulation and the legacy Vercel adapter. Hosted build: node build.mjs with the private Site manifest. The Vercel api/ directory is the earlier adapter and does not run the mailbox or Grok. Static previews support local tools only.

Pair two authorized browsers from 信箱. A one-time pairing code expires in ten minutes. Only explicitly shared items leave the local library. An open inbox checks every 12 seconds and acknowledges receipt. Unpairing deletes the server letters. Device cookies last 30 days. The inbox displays the most recent 40 messages within seven days; this is not an automatic data deletion policy. Do not send sensitive material.

Configure X_CLIENT_ID and X_CLIENT_SECRET for a confidential OAuth app on the hosted Worker. Callback https://yula-pawpost-4297.tweedykingfisher128.chatgpt.site/api/auth/x/callback . The worker derives its origin from the request, uses a random device cookie and stores the short-lived access token in D1. Reauthorize after expiry. Set XAI_API_KEY and XAI_MODEL for optional Grok analysis. No secrets in Git. Before consenting, review API charges. Searches and optional summaries run only during an active tab session, at most three rounds. No automatic social engagement.

safari/ contains unbundled WebExtension source for x.com only. Requires an Apple extension build, signing and installation on iOS. No native X integration.

## Yula for Grok Bot
Use [GROK-BOT.md](GROK-BOT.md) as reusable instructions inside Grok Bot. Start with one topic or public X link. Try “记住第 2 条” and later “再去看看”. The Bot needs its own X search access and conversation history. No app installation required for this path. This repository does not publish a template to your Grok account.

Optional companion: the 小猫 tab creates a reviewable task and imports the Bot's JSON reply. Data stays in browser storage until you copy or share it. Up to 24 reports, 5 tracked questions and one previous report per outbound task, plus up to 12 ignored links. Check originals before contacting anyone. No automatic replies. To remove imported content clear site storage as well as any chat copies.

Direct xAI X Search through the private Worker requires XAI_MODEL, XAI_API_KEY and explicit ENABLE_PAID_DISCOVERY=true. Keep off for the no-API version. This separate paid path only sends the entered topic and requires confirmation. The server matches post links against returned citations, which does not verify the claims. No production credentials are included. Run node test-brief.mjs and node test-worker.mjs for offline tests.
