# Astha Shakti — Backend Setup

## What was added

The existing Next.js frontend now sends form submissions to Next.js API routes. The backend stores records in a JSON database file at `data/astha-database.json`, created automatically the first time an API route is used.

- Volunteer applications: `GET/POST/PATCH /api/volunteers`
- Contact messages: `GET/POST/PATCH /api/contact`
- Demo donation records: `GET/POST /api/donations`
- Impact metrics: `GET/PUT /api/metrics`
- Events: `GET/POST/DELETE /api/events`
- Gallery photos: `GET/POST/DELETE /api/gallery`
- Event registrations: `GET/POST /api/registrations`

The volunteer, contact, donation and event-registration forms submit to the backend. The admin dashboard loads its records from the backend and updates volunteer statuses, contact read status, metrics, events and gallery photos through API routes. The public events, gallery and impact sections also load managed content from the API.

## Run locally

1. Install Node.js (Node 20 or newer is recommended).
2. Open this project folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

The database is initialized automatically. To reset the local demo database, stop the server and delete `data/astha-database.json`; it will be recreated with the project's initial events, gallery items and impact metrics.

## Admin demo access

Open `/admin` and use the existing demo passcode: `astha2026`.

## Important deployment notes

- The donation flow is still a **demo simulation**. It does not collect money or connect to a payment gateway.
- The existing admin passcode is demo-only and is not production-grade authentication. Before public launch, replace it with secure server-side authentication and role-based access.
- This JSON-file database is intended for a local/self-hosted college demonstration. It is not suitable for serverless hosting with ephemeral filesystems or concurrent production traffic. For public deployment, migrate the same API operations to a managed database (for example PostgreSQL/Supabase) and store uploaded images in object storage.
- Uploaded gallery/event images are stored as optimized base64 image data in the JSON database. Keep uploads reasonably sized.
- Do not commit `data/astha-database.json`; it may contain personal information submitted through forms. It is excluded by `.gitignore`.
