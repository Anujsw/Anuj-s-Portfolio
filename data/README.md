# Data folder

The backend writes contact inquiries to `data/inquiries.json`.

- The file is created automatically on the first server start.
- Each record has `id`, `name`, `email`, `topic`, `message`, `source` and `receivedAt`.
- Writes are atomic: the server writes a temp file, then renames it.
- The store keeps the newest 500 records.
- A corrupt file is renamed to `inquiries.json.corrupt-<time>.bak` and the server starts empty.

The file is ignored by git. Portfolio content (projects, services, FAQ, résumé) is
not stored here: `src/data/portfolio.ts` is the single source of truth for the site
and for the API.
