# Yula · 小猫信使
Hosted private beta: https://yula-pawpost-4297.tweedykingfisher128.chatgpt.site

The deployed Worker uses Sites authenticated identity and a D1 DB binding. Run node test-worker.mjs on Node 24 for local SQLite pairing, isolation and receipt tests. Run node check.mjs for browser simulation and the legacy Vercel adapter. Hosted build: node build.mjs with the private Site manifest. The Vercel api/ directory is the earlier adapter and does not run the mailbox or Grok. Static previews support local tools only.

Pair two authorized browsers from 信箱. A one-time pairing code expires in ten minutes. Only explicitly shared items leave the local library. An open inbox checks every 12 seconds and acknowledges receipt. Unpairing deletes the server letters. Device cookies last 30 days. The inbox displays the most recent 40 messages within seven days; this is not an automatic data deletion policy. Do not send sensitive material.

Configure X_CLIENT_ID and X_CLIENT_SECRET for a confidential OAuth app on the hosted Worker. Callback https://yula-pawpost-4297.tweedykingfisher128.chatgpt.site/api/auth/x/callback . The worker derives its origin from the request, uses a random device cookie and stores the short-lived access token in D1. Reauthorize after expiry. Set XAI_API_KEY and XAI_MODEL for optional Grok analysis. No secrets in Git. Before consenting, review API charges. Searches and optional summaries run only during an active tab session, at most three rounds. No automatic social engagement.

safari/ contains unbundled WebExtension source for x.com only. Requires an Apple extension build, signing and installation on iOS. No native X integration.
