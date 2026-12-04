# SMC Tracker: Austin Soundwaves Summer Music Camp

One place for the FY26 camp: the student roster, every task and deadline, the timeline, workstream metrics, and the project charter. It replaces the separate tracker, Gantt, task list and roster sheets.

- **Overview**: enrollment by camp, payment / forms / electives rates, students who need follow-up (one-click fixes), tasks due this week, and workstream progress.
- **Students**: all 214 registrations. Edit any field inline, filter by camp, status, payment, missing paperwork or follow-up flag, bulk-update selected students, import a CSV from the old sheet, and export.
- **Tasks**: list or drag-and-drop board. Overdue and due-soon dates are highlighted against the reporting date.
- **Timeline**: Gantt view grouped by workstream, with a marker for the reporting date.
- **Metrics**: targets vs. current. Enrollment, payments, forms, electives and playing info are calculated live from the roster; the rest are edited inline.
- **Hub**: strategy, SOP and folder owners, with links. It also shows a log of every change and who made it.

Every edit can be undone from the notice that appears, and it's recorded in the change log.

## Files

| Path | What it is |
|---|---|
| `docs/smc-tracker.js` | The whole app in one file (styles, logo, starter data). This is what Squarespace loads. |
| `docs/index.html` | Full-page version of the tracker, also used as a preview. |
| `squarespace-embed.html` | The snippet to paste into a Squarespace Code Block. |
| `src/` | Source: `app.js`, `app.css`, `seed.js` (tasks, metrics, charter) and the logo pieces. |
| `tools/build.mjs` | Rebuilds `docs/` from `src/`. Run `node tools/build.mjs` after editing anything in `src/`. |
| `tools/students.json` | Starter roster (anonymized IDs, as in the original sheet). |
| `supabase/migrations/…sql` | Database tables, real-time and access policies. |
| `supabase/functions/airtable-sync/` | Edge function that pushes to and pulls from Airtable. |

## 1. Put it on GitHub Pages

1. Create a repository and push this folder to it.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and the **`/docs`** folder, and save.
3. After a minute the tracker is live at `https://<username>.github.io/<repo>/`, and the embeddable file is at `https://<username>.github.io/<repo>/smc-tracker.js`.

Without Supabase, the tracker still works, but each person's edits are saved only in their own browser.

## 2. Connect Supabase (shared, live data)

1. In the Supabase dashboard, open **SQL Editor**, paste in `supabase/migrations/20260601000000_smc_tracker.sql`, and run it.
2. In **Project Settings → API**, copy the **Project URL** and the **publishable (anon) key**.
3. Put both into `squarespace-embed.html` (and into `docs/index.html` if you use the GitHub page directly).

The first time the tracker connects to the empty tables, it uploads the starter data. From then on, every change saves to Supabase and appears on everyone's screen in real time. The status chip in the top bar reads **Live** when connected.

To test without editing any files, open the tracker, go to **Settings → Shared database**, and paste the URL and key.

## 3. Add it to Squarespace

1. Create a page, for example `/smc-tracker`, and set **Page Settings → General → Page password** so only staff can open it.
2. Add a **Code Block**, turn **Display Source** off, and paste in your edited `squarespace-embed.html`.
3. For a full-width tracker, use a blank page layout and make the section full-bleed.

Running scripts in a Code Block requires a Squarespace plan that allows custom code (Core / Business or higher). The tracker renders inside its own Shadow DOM, so the site theme can't break its styles and it can't affect the rest of the site.

## 4. Connect Airtable

1. In Airtable, create an empty base and copy its ID (`app…`, from the base URL).
2. Create a personal access token at airtable.com/create/tokens, limited to that base, with the scopes `data.records:read`, `data.records:write`, `schema.bases:read` and `schema.bases:write`.
3. Deploy the function and set its secrets:

```bash
supabase functions deploy airtable-sync --project-ref YOUR-PROJECT-REF
```

```bash
supabase secrets set AIRTABLE_TOKEN=pat... AIRTABLE_BASE_ID=app... --project-ref YOUR-PROJECT-REF
```

4. In the tracker, open **Settings → Airtable** and press **Push to Airtable**. The first push creates the Students, Tasks and Metrics tables with matching fields. **Pull from Airtable** brings edits made in Airtable back into the tracker. Records are matched on the `SMC ID` field, so rows added in Airtable need an `SMC ID` to be pulled in.

Without the function, the CSV exports in Settings import directly into Airtable.

## Importing the existing roster sheet

On **Students**, choose **Import CSV** and select a CSV or TSV export of the roster sheet. Columns are matched by header (Student, Camp, Status, Paid, Playing Info, LUL Audition, Forms/Waivers, Electives, plus the unlabeled follow-up and notes columns). Students that already exist are updated, and new ones are added.

## Before real student data

The mockup has no login, so anyone with the page link and the publishable key can read and write the data. Before entering names or other details about minors:

- Keep the Squarespace page password on.
- Add Supabase Auth (email magic links work well for a small staff), then change the policies in the migration from `to anon, authenticated` to `to authenticated`.
- Keep real names in Supabase only. `docs/smc-tracker.js` is public on GitHub Pages, so the starter data bundled in it must stay anonymized.

## Settings

The gear icon opens Settings, where you can set:

- **Your name**: attached to each change in the log.
- **Reporting date**: the date used for overdue and metric status. It defaults to June 9, 2026, to match the FY26 data, and can be set to today.
- **Opening animation**: turn it on or off, or replay it.
- **Supabase connection** and **Airtable sync**.
- **Reset to starter data**: only shown when the tracker isn't connected to Supabase.
