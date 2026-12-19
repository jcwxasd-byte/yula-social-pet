# Yula Social Pet

Yula is a social electronic pet for X. The current MVP focuses on a usable review-first workflow.

## What works now

- Dynamic Yula cat and pet controls
- Topic hunting demo pipeline
- Visit and return workflow
- Local review queue
- Import a public X post URL
- Persistent browser storage
- Export Yula data as JSON
- No automatic likes, replies, follows or DMs

## Real X integration

The static MVP intentionally does not contain secrets or pretend to be connected to X. To enable live data, deploy a small backend and connect OAuth 2.0 Authorization Code with PKCE.

Recommended first scopes:

- users.read
- tweet.read
- follows.read
- offline.access

Required backend routes:

- GET /api/auth/x/start
- GET /api/auth/x/callback
- GET /api/x/me
- GET /api/x/posts
- GET /api/x/following
- GET /api/x/followers
- POST /api/tasks/hunt
- POST /api/tasks/visit
- GET /api/tasks/:id

Store tokens only in server-side encrypted storage. Never place client secrets or refresh tokens in index.html.

## Run

Open index.html in a browser or deploy the repository as a static site. Use the import box to add public X URLs to the local queue.
