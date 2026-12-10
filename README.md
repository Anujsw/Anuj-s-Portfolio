# Anuj Wadnere — AI & Data Science Portfolio

Multi-page portfolio site for Anuj Sanjay Wadnere, with an Express backend that
serves the portfolio content as JSON and stores contact inquiries on disk.

## Stack

- React 19 + TypeScript + Vite 8 + Tailwind 4
- Express 4 backend in `server.ts` (runs through `tsx`)
- Content lives in `src/data/portfolio.ts` — one source of truth for the UI and the API
- Contact inquiries persist to `data/inquiries.json`

## Run locally

1. `npm install`
2. `npm run dev` — starts Vite in middleware mode on http://127.0.0.1:3000
3. Open http://127.0.0.1:3000

Production: `npm run build`, then `NODE_ENV=production npm start`.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Dev server (Express + Vite middleware) |
| `npm run build` | Build the client into `dist/` |
| `npm start` | Start the server (`tsx server.ts`) |
| `npm run lint` | TypeScript check |
| `npm test` | Tests for the portfolio data and the inquiry store |

## Environment

Every variable is optional; the defaults work locally.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3000` | Server port |
| `HOST` | `127.0.0.1` | Bind address |
| `DATA_DIR` | `data` | Folder for `inquiries.json` |
| `ADMIN_TOKEN` | empty | Unlocks the inquiry listing and delete endpoints |
| `CONTACT_RATE_LIMIT` | `5` | Contact messages per IP per 10 minutes |

## API

All responses are JSON.

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/health` | Uptime, environment, inquiry count |
| GET | `/api/portfolio` | Profile, stack, counts, site routes |
| GET | `/api/projects?category=` | Filter: `All`, `AI & Vision`, `Data & SQL`, `IoT & Hardware` |
| GET | `/api/projects/:slug` | One project plus its related services |
| GET | `/api/services` | All capability services |
| GET | `/api/services/:serviceId` | One service |
| GET | `/api/process` | Experience cards |
| GET | `/api/resume` | Résumé entries, tools, CV links |
| GET | `/api/faq` | FAQ items |
| GET | `/api/stats` | Inquiry stats and content counts |
| POST | `/api/contact` | Body: `{ name, email, topic, message }` |
| GET | `/api/inquiries?limit=` | Admin only: send `x-admin-token` |
| DELETE | `/api/inquiries/:id` | Admin only: send `x-admin-token` |

Example:

```bash
curl -X POST http://127.0.0.1:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Recruiter","email":"you@company.com","topic":"AI / ML Role","message":"Hello"}'

ADMIN_TOKEN=change-me npm run dev
curl "http://127.0.0.1:3000/api/inquiries?token=change-me"
```

## Data

See `data/README.md`. Writes are atomic, the newest 500 inquiries are kept, and a
corrupt file is moved aside instead of breaking startup.
