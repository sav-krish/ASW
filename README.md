# ASW Summer Music Camp Tracker

Internal operations tracker for the Austin Soundwaves Summer Music Camp (FY26). It brings the camp's roster, task plan, timeline and workstream metrics into a single web app that is embedded in the organization's Squarespace site.

**Live:** https://sav-krish.github.io/ASW/

## Features

- Student roster with inline editing, filtering, bulk updates, and CSV import/export
- Task list and Kanban board with owners, consults, due dates and overdue tracking
- Timeline (Gantt) view grouped by workstream
- Metrics dashboard; enrollment, payment, forms, electives and audition figures are derived from the roster
- Project charter with SOP owners and document links
- Change history with per-edit undo
- Optional real-time sync through Supabase and two-way sync with Airtable

## Stack

| Layer | Technology |
|---|---|
| Front end | Vanilla JavaScript and CSS, rendered in a Shadow DOM |
| Hosting | GitHub Pages (`/docs`) |
| Website | Squarespace (Code Block embed) |
| Database | Supabase (Postgres, Realtime) |
| Integrations | Supabase Edge Function for Airtable sync |

There are no runtime dependencies to install. The Supabase client is loaded from a CDN only when a connection is configured.

## Repository layout

```
docs/                     Built output served by GitHub Pages
  index.html              Standalone page
  smc-tracker.js          Bundled app (styles, assets, seed data)
src/                      Source
  app.js                  Application logic and views
  app.css                 Styles
  seed.js                 Seed tasks, metrics and charter
  *.webp, logo-full.png   Brand assets
tools/
  build.mjs               Build script
  students.json           Seed roster (anonymized)
supabase/
  migrations/             Database schema and access policies
  functions/airtable-sync Edge Function for Airtable
squarespace-embed.html    Embed snippet for Squarespace
```

## Development

Requires Node.js 18 or later.

```bash
node tools/build.mjs
```

The build bundles `src/` and the seed data into `docs/smc-tracker.js`. Open `docs/index.html` in a browser to run it locally. Commit the rebuilt `docs/` folder along with any source changes.

Without a database connection, the app stores data in the browser's local storage. This is convenient for development, but edits are not shared between users.

## Deployment

### GitHub Pages

Pages is configured to publish from the `main` branch, `/docs` folder. Every push to `main` redeploys the site.

### Supabase

1. Run `supabase/migrations/20260601000000_smc_tracker.sql` in the project's SQL editor.
2. Copy the project URL and publishable key from **Project Settings → API**.
3. Add them to the `mount` call in `squarespace-embed.html`, and in `docs/index.html` if you use the standalone page.

When it first connects to an empty database, the app seeds it with the FY26 data. After that, changes from every user appear in real time.

### Squarespace

Add a Code Block to a password-protected page and paste in the contents of `squarespace-embed.html`, with the Supabase values filled in. Running scripts in a Code Block requires a Squarespace plan that permits custom code.

```html
<div id="smc-tracker"></div>
<script src="https://sav-krish.github.io/ASW/smc-tracker.js"></script>
<script>
  SMCTracker.mount("#smc-tracker", {
    supabaseUrl: "https://<project>.supabase.co",
    supabaseKey: "<publishable-key>"
  });
</script>
```

### Airtable sync

```bash
supabase functions deploy airtable-sync --project-ref <project-ref>
```

```bash
supabase secrets set AIRTABLE_TOKEN=<token> AIRTABLE_BASE_ID=<base-id> --project-ref <project-ref>
```

The Airtable token needs `data.records:read`, `data.records:write`, `schema.bases:read` and `schema.bases:write`, scoped to the target base. Sync is triggered from **Settings → Airtable** in the app. The first push creates the `Students`, `Tasks` and `Metrics` tables. Records on both sides are matched on the `SMC ID` field.

## Data and access

The current release does not have user authentication. Access is controlled by the Squarespace page password, and the database policies allow the publishable key to read and write. Before the tracker stores identifiable student information:

- Enable Supabase Auth and change the policies in the migration from `anon, authenticated` to `authenticated`.
- Keep personal data in Supabase only. Files in `docs/` are publicly accessible, so the seed data must stay anonymized.

## Configuration

These settings are available in the app under the gear icon. They are stored per browser:

- Display name used in the change history
- Reporting date used for overdue and metric status (defaults to June 9, 2026)
- Opening animation on or off
- Supabase connection and Airtable sync
