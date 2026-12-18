# 0001 — Public pages: on-demand revalidation with an hourly safety net

- **Date:** 2026-12-16
- **Status:** Accepted

## Context

The home page, the stories list and the albums list read the site owner's published stories and albums
through `getPublicStories` and `getPublicAlbums`. These routes have no dynamic inputs, so Next.js prerenders
them at build time. Without a revalidation setting, they never changed after a deploy: a story published in
the dashboard stayed invisible until the next deploy.

The fetchers also caught API failures and returned an empty list. A build that ran while the API was down
produced an empty site that stayed empty until someone redeployed.

## Decision

- The public fetches are tagged (`CACHE_TAGS`) and cached with a time-based revalidation of
  `PUBLIC_PAGES_REVALIDATE_SECONDS` (`src/constants/cache.ts`). The fetch-level setting becomes the ISR
  interval of every page that uses them, so pages carry no `revalidate` export of their own.
- The story and album update/delete Server Actions call `revalidateTag` for their tag after a successful
  mutation, so public pages reflect a change on the next request. Create actions don't, because new
  stories and albums start unpublished.
- Every successful update or delete invalidates, not only publish-state changes: editing a published item
  changes its public card, and a spare background rebuild is cheap.
- The public fetchers no longer swallow API errors. A failed background revalidation then keeps serving the
  last good page, and a build with the API down never ships an empty site: it reuses cached fetch data or
  fails.
- The missing-`CS_API` guard stays, because CI builds without secrets by design.
- The admin create-album page renders per request (`connection()`): only the owner opens it, and the album
  edit page already fetches the same lookups on every request.

## Alternatives considered

- **Render public pages on every request.** Always fresh with no cache to reason about, but every visit
  costs an API round-trip and a server render, and an API outage takes the public site down with it.
- **Timer only.** Simpler, but a newly published story would take up to a full interval to appear.
- **Keep the empty-list fallback.** Builds never fail on an API outage, but any outage during a background
  rebuild replaces a good page with an empty one for a whole interval.

## Consequences

- A production build with the API unreachable reuses the fetch results Next.js keeps in `.next/cache` when it
  has them, logging the failed refreshes, and ships pages built from that cached data. Without cached data the
  build fails and Vercel keeps the previous deployment live. Vercel restores `.next/cache` between builds, so
  an outage during a deploy usually ships the data from the previous build rather than failing.
- Changes made outside this frontend (directly in the database or by another client) appear within one
  revalidation interval at most.
- A new Server Action that changes published stories or albums must call `revalidateTag` with the matching
  tag, or the public pages lag behind until the timer fires.
