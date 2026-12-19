# Yula X API integration contract

This document defines the backend contract for turning the MVP into a live application.

## Authentication

Use X OAuth 2.0 Authorization Code with PKCE.

Initial scopes:

`users.read tweet.read follows.read offline.access`

The callback must validate state and exchange the authorization code server-side. Store refresh tokens encrypted. The browser receives an httpOnly session cookie, never a token.

## Read routes

### GET /api/x/me

Returns:

`{ "id": "user-id", "username": "handle", "name": "Display name", "profile_image_url": "..." }`

### GET /api/x/posts

Returns normalized public posts:

`{ "data": [{ "id": "...", "author": "...", "text": "...", "url": "...", "created_at": "...", "metrics": {} }] }`

### GET /api/x/following and /api/x/followers

Returns normalized accounts:

`{ "data": [{ "id": "...", "username": "...", "name": "...", "profile_image_url": "..." }] }`

## Task routes

### POST /api/tasks/hunt

Input:

`{ "query": "AI companion", "limit": 3 }`

Output:

`{ "task_id": "...", "status": "queued" }`

### POST /api/tasks/visit

Input:

`{ "target_username": "handle", "post_id": "...", "message_draft": null }`

Output:

`{ "task_id": "...", "status": "awaiting_user_review" }`

### GET /api/tasks/:id

Returns task status, source items, audit events and required user action.

## Safety rules

- Read-only by default
- Every write action requires explicit confirmation
- No bulk engagement
- No hidden automation
- Record consent, request, result and failure
- Provide revoke and disconnect
