/* Austin Soundwaves · SMC Tracker
   Mounts into a Shadow DOM so Squarespace styles can't leak in (and ours can't leak out). */
(function () {
  "use strict";

  /* ============================== constants ============================== */
  const CAMPS = {
    EC: { name: "Explore & Create", short: "E&C" },
    PP: { name: "Play & Progress", short: "P&P" },
    LUL: { name: "Level Up & Lead", short: "LUL" }
  };
  const S_FIELDS = [
    { k: "camp", label: "Camp", opts: ["EC", "PP", "LUL", ""] },
    { k: "status", label: "Status", opts: ["Active", "Pending", "Withdrawn", "Volunteer"] },
    { k: "paid", label: "Payment", opts: ["Paid", "Partial 50+", "Partial <50", "Unpaid"] },
    { k: "playing", label: "Playing info", opts: ["Complete", "Missing", ""] },
    { k: "audition", label: "LUL audition", opts: ["Complete", "Missing", ""] },
    { k: "forms", label: "Forms / waivers", opts: ["Complete", "Missing", ""] },
    { k: "electives", label: "Electives", opts: ["Complete", "Missing", ""] },
    { k: "flag", label: "Follow-up", opts: ["", "Reach out", "At risk"] }
  ];
  const SF = Object.fromEntries(S_FIELDS.map(f => [f.k, f]));
  const TASK_STATUS = ["Not started", "In progress", "Blocked", "Done"];
  const TONE = {
    Active: "green", Pending: "amber", Withdrawn: "grey", Volunteer: "blue",
    Paid: "green", "Partial 50+": "amber", "Partial <50": "amber", Unpaid: "red",
    Complete: "green", Missing: "red", "Reach out": "amber", "At risk": "red",
    Done: "green", "In progress": "orange", "Not started": "grey", Blocked: "red",
    Met: "green", "On track": "blue", "At risk!": "amber", Behind: "red", Upcoming: "grey"
  };
  const AV_COLORS = ["#E06F00", "#B75A1B", "#8C5A3C", "#3A6EA5", "#2F8F5B", "#7A5AA6", "#C2412D", "#5F6B73", "#A07A1F"];
  const LS_DATA = "smc26:data:v1", LS_SET = "smc26:settings:v1";

  const ICON = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V8m0 0-5 5m5-5 5 5M5 4h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>',
    screen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
  };

  /* ============================== utilities ============================== */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const D = s => { if (!s) return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fmt = s => { const d = D(s); return d ? `${MON[d.getMonth()]} ${d.getDate()}` : "—"; };
  const fmtLong = s => D(s).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const days = (a, b) => Math.round((D(b) - D(a)) / 864e5);
  const pct = (n, d) => d ? Math.round((n / d) * 100) : 0;
  const initials = n => (n || "?").split(/[\s/]+/).filter(Boolean).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const avColor = n => AV_COLORS[[...(n || "")].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % AV_COLORS.length];
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
  const clone = o => JSON.parse(JSON.stringify(o));
  const ago = t => {
    const s = (Date.now() - new Date(t)) / 1000;
    if (s < 60) return "just now"; if (s < 3600) return Math.floor(s / 60) + "m ago";
    if (s < 86400) return Math.floor(s / 3600) + "h ago"; return new Date(t).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };
  const pill = (v, extra = "") => v ? `<span class="pill p-${TONE[v] || "grey"} ${extra}">${esc(v)}</span>` : `<span class="muted small">—</span>`;
  const av = n => n ? `<span class="av" style="background:${avColor(n)}" title="${esc(n)}">${esc(initials(n))}</span>` : "";
  const campLabel = c => c ? CAMPS[c].short : "Unassigned";

  /* ============================== settings ============================== */
  const Settings = {
    v: { name: "", asOf: "2026-06-09", intro: true, sbUrl: "", sbKey: "" },
    load(opts) {
      try { Object.assign(this.v, JSON.parse(localStorage.getItem(LS_SET) || "{}")); } catch (e) {}
      if (opts.supabaseUrl) { this.v.sbUrl = opts.supabaseUrl; this.v.sbKey = opts.supabaseKey || ""; this.locked = true; }
    },
    save() { localStorage.setItem(LS_SET, JSON.stringify(this.v)); }
  };

  /* ============================== data store ============================== */
  const TABLES = ["students", "tasks", "metrics", "charter"];
  const Store = {
    data: { students: [], tasks: [], metrics: [], charter: [], activity: [] },
    mode: "local", state: "ok", sb: null, listeners: [],
    seed() {
      return {
        students: clone(window.SMC_SEED.students),
        tasks: clone(SEED_TASKS).map(t => t.status === "Milestone" ? Object.assign(t, { milestone: true, status: "Done" }) : Object.assign(t, { milestone: false })),
        metrics: clone(SEED_METRICS).map(m => Object.assign({ lower_is_better: false, auto: null }, m)),
        charter: clone(SEED_CHARTER),
        activity: []
      };
    },
    async init() {
      if (Settings.v.sbUrl && Settings.v.sbKey) {
        try { await this.connect(); return; } catch (e) { console.error(e); this.state = "err"; toast("Couldn't reach Supabase. Working from this browser's copy."); }
      }
      this.mode = "local";
      try { const raw = localStorage.getItem(LS_DATA); this.data = raw ? JSON.parse(raw) : this.seed(); } catch (e) { this.data = this.seed(); }
    },
    async connect() {
      const mod = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
      this.sb = mod.createClient(Settings.v.sbUrl, Settings.v.sbKey);
      const got = {};
      for (const t of TABLES) {
        const { data, error } = await this.sb.from(t).select("*");
        if (error) throw error; got[t] = data;
      }
      const { data: act } = await this.sb.from("activity").select("*").order("at", { ascending: false }).limit(200);
      got.activity = act || [];
      if (!got.students.length && !got.tasks.length) {
        const s = this.seed();
        for (const t of TABLES) { const { error } = await this.sb.from(t).upsert(s[t]); if (error) throw error; }
        Object.assign(got, s, { activity: [] });
        toast("Starter data uploaded to Supabase.");
      }
      this.data = got; this.mode = "supabase"; this.state = "ok";
      this.sb.channel("smc-live")
        .on("postgres_changes", { event: "*", schema: "public" }, p => this.remote(p))
        .subscribe();
    },
    remote(p) {
      const t = p.table; if (!this.data[t]) return;
      const arr = this.data[t];
      if (p.eventType === "DELETE") { const i = arr.findIndex(r => r.id === p.old.id); if (i > -1) arr.splice(i, 1); }
      else {
        const i = arr.findIndex(r => r.id === p.new.id);
        if (t === "activity") { if (i === -1) arr.unshift(p.new); }
        else if (i > -1) { if (JSON.stringify(arr[i]) === JSON.stringify(p.new)) return; arr[i] = p.new; } else arr.push(p.new);
      }
      UI.flashId = p.new && p.new.id; render();
    },
    persist(table, rec, del) {
      if (this.mode === "local") { localStorage.setItem(LS_DATA, JSON.stringify(this.data)); return; }
      const q = del ? this.sb.from(table).delete().eq("id", rec.id) : this.sb.from(table).upsert(rec);
      q.then(({ error }) => { if (error) { this.state = "err"; renderTop(); toast("Save failed: " + error.message); } else if (this.state !== "ok") { this.state = "ok"; renderTop(); } });
    },
    get(table, id) { return this.data[table].find(r => r.id === id); },
    log(entry) {
      const a = Object.assign({ id: uid(), at: new Date().toISOString(), who: Settings.v.name || "Staff" }, entry);
      this.data.activity.unshift(a); if (this.data.activity.length > 300) this.data.activity.length = 300;
      this.persist("activity", a);
    },
    /* Update one record. Returns an undo function. */
    update(table, id, patch, label) {
      const rec = this.get(table, id); if (!rec) return () => {};
      const before = {}; for (const k in patch) before[k] = rec[k];
      Object.assign(rec, patch, { updated_at: new Date().toISOString() });
      this.persist(table, rec);
      for (const k in patch) if (k !== "updated_at" && before[k] !== patch[k])
        this.log({ entity: table, ref: id, label: label || id, field: k, from_value: before[k] == null ? "" : String(before[k]), to_value: String(patch[k]) });
      return () => { Object.assign(rec, before); this.persist(table, rec); render(); };
    },
    add(table, rec, label) {
      rec.id = rec.id || uid(); rec.updated_at = new Date().toISOString();
      this.data[table].push(rec); this.persist(table, rec);
      this.log({ entity: table, ref: rec.id, label: label || rec.id, field: "created", from_value: "", to_value: "" });
      return rec;
    },
    remove(table, id, label) {
      const arr = this.data[table], i = arr.findIndex(r => r.id === id); if (i < 0) return () => {};
      const [rec] = arr.splice(i, 1); this.persist(table, rec, true);
      this.log({ entity: table, ref: id, label: label || id, field: "deleted", from_value: "", to_value: "" });
      return () => { arr.splice(i, 0, rec); this.persist(table, rec); render(); };
    }
  };

  /* ============================== calculations ============================== */
  const enrolled = s => s.status === "Active" || s.status === "Pending";
  function rosterStats() {
    const S = Store.data.students, E = S.filter(enrolled);
    const by = c => E.filter(s => s.camp === c);
    const cnt = (arr, f, v) => arr.filter(s => s[f] === v).length;
    const camps = {};
    for (const c of Object.keys(CAMPS)) {
      const a = by(c);
      camps[c] = {
        enrolled: a.length, active: cnt(a, "status", "Active"), pending: cnt(a, "status", "Pending"),
        unpaid: a.filter(s => s.paid !== "Paid").length, forms: cnt(a, "forms", "Missing"), electives: cnt(a, "electives", "Missing"),
        flagged: a.filter(s => s.flag).length
      };
    }
    const music = E.filter(s => s.camp === "PP" || s.camp === "LUL");
    return {
      E, camps, total: E.length, active: cnt(E, "status", "Active"),
      paidFull: pct(cnt(E, "paid", "Paid"), E.length),
      paidPartial: pct(E.filter(s => s.paid.startsWith("Partial")).length, E.length),
      paidNone: pct(cnt(E, "paid", "Unpaid"), E.length),
      forms: pct(cnt(E, "forms", "Complete"), E.length),
      electives: pct(cnt(E, "electives", "Complete"), E.length),
      playing: pct(cnt(music, "playing", "Complete"), music.length),
      followUp: E.filter(s => s.flag).length
    };
  }
  function metricCurrent(m, st) {
    if (!m.auto) return { v: m.current, note: "" };
    const map = {
      reg_EC: [st.camps.EC.enrolled, `Active ${st.camps.EC.active}`], reg_PP: [st.camps.PP.enrolled, `Active ${st.camps.PP.active}`],
      reg_LUL: [st.camps.LUL.enrolled, `Active ${st.camps.LUL.active}`], reg_ALL: [st.total, `Active ${st.active}`],
      playing: [st.playing, "P&P + LUL"], electives: [st.electives, ""], forms: [st.forms, ""],
      paid_full: [st.paidFull, ""], paid_partial: [st.paidPartial, ""], paid_none: [st.paidNone, ""]
    };
    const r = map[m.auto] || [m.current, ""]; return { v: r[0], note: r[1] };
  }
  function metricStatus(m, cur) {
    const asOf = Settings.v.asOf, t = Number(m.target) || 0, c = Number(cur) || 0;
    const met = m.lower_is_better ? c <= t : c >= t;
    if (met) return "Met";
    const left = days(asOf, m.deadline);
    if (left < 0) return "Behind";
    const ratio = m.lower_is_better ? (t / Math.max(c, 1)) : (t ? c / t : 0);
    if (left <= 7 && ratio < 0.8) return "At risk!";
    if (left > 21 && c === 0) return "Upcoming";
    return ratio >= 0.6 ? "On track" : "At risk!";
  }
  const isOverdue = t => t.status !== "Done" && t.due && t.due < Settings.v.asOf;
  const dueSoon = t => t.status !== "Done" && t.due >= Settings.v.asOf && days(Settings.v.asOf, t.due) <= 5;

  /* ============================== UI state ============================== */
  const UI = {
    view: "overview",
    sf: { q: "", camp: "", status: "enrolled", paid: "", missing: "", flag: "", sort: "id", dir: 1 },
    sel: new Set(),
    tf: { q: "", owner: "", ws: "", status: "open", mode: "list", sort: "due", dir: 1 },
    issue: "payments",
    drawer: null, flashId: null
  };
  let root, host, opts;

  /* ============================== shell ============================== */
  function shell() {
    return `
    <div class="smc">
      <header class="top"><div class="top-in"></div></header>
      <main class="main"></main>
      <div class="bulk"></div>
      <div class="scrim" data-act="close"></div>
      <aside class="drawer" role="dialog" aria-modal="true"></aside>
      <div class="modal" role="dialog" aria-modal="true"></div>
      <div class="toasts"></div>
    </div>`;
  }
  const NAV = [["overview", "Overview"], ["students", "Students"], ["tasks", "Tasks"], ["timeline", "Timeline"], ["metrics", "Metrics"], ["hub", "Hub"]];
  function renderTop() {
    const live = Store.mode === "supabase";
    const chip = Store.state === "err" ? `<button class="chip-sync err" data-act="settings"><i></i>Sync error</button>`
      : live ? `<button class="chip-sync live" data-act="settings"><i></i>Live</button>`
        : `<button class="chip-sync" data-act="settings" title="Saved in this browser. Connect Supabase in Settings to share with the team."><i></i>This browser</button>`;
    root.querySelector(".top-in").innerHTML = `
      <a class="brand" href="#" data-act="nav" data-v="overview" aria-label="Overview">
        <img class="mark" src="${ASSETS.mark}" alt="">
        <span class="bt"><img src="${ASSETS.word}" alt="austin soundwaves"><span>Summer Music Camp ’26</span></span>
      </a>
      <nav class="nav">${NAV.map(([k, l]) => `<button class="${UI.view === k ? "on" : ""}" data-act="nav" data-v="${k}">${l}</button>`).join("")}</nav>
      <div class="top-r">
        <label class="asof">As of <input type="date" data-act="asof" value="${Settings.v.asOf}"></label>
        ${chip}
        <button class="icon-btn" data-act="settings" aria-label="Settings">${ICON.gear}</button>
      </div>`;
  }

  function render() {
    renderTop();
    const main = root.querySelector(".main");
    const y = host.ownerDocument.defaultView.scrollY;
    const tblScroll = root.querySelector(".tbl-wrap, .gantt"); const ts = tblScroll ? [tblScroll.scrollTop, tblScroll.scrollLeft] : null;
    main.innerHTML = `<section class="view${UI.noAnim ? "" : ""}">${VIEWS[UI.view]()}</section>`;
    main.classList.toggle("still", !!UI.noAnim);
    if (UI.noAnim) { main.querySelectorAll("[data-w]").forEach(el => el.style.width = el.dataset.w + "%"); main.querySelectorAll("[data-off]").forEach(el => el.style.strokeDashoffset = el.dataset.off); setTimeout(() => main.classList.remove("still"), 50); }
    const ns = root.querySelector(".tbl-wrap, .gantt"); if (ns && ts && UI.noAnim) { ns.scrollTop = ts[0]; ns.scrollLeft = ts[1]; }
    if (UI.noAnim) host.ownerDocument.defaultView.scrollTo(0, y);
    UI.noAnim = false;
    requestAnimationFrame(() => {
      root.querySelectorAll("[data-w]").forEach(el => el.style.width = el.dataset.w + "%");
      root.querySelectorAll("[data-off]").forEach(el => el.style.strokeDashoffset = el.dataset.off);
      if (UI.flashId) { root.querySelectorAll(`[data-row="${CSS.escape(UI.flashId)}"]`).forEach(el => el.classList.add("flash")); UI.flashId = null; }
    });
    renderBulk();
    if (UI.view === "overview") heroSparkles();
    if (UI.drawer) renderDrawer();
  }
  const rerender = () => { UI.noAnim = true; render(); };

  /* ============================== views ============================== */
  const VIEWS = {};

  VIEWS.overview = () => {
    const st = rosterStats(), T = Store.data.tasks;
    const open = T.filter(t => t.status !== "Done"), over = T.filter(isOverdue);
    const ring = (p) => { const C = 2 * Math.PI * 24; return `<svg class="ring" viewBox="0 0 58 58"><circle class="bg" cx="29" cy="29" r="24"/><circle class="fg" cx="29" cy="29" r="24" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-off="${C * (1 - p / 100)}"/></svg>`; };
    const target = m => (Store.data.metrics.find(x => x.auto === m) || {}).target;
    const kpi = (lab, val, unit, note, p) => `<div class="card kpi"><div class="lab">${lab}</div><div class="val">${val}<small>${unit}</small></div><div class="note">${note}</div>${p != null ? ring(p) : ""}</div>`;

    const campCard = c => {
      const k = st.camps[c], tgt = (Store.data.metrics.find(m => m.auto === "reg_" + c) || {}).target || 70, p = Math.min(100, pct(k.enrolled, tgt));
      return `<div class="card camp" data-act="campgo" data-v="${c}">
        <div class="camp-top"><span class="camp-name">${CAMPS[c].name}</span><span class="camp-code">${CAMPS[c].short}</span></div>
        <div class="camp-big">${k.enrolled}<small> / ${tgt} enrolled</small></div>
        <div class="bar ${p >= 100 ? "green" : ""}"><i data-w="${p}"></i></div>
        <div class="camp-facts">
          <div class="cf ${k.unpaid ? "warn" : ""}"><b>${k.unpaid}</b><span>Unpaid</span></div>
          <div class="cf ${k.forms ? "warn" : ""}"><b>${k.forms}</b><span>Forms</span></div>
          <div class="cf ${k.electives ? "warn" : ""}"><b>${k.electives}</b><span>Electives</span></div>
          <div class="cf ${k.flagged ? "warn" : ""}"><b>${k.flagged}</b><span>Flagged</span></div>
        </div></div>`;
    };

    const ISSUES = {
      payments: { label: "Payments", f: s => s.paid !== "Paid", fix: { paid: "Paid" }, btn: "Mark paid", go: { paid: "notpaid" } },
      forms: { label: "Forms", f: s => s.forms === "Missing", fix: { forms: "Complete" }, btn: "Received", go: { missing: "forms" } },
      electives: { label: "Electives", f: s => s.electives === "Missing", fix: { electives: "Complete" }, btn: "Received", go: { missing: "electives" } },
      auditions: { label: "Auditions", f: s => s.playing === "Missing" || s.audition === "Missing", fix: { playing: "Complete" }, btn: "Received", go: { missing: "audition" } },
      flagged: { label: "Flagged", f: s => !!s.flag, fix: { flag: "" }, btn: "Resolve", go: { flag: "any" } }
    };
    const iss = ISSUES[UI.issue], list = st.E.filter(iss.f);
    const detail = s => [s.paid !== "Paid" ? s.paid : "", s.forms === "Missing" ? "forms" : "", s.electives === "Missing" ? "electives" : "", s.playing === "Missing" ? "playing info" : "", s.audition === "Missing" ? "audition" : ""].filter(Boolean).join(" · ");

    const due = T.filter(t => t.status !== "Done" && t.due <= iso(new Date(D(Settings.v.asOf).getTime() + 7 * 864e5))).sort((a, b) => a.due.localeCompare(b.due));
    const ws = [...new Set(T.map(t => t.workstream))].map(w => { const a = T.filter(t => t.workstream === w); return { w, done: a.filter(t => t.status === "Done").length, n: a.length }; }).sort((a, b) => b.n - a.n);

    return `
    <div class="hero"><canvas></canvas>
      <div class="hero-row">
        <div><span class="hl">Summer Music Camp 2026</span>
          <p>Status as of ${fmtLong(Settings.v.asOf)}.</p></div>
        <div class="hero-stats">
          <div class="hs"><b>${st.total}</b><span>Enrolled</span></div>
          <div class="hs"><b>${open.length}</b><span>Open tasks</span></div>
          <div class="hs"><b style="color:${over.length ? "#FFB866" : "#fff"}">${over.length}</b><span>Overdue</span></div>
        </div>
      </div>
    </div>
    <div class="grid kpis stagger" style="margin-bottom:18px">
      ${kpi("Enrolled", st.total, ` / ${target("reg_ALL") || 210}`, `${st.active} active · ${st.total - st.active} pending`, Math.min(100, pct(st.total, target("reg_ALL") || 210)))}
      ${kpi("Fully paid", st.paidFull, "%", `Target ${target("paid_full") || 87}%`, st.paidFull)}
      ${kpi("Forms & waivers", st.forms, "%", `${st.E.filter(s => s.forms === "Missing").length} still missing`, st.forms)}
      ${kpi("Electives chosen", st.electives, "%", `${st.E.filter(s => s.electives === "Missing").length} still missing`, st.electives)}
    </div>
    <div class="grid camps stagger" style="margin-bottom:18px">${Object.keys(CAMPS).map(campCard).join("")}</div>
    <div class="grid two">
      <div class="card">
        <div class="card-h"><h3 class="card-t">Needs follow-up</h3><button class="btn ghost small" data-act="issuego">View in Students →</button></div>
        <div class="card-b">
          <div class="issue-tabs">${Object.entries(ISSUES).map(([k, v]) => `<button class="fchip ${UI.issue === k ? "on" : ""}" data-act="issue" data-v="${k}">${v.label}<span class="n">${st.E.filter(v.f).length}</span></button>`).join("")}</div>
          <ul class="list">${list.slice(0, 9).map(s => `
            <li class="li" data-row="${esc(s.id)}">
              <span class="camp-code">${campLabel(s.camp)}</span>
              <div class="grow" data-act="open" data-t="students" data-id="${esc(s.id)}" style="cursor:pointer"><div class="t">${esc(s.name)}</div><div class="m">${esc(detail(s) || s.flag)}${s.notes ? " · " + esc(s.notes) : ""}</div></div>
              ${s.flag ? pill(s.flag) : ""}
              <button class="btn small" data-act="quickfix" data-id="${esc(s.id)}">${iss.btn}</button>
            </li>`).join("") || `<div class="empty">Nothing outstanding here.</div>`}
          </ul>
          ${list.length > 9 ? `<div class="muted small" style="padding-top:8px">+ ${list.length - 9} more</div>` : ""}
        </div>
      </div>
      <div class="grid" style="align-content:start">
        <div class="card">
          <div class="card-h"><h3 class="card-t">Due this week</h3><span class="muted small">${over.length} overdue</span></div>
          <div class="card-b"><ul class="list">${due.slice(0, 8).map(t => `
            <li class="li" data-row="${t.id}">
              <button class="check" data-act="done" data-id="${t.id}" aria-label="Mark done"></button>
              <div class="grow" data-act="open" data-t="tasks" data-id="${t.id}" style="cursor:pointer"><div class="t">${esc(t.task)}</div><div class="m">${esc(t.workstream)} · ${esc(t.owner)}</div></div>
              <span class="due ${isOverdue(t) ? "over" : "soon"} small">${isOverdue(t) ? `${days(t.due, Settings.v.asOf)}d late` : fmt(t.due)}</span>
            </li>`).join("") || `<div class="empty">Nothing due.</div>`}</ul>
            ${due.length > 8 ? `<button class="btn ghost small" data-act="nav" data-v="tasks">All ${due.length} →</button>` : ""}</div>
        </div>
        <div class="card"><div class="card-h"><h3 class="card-t">Workstreams</h3></div>
          <div class="card-b">${ws.map(w => { const p = pct(w.done, w.n); return `<div class="ws-row"><span class="n">${esc(w.w)}</span><div class="bar ${p === 100 ? "green" : ""}"><i data-w="${p}"></i></div><span class="p">${w.done}/${w.n}</span></div>`; }).join("")}</div>
        </div>
      </div>
    </div>`;
  };

  /* ---------- Students ---------- */
  function filteredStudents() {
    const f = UI.sf, q = f.q.trim().toLowerCase();
    let a = Store.data.students.filter(s => {
      if (q && !(`${s.name} ${s.id} ${s.notes} ${s.flag}`.toLowerCase().includes(q))) return false;
      if (f.camp && (f.camp === "none" ? s.camp : s.camp !== f.camp)) return false;
      if (f.status === "enrolled" && !enrolled(s)) return false;
      if (f.status && f.status !== "enrolled" && s.status !== f.status) return false;
      if (f.paid === "notpaid" && s.paid === "Paid") return false;
      if (f.paid && f.paid !== "notpaid" && s.paid !== f.paid) return false;
      if (f.missing === "any" && ![s.playing, s.audition, s.forms, s.electives].includes("Missing")) return false;
      if (f.missing === "audition" && !(s.playing === "Missing" || s.audition === "Missing")) return false;
      if (f.missing && !["any", "audition"].includes(f.missing) && s[f.missing] !== "Missing") return false;
      if (f.flag === "any" && !s.flag) return false;
      if (f.flag && f.flag !== "any" && s.flag !== f.flag) return false;
      return true;
    });
    const k = f.sort;
    a.sort((x, y) => String(x[k] || "~").localeCompare(String(y[k] || "~"), undefined, { numeric: true }) * f.dir);
    return a;
  }
  VIEWS.students = () => {
    const f = UI.sf, rows = filteredStudents();
    const selO = (key, label, opts) => `<select class="sel" data-act="sf" data-k="${key}" aria-label="${label}">${opts.map(([v, l]) => `<option value="${v}" ${f[key] === v ? "selected" : ""}>${l}</option>`).join("")}</select>`;
    const cols = [["id", "Student"], ["camp", "Camp"], ["status", "Status"], ["paid", "Payment"], ["playing", "Playing info"], ["audition", "LUL audition"], ["forms", "Forms"], ["electives", "Electives"], ["flag", "Follow-up"], ["notes", "Notes"]];
    const cell = (s, k) => {
      const v = s[k] || "", tone = v ? "p-" + (TONE[v] || "grey") : "p-none";
      return `<select class="cellsel ${tone}" data-act="cell" data-id="${esc(s.id)}" data-k="${k}">${SF[k].opts.map(o => `<option value="${o}" ${o === v ? "selected" : ""}>${o ? (k === "camp" ? CAMPS[o].short : o) : "—"}</option>`).join("")}</select>`;
    };
    const allSel = rows.length && rows.every(s => UI.sel.has(s.id));
    return `
    <div class="head"><div><h1 class="h1">Students</h1><p class="sub">${Store.data.students.length} registrations · ${rosterStats().total} enrolled</p></div>
      <div class="row">
        <button class="btn" data-act="importcsv">${ICON.up} Import CSV</button>
        <button class="btn" data-act="exportcsv" data-t="students">${ICON.down} Export</button>
        <button class="btn primary" data-act="newstudent">${ICON.plus} Add student</button>
      </div></div>
    <div class="toolbar">
      <div class="search">${ICON.search}<input data-act="sq" placeholder="Search students or notes" value="${esc(f.q)}"></div>
      ${selO("camp", "Camp", [["", "All camps"], ["EC", "Explore & Create"], ["PP", "Play & Progress"], ["LUL", "Level Up & Lead"], ["none", "Unassigned"]])}
      ${selO("status", "Status", [["enrolled", "Enrolled (active + pending)"], ["", "All statuses"], ["Active", "Active"], ["Pending", "Pending"], ["Withdrawn", "Withdrawn"], ["Volunteer", "Volunteer / mentor / intern"]])}
      ${selO("paid", "Payment", [["", "Any payment"], ["notpaid", "Not fully paid"], ["Paid", "Paid"], ["Partial 50+", "Partial 50%+"], ["Partial <50", "Partial under 50%"], ["Unpaid", "No payment"]])}
      ${selO("missing", "Missing", [["", "Any paperwork"], ["any", "Missing anything"], ["forms", "Missing forms"], ["electives", "Missing electives"], ["playing", "Missing playing info"], ["audition", "Missing audition"]])}
      ${selO("flag", "Follow-up", [["", "Any follow-up"], ["any", "Flagged"], ["Reach out", "Reach out"], ["At risk", "At risk"]])}
      <span class="spacer"></span><span class="count">${rows.length} shown</span>
      ${Object.entries(f).some(([k, v]) => !["sort", "dir"].includes(k) && v !== (k === "status" ? "enrolled" : "")) ? `<button class="btn ghost small" data-act="sclear">Clear</button>` : ""}
    </div>
    <div class="card tbl-wrap"><table class="tbl">
      <thead><tr><th class="nos"><input type="checkbox" class="cb" data-act="selall" ${allSel ? "checked" : ""} aria-label="Select all"></th>
        ${cols.map(([k, l]) => `<th data-act="ssort" data-k="${k}">${l}${f.sort === k ? `<span class="ar">${f.dir > 0 ? "↑" : "↓"}</span>` : ""}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(s => `<tr data-row="${esc(s.id)}" class="${UI.sel.has(s.id) ? "sel-row" : ""} ${enrolled(s) ? "" : "dim"}">
        <td><input type="checkbox" class="cb" data-act="selone" data-id="${esc(s.id)}" ${UI.sel.has(s.id) ? "checked" : ""} aria-label="Select ${esc(s.name)}"></td>
        <td class="id"><a href="#" data-act="open" data-t="students" data-id="${esc(s.id)}" style="color:inherit;text-decoration:none">${esc(s.name)}</a></td>
        ${["camp", "status", "paid", "playing", "audition", "forms", "electives", "flag"].map(k => `<td>${cell(s, k)}</td>`).join("")}
        <td><div class="note" title="${esc(s.notes)}">${esc(s.notes)}</div></td></tr>`).join("")}
      </tbody></table>${rows.length ? "" : `<div class="empty">No students match these filters.</div>`}</div>`;
  };
  function renderBulk() {
    const b = root.querySelector(".bulk"); const n = UI.view === "students" ? UI.sel.size : 0;
    b.classList.toggle("show", n > 0);
    if (!n) return;
    b.innerHTML = `<b>${n} selected</b>
      <select class="sel" data-bulk="field">${S_FIELDS.map(f => `<option value="${f.k}">${f.label}</option>`).join("")}</select>
      <select class="sel" data-bulk="value"></select>
      <button class="btn small" data-act="bulkapply">Apply</button>
      <button class="btn small ghost" style="color:#ccc" data-act="bulkclear">Cancel</button>`;
    fillBulkValues();
  }
  function fillBulkValues() {
    const f = root.querySelector('[data-bulk="field"]').value;
    root.querySelector('[data-bulk="value"]').innerHTML = SF[f].opts.map(o => `<option value="${o}">${o ? (f === "camp" ? CAMPS[o].name : o) : "— (blank)"}</option>`).join("");
  }

  /* ---------- Tasks ---------- */
  const owners = () => [...new Set(Store.data.tasks.map(t => t.owner).filter(Boolean))].sort();
  const workstreams = () => [...new Set(Store.data.tasks.map(t => t.workstream).filter(Boolean))].sort();
  function filteredTasks(anyStatus) {
    const f = Object.assign({}, UI.tf, anyStatus ? { status: "" } : {}), q = f.q.trim().toLowerCase();
    const a = Store.data.tasks.filter(t => {
      if (q && !`${t.task} ${t.notes} ${t.owner} ${t.workstream}`.toLowerCase().includes(q)) return false;
      if (f.owner && t.owner !== f.owner && t.consult !== f.owner) return false;
      if (f.ws && t.workstream !== f.ws) return false;
      if (f.status === "open" && t.status === "Done") return false;
      if (f.status === "overdue" && !isOverdue(t)) return false;
      if (f.status && !["open", "overdue"].includes(f.status) && t.status !== f.status) return false;
      return true;
    });
    a.sort((x, y) => String(x[f.sort] || "~").localeCompare(String(y[f.sort] || "~")) * f.dir || x.due.localeCompare(y.due));
    return a;
  }
  const dueLabel = t => isOverdue(t) ? `<span class="due over">${fmt(t.due)} · ${days(t.due, Settings.v.asOf)}d late</span>` : dueSoon(t) ? `<span class="due soon">${fmt(t.due)}</span>` : `<span class="due">${fmt(t.due)}</span>`;
  VIEWS.tasks = () => {
    const f = UI.tf, rows = filteredTasks();
    const tsel = (k, l, o) => `<select class="sel" data-act="tf" data-k="${k}" aria-label="${l}">${o.map(([v, n]) => `<option value="${esc(v)}" ${f[k] === v ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>`;
    const toolbar = `
    <div class="toolbar">
      <div class="search">${ICON.search}<input data-act="tq" placeholder="Search tasks" value="${esc(f.q)}"></div>
      ${tsel("owner", "Owner", [["", "Everyone"], ...owners().map(o => [o, o])])}
      ${tsel("ws", "Workstream", [["", "All workstreams"], ...workstreams().map(o => [o, o])])}
      ${f.mode === "list" ? tsel("status", "Status", [["open", "Open"], ["overdue", "Overdue"], ["", "All"], ...TASK_STATUS.map(s => [s, s])]) : ""}
      <span class="spacer"></span><span class="count">${rows.length} tasks</span>
      <div class="seg"><button class="${f.mode === "list" ? "on" : ""}" data-act="tmode" data-v="list">List</button><button class="${f.mode === "board" ? "on" : ""}" data-act="tmode" data-v="board">Board</button></div>
    </div>`;
    const head = `<div class="head"><div><h1 class="h1">Tasks</h1><p class="sub">${Store.data.tasks.filter(t => t.status !== "Done").length} open · ${Store.data.tasks.filter(isOverdue).length} overdue</p></div>
      <div class="row"><button class="btn" data-act="exportcsv" data-t="tasks">${ICON.down} Export</button><button class="btn primary" data-act="newtask">${ICON.plus} Add task</button></div></div>`;
    if (f.mode === "board") {
      const pool = filteredTasks(true);
      return head + toolbar + `<div class="board">${TASK_STATUS.map(s => {
        const items = pool.filter(t => t.status === s).sort((a, b) => a.due.localeCompare(b.due));
        return `<div class="col" data-drop="${s}"><div class="col-h"><span>${s}</span><span class="n">${items.length}</span></div>
          ${items.map(t => `<div class="tcard" draggable="true" data-drag="${t.id}" data-row="${t.id}" data-act="open" data-t="tasks" data-id="${t.id}">
            <div class="t">${t.milestone ? "◆ " : ""}${esc(t.task)}</div>
            <div class="meta"><span class="tag">${esc(t.workstream)}</span>${dueLabel(t)}${av(t.owner)}</div></div>`).join("")}</div>`;
      }).join("")}</div>`;
    }
    const cols = [["task", "Task"], ["workstream", "Workstream"], ["owner", "Owner"], ["consult", "Consult"], ["start", "Start"], ["due", "Due"], ["status", "Status"], ["notes", "Notes"]];
    return head + toolbar + `<div class="card tbl-wrap"><table class="tbl">
      <thead><tr><th class="nos"></th>${cols.map(([k, l]) => `<th data-act="tsort" data-k="${k}">${l}${f.sort === k ? `<span class="ar">${f.dir > 0 ? "↑" : "↓"}</span>` : ""}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(t => `<tr data-row="${t.id}" class="${t.status === "Done" ? "dim" : ""}">
        <td><button class="check ${t.status === "Done" ? "on" : ""}" data-act="done" data-id="${t.id}" aria-label="Toggle done"></button></td>
        <td><a href="#" data-act="open" data-t="tasks" data-id="${t.id}" style="color:inherit;text-decoration:none;font-weight:600">${t.milestone ? "◆ " : ""}${esc(t.task)}</a></td>
        <td><span class="tag">${esc(t.workstream)}</span></td>
        <td><span class="row" style="gap:7px">${av(t.owner)}${esc(t.owner)}</span></td>
        <td class="muted">${esc(t.consult)}</td>
        <td class="muted">${fmt(t.start)}</td>
        <td>${dueLabel(t)}</td>
        <td><select class="cellsel p-${TONE[t.status]}" data-act="tstatus" data-id="${t.id}">${TASK_STATUS.map(s => `<option ${s === t.status ? "selected" : ""}>${s}</option>`).join("")}</select></td>
        <td><div class="note" title="${esc(t.notes)}">${esc(t.notes)}</div></td></tr>`).join("")}</tbody></table>
      ${rows.length ? "" : `<div class="empty">No tasks match.</div>`}</div>`;
  };

  /* ---------- Timeline ---------- */
  VIEWS.timeline = () => {
    const T = Store.data.tasks.filter(t => !UI.tf.owner || t.owner === UI.tf.owner);
    const starts = T.map(t => t.start || t.due).filter(Boolean).sort(), ends = T.map(t => t.due).filter(Boolean).sort();
    let a = D(starts[0] || Settings.v.asOf); a.setDate(a.getDate() - ((a.getDay() + 6) % 7)); // back to Monday
    const b = D([ends[ends.length - 1], "2026-06-19", Settings.v.asOf].sort().pop()); b.setDate(b.getDate() + 6);
    const DW = 20, n = Math.round((b - a) / 864e5) + 1, W = n * DW, LW = 270, A = iso(a);
    const x = s => days(A, s) * DW;
    const weeks = []; for (let i = 0; i < n; i += 7) { const d = new Date(a.getTime() + i * 864e5); weeks.push(`<div class="g-wk" style="left:${i * DW}px;width:${7 * DW}px"><b>${MON[d.getMonth()]} ${d.getDate()}</b>wk ${Math.floor(i / 7) + 1}</div>`); }
    const vls = weeks.map((_, i) => `<div class="g-vl" style="left:${i * 7 * DW}px"></div>`).join("");
    const todayX = x(Settings.v.asOf);
    const groups = workstreams().filter(w => T.some(t => t.workstream === w));
    let rows = "", k = 0;
    for (const g of groups) {
      rows += `<div class="g-row grp" style="grid-template-columns:${LW}px ${W}px"><div class="g-lab">${esc(g)}</div><div class="g-track">${vls}</div></div>`;
      for (const t of T.filter(t => t.workstream === g).sort((p, q) => (p.start || p.due).localeCompare(q.start || q.due))) {
        const cls = t.status === "Done" ? "done" : isOverdue(t) ? "late" : t.status === "Not started" ? "ns" : "prog";
        const s = t.start || t.due, w = Math.max(DW, (days(s, t.due) + 1) * DW);
        const tip = `${t.task} · ${t.owner} · ${fmt(s)}–${fmt(t.due)} · ${t.status}`;
        rows += `<div class="g-row" data-row="${t.id}" style="grid-template-columns:${LW}px ${W}px"><div class="g-lab">${av(t.owner)}<span style="overflow:hidden;text-overflow:ellipsis">${esc(t.task)}</span></div>
          <div class="g-track">${vls}${t.milestone ? `<div class="g-ms" style="left:${x(t.due) + DW / 2}px" title="${esc(tip)}" data-act="open" data-t="tasks" data-id="${t.id}"></div>`
            : `<div class="g-bar ${cls}" style="left:${x(s) + 2}px;width:${w - 4}px;animation-delay:${Math.min(k * 12, 600)}ms" title="${esc(tip)}" data-act="open" data-t="tasks" data-id="${t.id}"></div>`}</div></div>`;
        k++;
      }
    }
    return `<div class="head"><div><h1 class="h1">Timeline</h1><p class="sub">${fmt(A)} – ${fmt(iso(b))}</p></div>
      <div class="row"><div class="legend"><span><i style="background:#9BC9AE"></i>Done</span><span><i style="background:var(--orange)"></i>In progress</span><span><i style="background:#D6D1CC"></i>Not started</span><span><i style="background:var(--red)"></i>Overdue</span><span><i style="background:var(--ink);transform:rotate(45deg) scale(.8)"></i>Milestone</span></div>
      <select class="sel" data-act="tf" data-k="owner">${[["", "Everyone"], ...owners().map(o => [o, o])].map(([v, l]) => `<option value="${esc(v)}" ${UI.tf.owner === v ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></div></div>
    <div class="card gantt"><div class="g-grid" style="width:${LW + W}px">
      <div class="g-head"><div class="g-row" style="grid-template-columns:${LW}px ${W}px"><div class="g-lab muted small">Task</div><div class="g-days">${weeks.join("")}</div></div></div>
      <div style="position:relative">${rows}<div class="g-today" style="left:${LW + todayX + DW / 2}px"><span>${fmt(Settings.v.asOf)}</span></div></div>
    </div></div>`;
  };

  /* ---------- Metrics ---------- */
  VIEWS.metrics = () => {
    const st = rosterStats(), M = Store.data.metrics, groups = [...new Set(M.map(m => m.group))];
    const val = (m, v) => m.unit === "pct" ? v + "%" : v;
    const counts = {}; M.forEach(m => { const s = metricStatus(m, metricCurrent(m, st).v); counts[s] = (counts[s] || 0) + 1; });
    return `<div class="head"><div><h1 class="h1">Metrics</h1><p class="sub">Targets for every workstream. Enrollment, payments, forms, electives and playing info update from the student roster.</p></div>
      <div class="row">${["Met", "On track", "At risk!", "Behind"].map(s => `<span class="pill p-${TONE[s]}">${counts[s] || 0} ${s.replace("!", "")}</span>`).join("")}</div></div>
    ${groups.map(g => `<div class="card m-group">
      <div class="card-h"><h3 class="card-t">${esc(g)}</h3></div>
      <div class="m-row h"><span>Metric</span><span>Owner</span><span>Deadline</span><span>Current / target</span><span>Progress</span><span>Status</span></div>
      ${M.filter(m => m.group === g).map(m => {
        const c = metricCurrent(m, st), s = metricStatus(m, c.v), t = Number(m.target) || 0;
        const p = m.lower_is_better ? (c.v <= t ? 100 : Math.round(t / c.v * 100)) : Math.min(100, t ? Math.round(c.v / t * 100) : 0);
        const tone = s === "Met" ? "green" : s === "Behind" ? "red" : s === "At risk!" ? "amber" : "";
        return `<div class="m-row" data-row="${m.id}">
          <span class="m-name">${esc(m.name)}${m.auto ? `<span class="tag live" title="Calculated from the student roster">Live</span>` : ""}${c.note ? `<div class="muted small" style="font-weight:400">${esc(c.note)}</div>` : ""}</span>
          <span class="row" style="gap:7px">${av(m.owner)}<span class="small">${esc(m.owner)}</span></span>
          <span class="small ${days(Settings.v.asOf, m.deadline) < 0 && s !== "Met" ? "due over" : "muted"}">${fmt(m.deadline)}</span>
          <span class="m-val">${m.auto ? `<b style="min-width:64px;text-align:right">${val(m, c.v)}</b>` : `<input class="num-in" type="number" min="0" data-act="mval" data-id="${m.id}" data-k="current" value="${m.current}">${m.unit === "pct" ? "%" : ""}`}
            <span class="muted">/</span><input class="num-in" style="width:52px" type="number" min="0" data-act="mval" data-id="${m.id}" data-k="target" value="${m.target}">${m.unit === "pct" ? "%" : ""}${m.lower_is_better ? `<span class="muted small" title="Lower is better">max</span>` : ""}</span>
          <div class="bar ${tone}"><i data-w="${p}"></i></div>
          <span>${pill(s).replace("At risk!", "At risk")}</span></div>`;
      }).join("")}</div>`).join("")}`;
  };

  /* ---------- Hub ---------- */
  VIEWS.hub = () => {
    const C = Store.data.charter, sec = [...new Set(C.map(c => c.section))];
    const icon = { Strategy: ICON.compass, Systems: ICON.screen, Procedures: ICON.doc, Folders: ICON.folder };
    const A = Store.data.activity.slice(0, 40);
    const fieldName = (e, f) => e === "students" && SF[f] ? SF[f].label : f;
    return `<div class="head"><div><h1 class="h1">Hub</h1><p class="sub">Who owns what, where the documents live, and every change the team has made.</p></div></div>
    <div class="grid hub stagger">
      ${sec.map(s => `<div class="card"><div class="card-h"><h3 class="card-t">${esc(s)}</h3></div><div class="card-b">
        ${C.filter(c => c.section === s).map(c => `<div class="hub-item"><span class="hub-ic">${icon[s] || ICON.doc}</span>
          <div class="grow" style="flex:1;min-width:0"><div style="font-weight:600">${esc(c.item)}</div><div class="muted small">${esc(c.kind)}${c.owner ? " · " + esc(c.owner) : ""}</div></div>
          ${c.link ? `<a class="btn small" href="${esc(c.link)}" target="_blank" rel="noopener">${ICON.ext} Open</a>` : ""}
          <button class="icon-btn" style="width:30px;height:30px" data-act="open" data-t="charter" data-id="${c.id}" aria-label="Edit">${ICON.edit}</button></div>`).join("")}
      </div></div>`).join("")}
      <div class="card" style="grid-column: span 2"><div class="card-h"><h3 class="card-t">Recent changes</h3><span class="muted small">${Store.mode === "supabase" ? "Everyone on the team" : "This browser"}</span></div>
        <div class="card-b log"><ul class="list">${A.map(a => `<li class="li"><span>${av(a.who)}</span><div class="grow"><b>${esc(a.who)}</b> ${a.field === "created" ? "added" : a.field === "deleted" ? "deleted" : "set"} <b>${esc(a.label)}</b>
          ${a.field !== "created" && a.field !== "deleted" ? `${esc(fieldName(a.entity, a.field))} <span class="muted">${esc(a.from_value || "—")} →</span> ${esc(a.to_value || "—")}` : ""}</div><time>${ago(a.at)}</time></li>`).join("") || `<div class="empty">No changes yet. Edits made anywhere in the tracker show up here.</div>`}</ul></div></div>
    </div>`;
  };

  /* ============================== drawer ============================== */
  function openDrawer(t, id) { UI.drawer = { t, id }; renderDrawer(); root.querySelector(".scrim").classList.add("show"); root.querySelector(".drawer").classList.add("show"); }
  function closeAll() {
    UI.drawer = null;
    ["scrim", "drawer", "modal"].forEach(c => root.querySelector("." + c).classList.remove("show"));
  }
  function renderDrawer() {
    const d = root.querySelector(".drawer"), { t, id } = UI.drawer, r = Store.get(t, id);
    if (!r) { closeAll(); return; }
    const hist = Store.data.activity.filter(a => a.ref === id).slice(0, 8);
    const histHtml = hist.length ? `<div class="field"><label>History</label><ul class="list log">${hist.map(a => `<li class="li" style="padding:7px 0"><div class="grow small">${esc(a.who)}: ${esc(a.field)} ${a.from_value || a.to_value ? `${esc(a.from_value || "—")} → ${esc(a.to_value || "—")}` : ""}</div><time>${ago(a.at)}</time></li>`).join("")}</ul></div>` : "";
    let title, body;
    if (t === "students") {
      title = `<div><div class="muted small">${r.camp ? CAMPS[r.camp].name : "No camp assigned"}</div><h2 class="h1" style="font-size:28px;margin-top:4px">${esc(r.name)}</h2></div>`;
      body = `<div class="field"><label>Name / ID</label><input data-act="dfield" data-k="name" value="${esc(r.name)}"></div>
        ${S_FIELDS.map(f => `<div class="field"><label>${f.label}</label><div class="opt-row">${f.opts.map(o => `<button class="opt ${r[f.k] === o ? "on" : ""}" data-act="dopt" data-k="${f.k}" data-v="${o}">${o ? (f.k === "camp" ? CAMPS[o].short : o) : (f.k === "camp" ? "None" : "N/A")}</button>`).join("")}</div></div>`).join("")}
        <div class="field"><label>Notes</label><textarea data-act="dfield" data-k="notes" placeholder="Calls, promises, context for the team">${esc(r.notes)}</textarea></div>${histHtml}`;
    } else if (t === "tasks") {
      title = `<div><div class="muted small">${esc(r.workstream)}</div><h2 class="h1" style="font-size:26px;margin-top:4px">${esc(r.task)}</h2></div>`;
      const dl = (k, list) => `<datalist id="dl-${k}">${list.map(o => `<option value="${esc(o)}">`).join("")}</datalist>`;
      body = `<div class="field"><label>Task</label><input data-act="dfield" data-k="task" value="${esc(r.task)}"></div>
        <div class="field"><label>Status</label><div class="opt-row">${TASK_STATUS.map(s => `<button class="opt ${r.status === s ? "on" : ""}" data-act="dopt" data-k="status" data-v="${s}">${s}</button>`).join("")}</div></div>
        <div class="fields2">
          <div class="field"><label>Workstream</label><input list="dl-ws" data-act="dfield" data-k="workstream" value="${esc(r.workstream)}">${dl("ws", workstreams())}</div>
          <div class="field"><label>Owner</label><input list="dl-own" data-act="dfield" data-k="owner" value="${esc(r.owner)}">${dl("own", owners())}</div>
          <div class="field"><label>Consult</label><input list="dl-own" data-act="dfield" data-k="consult" value="${esc(r.consult)}"></div>
          <div class="field"><label>Milestone</label><div class="opt-row"><button class="opt ${r.milestone ? "on" : ""}" data-act="dopt" data-k="milestone" data-v="${r.milestone ? "" : "1"}">${r.milestone ? "Yes" : "No"}</button></div></div>
          <div class="field"><label>Start</label><input type="date" data-act="dfield" data-k="start" value="${esc(r.start)}"></div>
          <div class="field"><label>Due</label><input type="date" data-act="dfield" data-k="due" value="${esc(r.due)}"></div>
        </div>
        <div class="field"><label>Notes</label><textarea data-act="dfield" data-k="notes">${esc(r.notes)}</textarea></div>${histHtml}`;
    } else {
      title = `<div><div class="muted small">${esc(r.section)}</div><h2 class="h1" style="font-size:26px;margin-top:4px">${esc(r.item)}</h2></div>`;
      body = ["item", "kind", "owner", "link"].map(k => `<div class="field"><label>${k === "kind" ? "Type" : k === "link" ? "Link (Google Drive, Squarespace page, form…)" : k[0].toUpperCase() + k.slice(1)}</label><input data-act="dfield" data-k="${k}" value="${esc(r[k])}" ${k === "link" ? 'type="url" placeholder="https://"' : ""}></div>`).join("") + histHtml;
    }
    d.innerHTML = `<div class="dr-h">${title}<button class="icon-btn" data-act="close" aria-label="Close">${ICON.x}</button></div>
      <div class="dr-b">${body}</div>
      <div class="dr-f"><button class="btn ghost danger" data-act="ddelete">Delete</button><span class="spacer"></span><button class="btn" data-act="close">Done</button></div>`;
  }
  const labelOf = (t, r) => t === "students" ? r.name : t === "tasks" ? r.task : t === "metrics" ? r.name : r.item;

  /* ============================== settings modal ============================== */
  function openSettings() {
    const m = root.querySelector(".modal"), v = Settings.v, live = Store.mode === "supabase";
    m.innerHTML = `<div class="dr-h"><div><h2 class="h1" style="font-size:28px">Settings</h2><p class="sub">Stored in this browser.</p></div><button class="icon-btn" data-act="close" aria-label="Close">${ICON.x}</button></div>
      <div class="sect"><h4>You</h4><p>Your name is attached to every change you make.</p>
        <div class="field" style="margin:0"><input data-set="name" placeholder="e.g. Christina" value="${esc(v.name)}"></div></div>
      <div class="sect"><h4>Reporting date</h4><p>Overdue, due-soon and metric status are measured against this date.</p>
        <div class="row"><input class="sel" type="date" data-set="asOf" value="${v.asOf}"><button class="btn small" data-act="today">Use today</button></div></div>
      <div class="sect"><h4>Opening animation</h4>
        <div class="row"><button class="switch ${v.intro ? "on" : ""}" data-act="introtoggle" aria-label="Play on load"></button><span>Play when the tracker opens</span><span class="spacer"></span><button class="btn small" data-act="replay">Replay now</button></div></div>
      <div class="sect"><h4>Shared database (Supabase)</h4>
        <p>${live ? "Connected. Every change saves to Supabase and appears for the whole team in real time." : "Right now changes are saved only in this browser. Connect Supabase so the whole team works from the same data."}</p>
        ${Settings.locked ? `<p class="small">Connection is set in the Squarespace embed code.</p>` : `
        <div class="field"><label>Project URL</label><input data-set="sbUrl" placeholder="https://xxxx.supabase.co" value="${esc(v.sbUrl)}"></div>
        <div class="field"><label>Publishable (anon) key</label><input data-set="sbKey" placeholder="sb_publishable_…" value="${esc(v.sbKey)}"></div>
        <div class="row">${live ? `<button class="btn" data-act="sbdisconnect">Disconnect</button>` : `<button class="btn primary" data-act="sbconnect">Connect</button>`}</div>`}</div>
      <div class="sect"><h4>Airtable</h4>
        <p>${live ? "Push students, tasks and metrics to the team's Airtable base, or pull Airtable edits back in." : "Airtable sync runs through Supabase, so connect Supabase first. You can still export CSVs and import them into Airtable."}</p>
        <div class="row">
          ${live ? `<button class="btn" data-act="airtable" data-v="push">${ICON.up} Push to Airtable</button><button class="btn" data-act="airtable" data-v="pull">${ICON.down} Pull from Airtable</button>` : ""}
          <button class="btn" data-act="exportcsv" data-t="students">Students CSV</button><button class="btn" data-act="exportcsv" data-t="tasks">Tasks CSV</button><button class="btn" data-act="exportcsv" data-t="metrics">Metrics CSV</button>
        </div><p class="small" style="margin-top:10px" data-at-status>${esc(localStorage.getItem("smc26:airtable") || "")}</p></div>
      ${live ? "" : `<div class="sect"><h4>Reset</h4><p>Replace this browser's copy with the original FY26 data.</p><button class="btn danger" data-act="reset">Reset to starter data</button></div>`}`;
    root.querySelector(".scrim").classList.add("show"); m.classList.add("show");
  }

  /* ============================== CSV ============================== */
  const CSV_COLS = {
    students: [["name", "Student"], ["camp", "Camp"], ["status", "Status"], ["paid", "Paid"], ["playing", "Playing Info"], ["audition", "LUL Audition"], ["forms", "Forms/Waivers"], ["electives", "Electives"], ["flag", "Follow-up"], ["notes", "Notes"]],
    tasks: [["task", "Task"], ["workstream", "Workstream"], ["owner", "Owner"], ["consult", "Consult"], ["start", "Start"], ["due", "Due"], ["status", "Status"], ["milestone", "Milestone"], ["notes", "Notes"]],
    metrics: [["group", "Area"], ["name", "Metric"], ["owner", "Owner"], ["deadline", "Deadline"], ["target", "Target"], ["current", "Current"], ["unit", "Unit"]]
  };
  function exportCSV(t) {
    const st = rosterStats(), cols = CSV_COLS[t];
    const val = (r, k) => { let v = r[k]; if (t === "students" && k === "camp") v = v ? CAMPS[v].name : ""; if (t === "metrics" && k === "current") v = metricCurrent(r, st).v; if (k === "milestone") v = v ? "Yes" : ""; return v == null ? "" : v; };
    const q = v => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
    const csv = [cols.map(c => c[1]).join(","), ...Store.data[t].map(r => cols.map(([k]) => q(val(r, k))).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = `smc26-${t}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  function parseCSV(text) {
    const rows = []; let row = [], f = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
      else if (c === '"') q = true; else if (c === "," || c === "\t") { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; }
      else f += c;
    }
    if (f || row.length) { row.push(f); rows.push(row); }
    return rows.filter(r => r.some(x => x.trim()));
  }
  /* Accepts the original Google Sheet export or this tracker's own export. */
  function normalize(k, v) {
    v = (v || "").trim(); const u = v.toUpperCase();
    if (k === "camp") return /EXPLORE|^E&?C$/.test(u) ? "EC" : /PLAY|^P&?P$/.test(u) ? "PP" : /LEVEL|^LUL$/.test(u) ? "LUL" : "";
    if (k === "status") return u.startsWith("ACT") ? "Active" : u.startsWith("PEND") ? "Pending" : u.startsWith("WITH") ? "Withdrawn" : u.startsWith("VOL") ? "Volunteer" : (v || "Active");
    if (k === "paid") return /FULL|^PAID$/.test(u) ? "Paid" : /ZERO|NONE|UNPAID/.test(u) ? "Unpaid" : /BELOW|<\s*50/.test(u) ? "Partial <50" : /PARTIAL|50/.test(u) ? "Partial 50+" : "Unpaid";
    if (["playing", "audition", "forms", "electives"].includes(k)) return u.startsWith("COMP") ? "Complete" : u.startsWith("MISS") ? "Missing" : "";
    if (k === "flag") return u.includes("RISK") ? "At risk" : u.includes("REACH") ? "Reach out" : "";
    return v;
  }
  function importStudents(text) {
    const rows = parseCSV(text); if (rows.length < 2) return toast("That file has no rows.");
    const head = rows[0].map(h => h.trim().toLowerCase());
    const find = (...names) => head.findIndex(h => names.some(n => h.startsWith(n)));
    const idx = { name: find("student", "name"), camp: find("camp"), status: find("status"), paid: find("paid", "payment"), playing: find("playing"), audition: find("lul", "audition"), forms: find("forms"), electives: find("electives"), flag: find("follow", "flag"), notes: find("notes") };
    if (idx.name < 0) return toast("Couldn't find a Student column in that file.");
    if (idx.flag < 0 && idx.electives > -1) idx.flag = idx.electives + 1;
    if (idx.notes < 0 && idx.flag > -1) idx.notes = idx.flag + 1;
    let added = 0, updated = 0;
    for (const r of rows.slice(1)) {
      const name = (r[idx.name] || "").trim(); if (!name) continue;
      const rec = { name }; for (const k of Object.keys(idx)) if (k !== "name" && idx[k] > -1) rec[k] = normalize(k, r[idx[k]]);
      const ex = Store.data.students.find(s => s.name.toLowerCase() === name.toLowerCase());
      if (ex) { Object.assign(ex, rec); Store.persist("students", ex); updated++; }
      else { rec.id = (name.match(/\d+/) || [uid()])[0]; if (Store.get("students", rec.id)) rec.id = uid(); Object.assign(rec, Object.fromEntries(S_FIELDS.filter(f => !(f.k in rec)).map(f => [f.k, f.k === "status" ? "Active" : f.k === "paid" ? "Unpaid" : ""]))); rec.notes = rec.notes || ""; Store.add("students", rec, name); added++; }
    }
    Store.log({ entity: "students", ref: "import", label: "CSV import", field: "imported", from_value: "", to_value: `${added} added, ${updated} updated` });
    rerender(); toast(`Import finished: ${added} added, ${updated} updated.`);
  }

  /* ============================== toast ============================== */
  function toast(msg, undo) {
    if (!root) return console.log(msg);
    const box = root.querySelector(".toasts"), t = document.createElement("div");
    t.className = "toast"; t.innerHTML = `<span>${esc(msg)}</span>${undo ? `<button>Undo</button>` : ""}`;
    if (undo) t.querySelector("button").onclick = () => { undo(); kill(); };
    const kill = () => { t.classList.add("out"); setTimeout(() => t.remove(), 300); };
    box.appendChild(t); setTimeout(kill, undo ? 6000 : 3500);
    while (box.children.length > 4) box.firstChild.remove();
  }

  /* ============================== events ============================== */
  function setStudent(id, patch) {
    const s = Store.get("students", id), undo = Store.update("students", id, patch, s.name);
    const k = Object.keys(patch)[0];
    toast(`${s.name}: ${SF[k] ? SF[k].label : k} → ${patch[k] ? (k === "camp" ? CAMPS[patch[k]].short : patch[k]) : "—"}`, () => { undo(); });
  }
  function setTask(id, patch) {
    const t = Store.get("tasks", id), undo = Store.update("tasks", id, patch, t.task);
    if (patch.status) toast(`${t.task} → ${patch.status}`, undo);
  }
  function bind() {
    root.addEventListener("click", e => {
      const el = e.target.closest("[data-act]"); if (!el) return;
      const a = el.dataset.act, id = el.dataset.id, v = el.dataset.v;
      if (["selone", "selall", "cell", "tstatus", "sf", "tf", "asof", "mval", "dfield", "sq", "tq"].includes(a)) return;
      if (el.tagName === "A" || a === "ssort" || a === "tsort") e.preventDefault();
      switch (a) {
        case "nav": UI.view = v; UI.sel.clear(); render(); host.ownerDocument.defaultView.scrollTo({ top: 0 }); break;
        case "settings": openSettings(); break;
        case "close": closeAll(); render(); break;
        case "open": e.stopPropagation(); openDrawer(el.dataset.t, id); break;
        case "issue": UI.issue = v; rerender(); break;
        case "issuego": {
          const map = { payments: { paid: "notpaid" }, forms: { missing: "forms" }, electives: { missing: "electives" }, auditions: { missing: "audition" }, flagged: { flag: "any" } };
          Object.assign(UI.sf, { q: "", camp: "", status: "enrolled", paid: "", missing: "", flag: "" }, map[UI.issue]); UI.view = "students"; render(); break;
        }
        case "campgo": Object.assign(UI.sf, { q: "", camp: v, status: "enrolled", paid: "", missing: "", flag: "" }); UI.view = "students"; render(); break;
        case "quickfix": {
          const fix = { payments: { paid: "Paid" }, forms: { forms: "Complete" }, electives: { electives: "Complete" }, flagged: { flag: "" } }[UI.issue];
          const s = Store.get("students", id);
          const p = fix || (s.playing === "Missing" ? { playing: "Complete" } : { audition: "Complete" });
          const row = el.closest(".li"); row.style.transition = "opacity .35s, transform .35s"; row.style.opacity = 0; row.style.transform = "translateX(20px)";
          setTimeout(() => { setStudent(id, p); rerender(); }, 300); break;
        }
        case "done": { const t = Store.get("tasks", id); setTask(id, { status: t.status === "Done" ? "In progress" : "Done" }); el.classList.toggle("on"); setTimeout(rerender, 250); break; }
        case "ssort": UI.sf.dir = UI.sf.sort === el.dataset.k ? -UI.sf.dir : 1; UI.sf.sort = el.dataset.k; rerender(); break;
        case "tsort": UI.tf.dir = UI.tf.sort === el.dataset.k ? -UI.tf.dir : 1; UI.tf.sort = el.dataset.k; rerender(); break;
        case "sclear": Object.assign(UI.sf, { q: "", camp: "", status: "enrolled", paid: "", missing: "", flag: "" }); rerender(); break;
        case "tmode": UI.tf.mode = v; rerender(); break;
        case "bulkclear": UI.sel.clear(); rerender(); break;
        case "bulkapply": {
          const k = root.querySelector('[data-bulk="field"]').value, val = root.querySelector('[data-bulk="value"]').value;
          const undos = [...UI.sel].map(i => Store.update("students", i, { [k]: val }, Store.get("students", i).name));
          const n = UI.sel.size; UI.sel.clear(); rerender();
          toast(`${n} students: ${SF[k].label} → ${val || "—"}`, () => undos.forEach(u => u()));
          break;
        }
        case "newstudent": {
          const nums = Store.data.students.map(s => parseInt(s.id, 10)).filter(n => !isNaN(n));
          const nid = String((nums.length ? Math.max(...nums) : 0) + 1).padStart(3, "0");
          const rec = Store.add("students", { id: nid, name: `Student ${nid}`, camp: UI.sf.camp && UI.sf.camp !== "none" ? UI.sf.camp : "", status: "Active", paid: "Unpaid", playing: "", audition: "", forms: "Missing", electives: "Missing", flag: "", notes: "" }, `Student ${nid}`);
          UI.flashId = rec.id; rerender(); openDrawer("students", rec.id); break;
        }
        case "newtask": {
          const rec = Store.add("tasks", { task: "New task", workstream: UI.tf.ws || "Operations", owner: UI.tf.owner || "", consult: "", start: Settings.v.asOf, due: Settings.v.asOf, status: "Not started", milestone: false, notes: "" }, "New task");
          rerender(); openDrawer("tasks", rec.id); setTimeout(() => { const i = root.querySelector('.drawer [data-k="task"]'); i && (i.focus(), i.select()); }, 350); break;
        }
        case "dopt": {
          const { t, id: rid } = UI.drawer, k = el.dataset.k; let val = v;
          if (k === "milestone") val = !!v;
          if (t === "students") setStudent(rid, { [k]: val }); else if (t === "tasks") setTask(rid, { [k]: val });
          renderDrawer(); rerender(); break;
        }
        case "ddelete": {
          const { t, id: rid } = UI.drawer, r = Store.get(t, rid), lab = labelOf(t, r);
          const undo = Store.remove(t, rid, lab); closeAll(); rerender(); toast(`Deleted ${lab}`, undo); break;
        }
        case "exportcsv": exportCSV(el.dataset.t); break;
        case "importcsv": {
          const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".csv,.tsv,.txt";
          inp.onchange = () => { const f = inp.files[0]; if (!f) return; f.text().then(importStudents); }; inp.click(); break;
        }
        case "today": Settings.v.asOf = iso(new Date()); Settings.save(); openSettings(); rerender(); break;
        case "introtoggle": Settings.v.intro = !Settings.v.intro; Settings.save(); el.classList.toggle("on"); break;
        case "replay": closeAll(); playIntro(() => {}); break;
        case "reset": if (confirm("Replace this browser's tracker data with the original FY26 starter data?")) { Store.data = Store.seed(); localStorage.setItem(LS_DATA, JSON.stringify(Store.data)); closeAll(); render(); toast("Starter data restored."); } break;
        case "sbconnect": {
          readSettingsInputs();
          if (!Settings.v.sbUrl || !Settings.v.sbKey) return toast("Add both the project URL and the publishable key.");
          el.disabled = true; el.textContent = "Connecting…";
          Store.connect().then(() => { Settings.save(); closeAll(); render(); toast("Connected to Supabase."); })
            .catch(err => { el.disabled = false; el.textContent = "Connect"; toast("Couldn't connect: " + (err.message || err)); });
          break;
        }
        case "sbdisconnect": Settings.v.sbUrl = ""; Settings.v.sbKey = ""; Settings.save(); if (Store.sb) Store.sb.removeAllChannels(); Store.sb = null; Store.mode = "local"; Store.init().then(() => { closeAll(); render(); toast("Disconnected. Using this browser's copy."); }); break;
        case "airtable": {
          el.disabled = true; const old = el.innerHTML; el.textContent = v === "push" ? "Pushing…" : "Pulling…";
          Store.sb.functions.invoke("airtable-sync", { body: { direction: v } }).then(async ({ data, error }) => {
            el.disabled = false; el.innerHTML = old;
            if (error) return toast("Airtable sync failed: " + error.message);
            const msg = `Last ${v} ${new Date().toLocaleString()}: ${Object.entries(data.counts || {}).map(([k, n]) => `${n} ${k}`).join(", ")}`;
            localStorage.setItem("smc26:airtable", msg); const s = root.querySelector("[data-at-status]"); if (s) s.textContent = msg;
            if (v === "pull") { await Store.connect(); render(); }
            toast(v === "push" ? "Airtable is up to date." : "Pulled changes from Airtable.");
          }); break;
        }
      }
    });
    root.addEventListener("change", e => {
      const el = e.target, a = el.dataset.act, id = el.dataset.id;
      if (el.dataset.bulk === "field") return fillBulkValues();
      if (el.dataset.set) { readSettingsInputs(); if (el.dataset.set === "asOf") rerender(); return; }
      switch (a) {
        case "cell": setStudent(id, { [el.dataset.k]: el.value }); UI.flashId = id; rerender(); break;
        case "tstatus": setTask(id, { status: el.value }); UI.flashId = id; rerender(); break;
        case "sf": UI.sf[el.dataset.k] = el.value; UI.sel.clear(); rerender(); break;
        case "tf": UI.tf[el.dataset.k] = el.value; rerender(); break;
        case "asof": if (el.value) { Settings.v.asOf = el.value; Settings.save(); rerender(); } break;
        case "selone": el.checked ? UI.sel.add(id) : UI.sel.delete(id); el.closest("tr").classList.toggle("sel-row", el.checked); renderBulk(); break;
        case "selall": filteredStudents().forEach(s => el.checked ? UI.sel.add(s.id) : UI.sel.delete(s.id)); rerender(); break;
        case "mval": { const m = Store.get("metrics", id), n = Number(el.value); if (!isNaN(n) && n !== Number(m[el.dataset.k])) { const undo = Store.update("metrics", id, { [el.dataset.k]: n }, m.name); toast(`${m.name}: ${el.dataset.k} → ${n}`, undo); rerender(); } break; }
        case "dfield": {
          const { t, id: rid } = UI.drawer, k = el.dataset.k, r = Store.get(t, rid);
          if (r[k] !== el.value) { Store.update(t, rid, { [k]: el.value }, labelOf(t, r)); rerender(); }
          break;
        }
      }
    });
    let deb;
    root.addEventListener("input", e => {
      const el = e.target, a = el.dataset.act;
      if (a === "sq" || a === "tq") {
        clearTimeout(deb); deb = setTimeout(() => {
          (a === "sq" ? UI.sf : UI.tf).q = el.value; rerender();
          const i = root.querySelector(`[data-act="${a}"]`); i.focus(); i.setSelectionRange(i.value.length, i.value.length);
        }, 140);
      }
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && (UI.drawer || root.querySelector(".modal.show"))) { closeAll(); render(); } });
    // Board drag and drop
    root.addEventListener("dragstart", e => { const c = e.target.closest("[data-drag]"); if (!c) return; e.dataTransfer.setData("text/plain", c.dataset.drag); c.classList.add("dragging"); });
    root.addEventListener("dragend", e => { const c = e.target.closest("[data-drag]"); c && c.classList.remove("dragging"); });
    root.addEventListener("dragover", e => { const col = e.target.closest("[data-drop]"); if (!col) return; e.preventDefault(); root.querySelectorAll(".col.over").forEach(c => c !== col && c.classList.remove("over")); col.classList.add("over"); });
    root.addEventListener("dragleave", e => { const col = e.target.closest("[data-drop]"); if (col && !col.contains(e.relatedTarget)) col.classList.remove("over"); });
    root.addEventListener("drop", e => {
      const col = e.target.closest("[data-drop]"); if (!col) return; e.preventDefault();
      const id = e.dataTransfer.getData("text/plain"), t = Store.get("tasks", id);
      if (t && t.status !== col.dataset.drop) { setTask(id, { status: col.dataset.drop }); UI.flashId = id; }
      rerender();
    });
  }
  function readSettingsInputs() {
    root.querySelectorAll("[data-set]").forEach(i => { Settings.v[i.dataset.set] = i.value.trim(); });
    Settings.save();
  }

  /* ============================== sparkles ============================== */
  function sprite(color) {
    const c = document.createElement("canvas"); c.width = c.height = 32; const g = c.getContext("2d");
    const r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.18, color); r.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = r; g.fillRect(0, 0, 32, 32); return c;
  }
  let SPR;
  const sprites = () => SPR || (SPR = [sprite("rgba(253,130,4,.9)"), sprite("rgba(255,184,102,.9)"), sprite("rgba(255,226,180,.9)")]);

  let heroRAF;
  function heroSparkles() {
    cancelAnimationFrame(heroRAF);
    const cv = root.querySelector(".hero canvas"); if (!cv || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const g = cv.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
    const W = cv.width = cv.offsetWidth * dpr, H = cv.height = cv.offsetHeight * dpr;
    const P = Array.from({ length: 46 }, () => ({ x: Math.random() * W, y: Math.random() * H, vy: (.15 + Math.random() * .4) * dpr, s: (3 + Math.random() * 7) * dpr, ph: Math.random() * 6.28, k: Math.floor(Math.random() * 3) }));
    const loop = () => {
      if (!cv.isConnected) return;
      g.clearRect(0, 0, W, H); g.globalCompositeOperation = "lighter";
      for (const p of P) {
        p.y += p.vy; p.ph += .03; if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; }
        g.globalAlpha = .35 + .35 * Math.sin(p.ph);
        g.drawImage(sprites()[p.k], p.x + Math.sin(p.ph) * 6, p.y, p.s, p.s);
      }
      heroRAF = requestAnimationFrame(loop);
    };
    loop();
  }

  /* ============================== intro ============================== */
  function playIntro(done) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = document.createElement("div"); el.className = "intro";
    // Arcs match the logo: two on each side of the mark, centred on the circle.
    const cx = 249, cy = 115, arc = (r, side) => {
      const s = 42 * Math.PI / 180, b = side < 0 ? Math.PI : 0;
      const p = a => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy - r * Math.sin(a)).toFixed(1)}`;
      return side < 0 ? `M${p(b - s)} A${r} ${r} 0 0 0 ${p(b + s)}` : `M${p(b + s)} A${r} ${r} 0 0 1 ${p(b - s)}`;
    };
    el.innerHTML = `<canvas></canvas><div class="glow"></div><div class="flashlight"></div>
      <div class="stage">
        <svg class="waves" viewBox="0 0 500 230" aria-hidden="true"><g class="beat">
          <circle class="echo e1" cx="${cx}" cy="${cy}" r="96"/><circle class="echo e2" cx="${cx}" cy="${cy}" r="96"/><circle class="echo e3" cx="${cx}" cy="${cy}" r="96"/>
          <path class="arc a1" d="${arc(121, -1)}"/><path class="arc a1" d="${arc(121, 1)}"/>
          <path class="arc a2" d="${arc(153, -1)}"/><path class="arc a2" d="${arc(153, 1)}"/>
          <image class="mark" href="${ASSETS.mark}" x="${cx - 97}" y="${cy - 97}" width="194" height="194"/>
        </g></svg>
        <img class="word" src="${ASSETS.word}" alt="austin soundwaves">
        <div class="kick">Summer Music Camp 2026</div>
      </div><div class="skip">Click to skip</div>`;
    root.appendChild(el);
    const cv = el.querySelector("canvas"), g = cv.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
    let W, H; const size = () => { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; }; size();
    const P = [], t0 = performance.now(); let burst = false, finished = false, raf;
    const spawnFall = n => { for (let i = 0; i < n; i++) P.push({ x: Math.random() * W, y: -20 * dpr, vx: (Math.random() - .5) * .6 * dpr, vy: (1.2 + Math.random() * 3.2) * dpr, s: (4 + Math.random() * 12) * dpr, life: 1, decay: .003 + Math.random() * .004, ph: Math.random() * 6.28, k: Math.floor(Math.random() * 3), drag: 1 }); };
    const spawnBurst = () => {
      const m = el.querySelector(".mark").getBoundingClientRect(), bx = (m.left + m.width / 2) * dpr, by = (m.top + m.height / 2) * dpr;
      for (let i = 0; i < 220; i++) { const a = Math.random() * 6.283, sp = (2 + Math.random() * 11) * dpr; P.push({ x: bx, y: by, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, s: (4 + Math.random() * 14) * dpr, life: 1, decay: .008 + Math.random() * .012, ph: 0, k: Math.floor(Math.random() * 3), drag: .955 }); }
    };
    const frame = now => {
      const t = (now - t0) / 1000;
      if (t < 2.4) spawnFall(t < .4 ? 3 : 7);
      if (!burst && t > 2.15) { burst = true; spawnBurst(); }
      g.clearRect(0, 0, W, H); g.globalCompositeOperation = "lighter";
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i]; p.ph += .12; p.vx *= p.drag; p.vy = p.vy * p.drag + (p.drag < 1 ? .03 * dpr : 0);
        p.x += p.vx + Math.sin(p.ph * .3) * .3; p.y += p.vy; p.life -= p.decay;
        if (p.life <= 0 || p.y > H + 40) { P.splice(i, 1); continue; }
        g.globalAlpha = Math.max(0, p.life) * (.55 + .45 * Math.sin(p.ph));
        g.drawImage(sprites()[p.k], p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
      }
    };
    const finish = () => {
      if (finished) return; finished = true;
      el.classList.add("lift"); done();
      setTimeout(() => { cancelAnimationFrame(raf); el.remove(); removeEventListener("resize", size); }, 1100);
    };
    const loop = now => { frame(now); if (el.isConnected) raf = requestAnimationFrame(loop); };
    if (reduced) setTimeout(finish, 600);
    else { raf = requestAnimationFrame(loop); setTimeout(finish, 3000); }
    el.addEventListener("click", finish);
    addEventListener("resize", size);
  }

  /* ============================== mount ============================== */
  async function mount(target, options) {
    opts = options || {};
    host = typeof target === "string" ? document.querySelector(target) : target;
    if (!document.querySelector("link[data-smc-fonts]")) {
      const l = document.createElement("link"); l.rel = "stylesheet"; l.dataset.smcFonts = "";
      l.href = "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600&family=Source+Sans+3:wght@400;600;700&display=swap";
      document.head.appendChild(l);
    }
    root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    root.innerHTML = `<style>${SMC_CSS}</style>${shell()}`;
    Settings.load(opts);
    bind();
    const showIntro = Settings.v.intro && opts.intro !== false;
    const ready = Store.init();
    if (showIntro) {
      root.querySelector(".smc").style.visibility = "hidden";
      playIntro(async () => { await ready; root.querySelector(".smc").style.visibility = ""; render(); });
    } else { await ready; render(); }
  }

  window.SMCTracker = { mount };
})();
