# Kanopy Projects

A project search system for the Kanopy team — browse, search, and filter government (`gov`) and software (`soft`) projects. Access is restricted to whitelist members defined in an environment variable.

## Tech stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- Signed HttpOnly cookie sessions (HMAC-SHA256, Web Crypto — works in Edge middleware)
- Server Actions for login/logout

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you'll be redirected to `/login`.

## Test credentials

| Username  | Password     |
| --------- | ------------ |
| `michael` | `Kanopy@123` |
| `hussain` | `Kanopy@456` |

Any other credentials get the error **"Invalid credentials"**.

Whitelist members are defined as JSON in `.env.local` → `WHITELIST_USERS`. Add/remove users there (restart the dev server after changes).

## Features

- **Auth**: middleware-protected routes; only whitelist members can log in; signed, tamper-proof session cookie; logout.
- **Listing** (`/`): 33 projects from `src/data/projects.json`, paginated at 10 per page.
- **Search**: by name and description, **debounced (400 ms)**, synced to the URL (shareable links).
- **Filters**: by type (Government / Software) and status (Active / In Progress / Completed / On Hold); filters reset pagination.
- **Detail page** (`/projects/[id]`): full project info with a back button; 404 state for unknown IDs.
- **Responsive**: login, listing, and detail layouts adapt to mobile.

## Structure (DRY)

- `src/lib/types.ts` — shared types + single source of type/status options
- `src/lib/projects.ts` — one `getProjects()` used for search + filter + pagination
- `src/lib/labels.ts` — label/badge styling maps reused everywhere
- `src/lib/session.ts` / `auth.ts` — token signing shared by middleware and server
- `src/hooks/use-debounce.ts` — reusable debounce hook
- `src/components/` — reusable `ProjectCard`, badges, filters, pagination, header
