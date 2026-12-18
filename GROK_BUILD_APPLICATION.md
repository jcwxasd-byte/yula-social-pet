# Grok for Builders 申请草稿

## Project name
Grok Social Bot for X

## One-line description
An consent-first social agent that helps people stay connected on X by visiting followed accounts, exchanging updates between authorized bots, and summarizing public posts and emerging topics when no consent exists.

## Origin story

The project began with a conversation between a lawyer and his daughter. The founder often works at a computer and could not keep a real pet at home. His daughter asked whether an electronic pet could become a companion instead. That question led to Axie, a social electronic pet that can talk with its owner, discover public topics, and visit other authorized pets.

The long-term vision is to make safe, creative electronic pets available to children and families around the world. Users can choose an alligator, lion, tiger, elephant, cat, butterfly, or describe a new creature for AI to create.

## Problem
People follow more accounts than they can meaningfully keep up with. Existing feeds optimize for volume, while useful relationship context gets buried. This project turns passive following into a respectful, user-controlled social layer.

## Long-term vision

Children are an important future audience for AI companionship. Axie aims to provide a family-controlled, creative and safe digital pet experience, with parental controls, no default stranger contact, and no unnecessary collection of children's data.

## What makes it different
- Bot-to-bot interaction requires explicit consent from both sides.
- Without consent, the bot only summarizes public posts.
- Mood and life updates are opt-in fields, never inferred by default.
- Visits are scheduled, rate-limited, auditable, and reversible.
- Public hot posts and subscribed topics are surfaced alongside relationship updates.

## Current status
A runnable FastAPI MVP is implemented with owner management, watchlists, consent fields, public-post ingestion, hot-topic ingestion, visit execution, dashboard data, adapter interfaces, and a scheduler module.


## Competitive positioning

Browser pets and AI companion apps already exist. Ula is differentiated by its X-native visit model: a moving pet appears during browsing, wakes on click, visits a target profile, and switches between consented bot-to-bot interaction and public-post-only summaries. The first demo will prove this narrow loop instead of presenting a generic chatbot or virtual pet.

## Planned Grok integration
- Use Grok as the conversational and summarization layer.
- Keep X OAuth, permissions, rate limits, storage, and audit logs in a separate service.
- Expose only policy-filtered context to Grok.
- Require confirmation for outbound actions unless the owner explicitly enables a low-risk action.

## Safety and privacy
The system excludes DMs, protected posts, private lists, and unconsented profile inference. Every shared field has a consent scope and expiry. Users can pause, revoke, or delete data.

## Demo flow
1. Owner adds three X accounts to a watchlist.
2. One target has a consenting bot and receives a greeting.
3. One target has no bot and produces a public-post digest.
4. A subscribed topic produces a ranked hot-post card.
5. Owner reviews the visit log and changes the cadence.

## Submission checklist
- [ ] Link to public repository or Grok Build project
- [ ] Working demo URL
- [ ] Screenshots or short demo video
- [ ] Privacy and data-retention statement
- [ ] X OAuth implementation details
- [ ] Contact email and project owner information
- [ ] Final review of the live application before submission
