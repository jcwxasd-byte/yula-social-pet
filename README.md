# Yula Social Pet

Yula is a review-first social electronic pet for X.

## MVP features

- Dynamic Yula cat
- Topic hunting pipeline
- Review-first visit flow
- Public X URL import
- Local review queue and JSON export
- 60-second competition demo
- X OAuth 2.0 PKCE backend skeleton
- Read endpoints for profile, posts, following and followers

## Repository guide

- [`index.html`](index.html): self-contained browser demo; open this file first.
- [`api/`](api/): Vercel routes for X sign-in, reads and review-first tasks.
- [`docs/product/`](docs/product/): vision, roadmap, content exchange and competitor analysis.
- [`docs/engineering/`](docs/engineering/): architecture and planned API contracts.
- [`docs/grok-build/`](docs/grok-build/): application, demo script and submission brief.
- [`docs/archive/`](docs/archive/): historical Python prototype notes, not current setup instructions.
- `package.json` and `vercel.json`: runtime and deployment settings.

## Deploy the real backend

This repository is structured for Vercel. Import the repository as a Vercel project and add these environment variables in the Vercel project settings:

```
X_CLIENT_ID=your_x_oauth_client_id
X_CLIENT_SECRET=your_x_oauth_client_secret
SESSION_SECRET=<random secret at least 32 characters>
APP_URL=https://your-project.vercel.app
```

Set the same callback URL in X Developer Console:

```
https://your-project.vercel.app/api/auth/x/callback
```

The frontend **Connect X** button starts OAuth 2.0 Authorization Code with PKCE. Tokens stay in an encrypted HttpOnly cookie. They are never placed in `index.html`.

## Live routes

- `GET /api/auth/x/start`
- `GET /api/auth/x/callback`
- `GET /api/x/me`
- `GET /api/x/posts`
- `GET /api/x/following`
- `GET /api/x/followers`

The first live release is read-only. Likes, replies, follows and DMs are intentionally excluded until separate review and authorization flows are implemented.

## Local demo

Open `index.html` directly or deploy the repository. The demo and local queue work without X credentials.


Run `node check.mjs` for a simulated DOM and mocked X smoke test. This does not verify a live deployment.
After OAuth use Check connection, then Start a hunt. A search requests up to ten posts and displays up to three or five public matches. Queue and approve one before Carry. Visit drafts are local to this browser, not delivered. The separate Demo visit uses sample content.
