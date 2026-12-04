// Syncs the tracker's Supabase tables with an Airtable base.
//   POST { "direction": "push" }  Supabase -> Airtable (creates the Airtable tables on first run)
//   POST { "direction": "pull" }  Airtable -> Supabase (records matched on the "SMC ID" field)
//
// Secrets (Supabase dashboard -> Edge Functions -> Secrets):
//   AIRTABLE_TOKEN    personal access token with data.records:read, data.records:write,
//                     schema.bases:read, schema.bases:write, scoped to the one base
//   AIRTABLE_BASE_ID  appXXXXXXXXXXXXXX
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided to edge functions automatically.

import { createClient } from "jsr:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const CAMP: Record<string, string> = { EC: "Explore & Create", PP: "Play & Progress", LUL: "Level Up & Lead" };
const CAMP_BACK = Object.fromEntries(Object.entries(CAMP).map(([k, v]) => [v, k]));

type Field = { col: string; name: string; type: string; choices?: string[]; to?: (v: unknown) => unknown; from?: (v: unknown) => unknown };
const sel = (choices: string[]) => ({ type: "singleSelect", choices });
const blankToNull = (v: unknown) => (v === "" || v == null ? null : v);
const nullToBlank = (v: unknown) => (v == null ? "" : v);
const check = ["Complete", "Missing"];

const TABLES: Record<string, { airtable: string; fields: Field[] }> = {
  students: {
    airtable: "Students",
    fields: [
      { col: "name", name: "Student", type: "singleLineText" },
      { col: "camp", name: "Camp", ...sel(Object.values(CAMP)), to: (v) => blankToNull(CAMP[v as string]), from: (v) => CAMP_BACK[v as string] ?? "" },
      { col: "status", name: "Status", ...sel(["Active", "Pending", "Withdrawn", "Volunteer"]) },
      { col: "paid", name: "Paid", ...sel(["Paid", "Partial 50+", "Partial <50", "Unpaid"]) },
      { col: "playing", name: "Playing Info", ...sel(check), to: blankToNull, from: nullToBlank },
      { col: "audition", name: "LUL Audition", ...sel(check), to: blankToNull, from: nullToBlank },
      { col: "forms", name: "Forms/Waivers", ...sel(check), to: blankToNull, from: nullToBlank },
      { col: "electives", name: "Electives", ...sel(check), to: blankToNull, from: nullToBlank },
      { col: "flag", name: "Follow-up", ...sel(["Reach out", "At risk"]), to: blankToNull, from: nullToBlank },
      { col: "notes", name: "Notes", type: "multilineText", from: nullToBlank },
    ],
  },
  tasks: {
    airtable: "Tasks",
    fields: [
      { col: "task", name: "Task", type: "singleLineText" },
      { col: "workstream", name: "Workstream", type: "singleLineText", from: nullToBlank },
      { col: "owner", name: "Owner", type: "singleLineText", from: nullToBlank },
      { col: "consult", name: "Consult", type: "singleLineText", from: nullToBlank },
      { col: "start", name: "Start", type: "date" },
      { col: "due", name: "Due", type: "date" },
      { col: "status", name: "Status", ...sel(["Not started", "In progress", "Blocked", "Done"]) },
      { col: "milestone", name: "Milestone", type: "checkbox", from: (v) => !!v },
      { col: "notes", name: "Notes", type: "multilineText", from: nullToBlank },
    ],
  },
  metrics: {
    airtable: "Metrics",
    fields: [
      { col: "name", name: "Metric", type: "singleLineText" },
      { col: "group", name: "Area", type: "singleLineText" },
      { col: "owner", name: "Owner", type: "singleLineText", from: nullToBlank },
      { col: "deadline", name: "Deadline", type: "date" },
      { col: "target", name: "Target", type: "number" },
      { col: "current", name: "Current", type: "number" },
      { col: "unit", name: "Unit", ...sel(["pct", "count"]) },
    ],
  },
};

const AT = "https://api.airtable.com/v0";
const token = Deno.env.get("AIRTABLE_TOKEN")!;
const base = Deno.env.get("AIRTABLE_BASE_ID")!;

async function at(path: string, init: RequestInit = {}) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(`${AT}${path}`, {
      ...init,
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...(init.headers ?? {}) },
    });
    if (res.status === 429) { await new Promise((r) => setTimeout(r, 1000 * (attempt + 1))); continue; }
    const body = await res.json();
    if (!res.ok) throw new Error(`Airtable ${res.status}: ${JSON.stringify(body.error ?? body)}`);
    return body;
  }
  throw new Error("Airtable rate limit: try again in a minute.");
}

function fieldSpec(f: Field) {
  const spec: Record<string, unknown> = { name: f.name, type: f.type };
  if (f.type === "singleSelect") spec.options = { choices: f.choices!.map((name) => ({ name })) };
  if (f.type === "date") spec.options = { dateFormat: { name: "iso" } };
  if (f.type === "number") spec.options = { precision: 0 };
  if (f.type === "checkbox") spec.options = { icon: "check", color: "greenBright" };
  return spec;
}

// Creates any missing table, and any missing field on an existing table.
async function ensureSchema() {
  const { tables } = await at(`/meta/bases/${base}/tables`);
  for (const def of Object.values(TABLES)) {
    const existing = tables.find((t: { name: string }) => t.name === def.airtable);
    const wanted = [{ name: "SMC ID", type: "singleLineText" }, ...def.fields.map(fieldSpec)];
    if (!existing) {
      await at(`/meta/bases/${base}/tables`, { method: "POST", body: JSON.stringify({ name: def.airtable, fields: wanted }) });
      continue;
    }
    const have = new Set(existing.fields.map((f: { name: string }) => f.name));
    for (const f of wanted) {
      if (!have.has(f.name as string)) {
        await at(`/meta/bases/${base}/tables/${existing.id}/fields`, { method: "POST", body: JSON.stringify(f) });
      }
    }
  }
}

async function listAll(table: string) {
  const out: { id: string; fields: Record<string, unknown> }[] = [];
  let offset = "";
  do {
    const page = await at(`/${base}/${encodeURIComponent(table)}?pageSize=100${offset ? `&offset=${offset}` : ""}`);
    out.push(...page.records);
    offset = page.offset ?? "";
  } while (offset);
  return out;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

  try {
    if (!token || !base) return json({ error: "Set AIRTABLE_TOKEN and AIRTABLE_BASE_ID in the function's secrets." }, 400);
    const { direction = "push" } = await req.json().catch(() => ({}));
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const counts: Record<string, number> = {};

    if (direction === "push") {
      await ensureSchema();
      for (const [name, def] of Object.entries(TABLES)) {
        const { data, error } = await sb.from(name).select("*");
        if (error) throw error;
        const records = data.map((row) => ({
          fields: Object.fromEntries([
            ["SMC ID", row.id],
            ...def.fields.map((f) => [f.name, f.to ? f.to(row[f.col]) : row[f.col] ?? null]),
          ]),
        }));
        // Upsert in batches of 10 (Airtable's limit), matching on "SMC ID".
        for (let i = 0; i < records.length; i += 10) {
          await at(`/${base}/${encodeURIComponent(def.airtable)}`, {
            method: "PATCH",
            body: JSON.stringify({ performUpsert: { fieldsToMergeOn: ["SMC ID"] }, typecast: true, records: records.slice(i, i + 10) }),
          });
        }
        counts[name] = records.length;
      }
      return json({ ok: true, direction, counts });
    }

    if (direction === "pull") {
      for (const [name, def] of Object.entries(TABLES)) {
        const rows = (await listAll(def.airtable))
          .filter((r) => r.fields["SMC ID"])
          .map((r) => {
            const row: Record<string, unknown> = { id: String(r.fields["SMC ID"]), updated_at: new Date().toISOString() };
            for (const f of def.fields) {
              const v = r.fields[f.name];
              row[f.col] = f.from ? f.from(v) : v ?? null;
            }
            return row;
          });
        if (rows.length) {
          const { error } = await sb.from(name).upsert(rows);
          if (error) throw error;
        }
        counts[name] = rows.length;
      }
      return json({ ok: true, direction, counts });
    }

    return json({ error: `Unknown direction "${direction}". Use "push" or "pull".` }, 400);
  } catch (e) {
    console.error(e);
    return json({ error: e instanceof Error ? e.message : String(e) }, 500);
  }
});
