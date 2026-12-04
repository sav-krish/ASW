/*! Austin Soundwaves SMC Tracker */
(function () {
/* Seed data for FY26 Summer Music Camp. Loaded once into local storage or Supabase. */
const SEED_TASKS = [
  // [task, workstream, owner, consult, start, due, status, notes]
  ["Finalize audition requirements","Auditions","Erika","","2026-03-27","2026-04-03","Done",""],
  ["Prepare audition materials","Auditions","Erika","","2026-03-27","2026-04-03","Done",""],
  ["QA audition system","Auditions","Mary","","2026-03-30","2026-04-03","Done",""],
  ["Send audition instructions","Auditions","Christina","","2026-04-14","2026-04-14","Done",""],
  ["Define electives","Electives","Mary","TAs","2026-04-06","2026-04-21","Done",""],
  ["Send audition reminders (Apr 23)","Auditions","Christina","","2026-04-23","2026-04-23","Done",""],
  ["Initial repertoire selection","Repertoire","Erika","","2026-04-14","2026-04-28","Done",""],
  ["Share repertoire list","Repertoire","Erika","","2026-04-28","2026-04-28","Done",""],
  ["Send audition reminders (Apr 30)","Auditions","Christina","","2026-04-30","2026-04-30","Done",""],
  ["Build elective form","Electives","Sara","","2026-04-21","2026-05-01","Done","Shifted to follow up payment/audition"],
  ["QA elective system","Electives","Sara","","2026-04-27","2026-05-01","Done",""],
  ["Define E&C curriculum","E&C","Mary","","2026-04-20","2026-05-01","In progress",""],
  ["Select E&C music","E&C","Mary","","2026-04-20","2026-05-01","In progress",""],
  ["Plan LUL overflow strategy","Enrollment","Erika","","2026-04-24","2026-05-01","In progress",""],
  ["Collect TA feedback","Repertoire","Erika","TAs","2026-04-28","2026-05-05","In progress","Done for P&P. LUL later."],
  ["Finalize repertoire","Repertoire","Erika","","2026-05-05","2026-05-05","Done","P&P done, LUL later"],
  ["Track audition submissions","Auditions","Christina","Jorge","2026-04-14","2026-05-07","In progress",""],
  ["Auditions due","Auditions","Erika","","2026-05-08","2026-05-08","Milestone",""],
  ["Audition reminder","Auditions","Christina","","2026-05-08","2026-05-08","Done",""],
  ["Score auditions","Auditions","Erika","","2026-04-15","2026-05-11","In progress",""],
  ["Build ensemble placements","Auditions","Erika","TAs","2026-05-01","2026-05-11","In progress",""],
  ["Build chamber groups","Chamber","Erika","","2026-05-01","2026-05-11","In progress",""],
  ["Electives due","Electives","Christina","","2026-05-12","2026-05-12","Milestone",""],
  ["TA adjustments","Repertoire","Mary","TAs","2026-05-05","2026-05-12","In progress","Happy Blues, Tempest"],
  ["Monitor late registrations","Enrollment","Christina","","2026-05-01","2026-05-15","In progress","Cutting off 5/29"],
  ["Track payments","Payments","Mary","Jorge","2026-04-15","2026-05-15","In progress",""],
  ["Identify at-risk accounts","Payments","Christina","","2026-05-08","2026-05-15","Done",""],
  ["Follow up unpaid families","Payments","Christina","Jorge","2026-05-01","2026-05-15","In progress",""],
  ["Payment deadline","Payments","Jorge","","2026-05-15","2026-05-15","Milestone",""],
  ["Finalize placements","Auditions","Erika","","2026-05-12","2026-05-18","In progress",""],
  ["Assign parts","Repertoire","Erika","","2026-05-12","2026-05-18","In progress",""],
  ["Prepare PDFs/materials","Repertoire","Erika","Christina","2026-05-12","2026-05-18","In progress",""],
  ["Distribute repertoire","Repertoire","Christina","Erika","2026-05-18","2026-05-18","In progress",""],
  ["Final payment enforcement","Payments","Christina","Jorge","2026-05-15","2026-05-18","Done",""],
  ["Assign chamber groups","Chamber","Erika","","2026-05-12","2026-05-18","Not started",""],
  ["Assign chamber leads","Chamber","Erika","","2026-05-12","2026-05-18","Not started",""],
  ["Select chamber repertoire","Chamber","Mary","","2026-05-11","2026-05-18","Not started",""],
  ["May 18 distribution alignment","Cross-team","Erika","","2026-05-15","2026-05-18","Done",""],
  ["QA all materials before send","Cross-team","Jorge","","2026-05-15","2026-05-18","Done",""],
  ["Order T-shirts","Operations","Jorge","","2026-05-11","2026-05-18","Done",""],
  ["Communicate initial placements","Auditions","Christina","Erika","2026-05-18","2026-05-18","Not started",""],
  ["Send elective selection email","Electives","Christina","","2026-05-04","2026-05-21","Done","Moving to May 13"],
  ["Assign electives","Electives","Sara","","2026-05-18","2026-05-22","Done",""],
  ["Adjust elective rosters dynamically","Enrollment","Sara","","2026-05-18","2026-05-22","In progress",""],
  ["Follow up missing electives","Electives","Christina","","2026-05-18","2026-05-25","Done",""],
  ["Track elective submissions","Electives","Sara","Christina","2026-05-04","2026-05-26","Done",""],
  ["Finalize lesson plans","Electives","Mary","TAs","2026-05-05","2026-05-29","In progress",""],
  ["Submit materials requests","Electives","Jorge","","2026-05-22","2026-05-29","In progress",""],
  ["Prepare E&C lesson plans","E&C","Mary","","2026-05-15","2026-05-29","In progress",""],
  ["Design drop-off system Govalle","Operations","Hermes","","2026-05-22","2026-06-01","In progress",""],
  ["Design pick-up system Govalle","Operations","Hermes","","2026-05-22","2026-06-01","In progress",""],
  ["Order lanyards","Operations","Hermes","","2026-05-22","2026-06-01","Done",""],
  ["Communicate adjustments/additions","Auditions","Christina","Erika","2026-05-19","2026-06-05","In progress",""],
  ["Print music","Repertoire","Jorge","Sara","2026-05-26","2026-06-05","Done",""],
  ["Assemble folders","Repertoire","Jorge","","2026-05-29","2026-06-05","In progress",""],
  ["Send final family communication","Cross-team","Christina","","2026-06-01","2026-06-05","Done","Quick update sent 6/8"],
  ["Communicate logistics to families","Operations","Christina","","2026-06-01","2026-06-05","In progress","Week 1 6/8, final drop-off Fri/Sun; LUL 6/15"],
  ["Design drop-off system Akins","Operations","Patrick","","2026-06-01","2026-06-08","Not started",""],
  ["Design pick-up system Akins","Operations","Patrick","","2026-06-01","2026-06-08","Not started",""],
  ["Audit forms/waivers","Operations","Hermes","Jorge","2026-05-04","2026-06-08","In progress",""],
  ["Follow up missing forms","Operations","Christina","","2026-05-18","2026-06-08","In progress",""],
  ["Collect allergy plans","Operations","Hermes","","2026-05-25","2026-06-08","In progress",""],
  ["Prep materials","Electives","Jorge","","2026-06-01","2026-06-10","In progress",""],
  ["Assign rooms","Electives","Jorge","","2026-06-01","2026-06-10","In progress",""],
  ["Prepare staff student info (from waivers)","Operations","Hermes","","2026-06-01","2026-06-10","In progress",""],
  ["Finalize site readiness","Operations","Jorge","","2026-06-01","2026-06-10","Done",""],
  ["Emergency/disaster policies & manual prep","Operations","Hermes","","2026-06-01","2026-06-10","Not started",""],
  ["Staff training","Electives","Mary","Jorge","2026-06-11","2026-06-12","In progress",""],
  ["Adjust ensemble/chamber rosters dynamically","Chamber","Erika","","2026-05-18","2026-06-12","In progress",""],
  ["Staff onboarding","Operations","Mary","","2026-06-01","2026-06-12","In progress",""]
].map((r, i) => ({
  id: "t" + String(i + 1).padStart(3, "0"),
  task: r[0], workstream: r[1], owner: r[2], consult: r[3],
  start: r[4], due: r[5], status: r[6], notes: r[7]
}));

/* Metrics. `auto` metrics are calculated live from the student roster. */
const SEED_METRICS = [
  { id: "m01", group: "Enrollment", name: "E&C registrations", deadline: "2026-04-30", unit: "count", owner: "Christina", target: 70, current: 62, auto: "reg_EC" },
  { id: "m02", group: "Enrollment", name: "P&P registrations", deadline: "2026-04-30", unit: "count", owner: "Christina", target: 70, current: 63, auto: "reg_PP" },
  { id: "m03", group: "Enrollment", name: "LUL registrations", deadline: "2026-04-30", unit: "count", owner: "Christina", target: 70, current: 85, auto: "reg_LUL" },
  { id: "m04", group: "Enrollment", name: "All registrations", deadline: "2026-04-30", unit: "count", owner: "Christina", target: 210, current: 210, auto: "reg_ALL" },
  { id: "m05", group: "Repertoire", name: "Initial selection complete", deadline: "2026-04-28", unit: "pct", owner: "Erika", target: 100, current: 100 },
  { id: "m06", group: "Repertoire", name: "Final repertoire locked", deadline: "2026-05-05", unit: "pct", owner: "Erika", target: 100, current: 100 },
  { id: "m07", group: "Repertoire", name: "Music ready for digital distribution", deadline: "2026-05-18", unit: "pct", owner: "Erika", target: 100, current: 50 },
  { id: "m08", group: "Repertoire", name: "Music in folders", deadline: "2026-06-05", unit: "pct", owner: "Erika", target: 100, current: 0 },
  { id: "m09", group: "Auditions", name: "Playing info submitted", deadline: "2026-05-08", unit: "pct", owner: "Erika", target: 85, current: 71, auto: "playing" },
  { id: "m10", group: "Auditions", name: "Auditions scored", deadline: "2026-05-11", unit: "pct", owner: "Erika", target: 85, current: 0 },
  { id: "m11", group: "Auditions", name: "Placement / part status", deadline: "2026-05-15", unit: "pct", owner: "Erika", target: 100, current: 90 },
  { id: "m12", group: "Electives", name: "Selections complete", deadline: "2026-05-22", unit: "pct", owner: "Sara", target: 70, current: 82, auto: "electives" },
  { id: "m13", group: "Electives", name: "Rosters assigned", deadline: "2026-05-29", unit: "pct", owner: "Sara", target: 100, current: 0 },
  { id: "m14", group: "Electives", name: "Lesson plans complete", deadline: "2026-06-05", unit: "pct", owner: "TAs", target: 100, current: 0 },
  { id: "m15", group: "Chamber", name: "Initial grouping recommendations", deadline: "2026-05-22", unit: "pct", owner: "Erika", target: 100, current: 50 },
  { id: "m16", group: "Chamber", name: "Groupings finalized", deadline: "2026-06-05", unit: "pct", owner: "Erika", target: 100, current: 0 },
  { id: "m17", group: "Chamber", name: "TA repertoire options selected", deadline: "2026-06-12", unit: "pct", owner: "TAs", target: 100, current: 0 },
  { id: "m18", group: "Payments", name: "Fully paid", deadline: "2026-05-15", unit: "pct", owner: "Jorge", target: 87, current: 90, auto: "paid_full" },
  { id: "m19", group: "Payments", name: "Partially paid", deadline: "2026-05-15", unit: "pct", owner: "Jorge", target: 20, current: 1, auto: "paid_partial", lower_is_better: true },
  { id: "m20", group: "Payments", name: "Accounts with no payment", deadline: "2026-05-15", unit: "pct", owner: "Jorge", target: 15, current: 9, auto: "paid_none", lower_is_better: true },
  { id: "m21", group: "Student details", name: "Forms / waivers complete", deadline: "2026-05-15", unit: "pct", owner: "Hermes", target: 90, current: 97, auto: "forms" },
  { id: "m22", group: "Student details", name: "Medical alerts reviewed", deadline: "2026-05-29", unit: "pct", owner: "Hermes", target: 90, current: 0 },
  { id: "m23", group: "Student details", name: "Modifications / accommodations", deadline: "2026-06-05", unit: "pct", owner: "Hermes", target: 90, current: 0 },
  { id: "m24", group: "Operations", name: "Drop-off / pick-up logistics finalized", deadline: "2026-05-29", unit: "pct", owner: "Patrick", target: 100, current: 0 },
  { id: "m25", group: "Operations", name: "Volunteer spots filled", deadline: "2026-06-05", unit: "count", owner: "Jorge", target: 12, current: 0 },
  { id: "m26", group: "Operations", name: "Day 1 details communicated", deadline: "2026-06-05", unit: "pct", owner: "Christina", target: 100, current: 0 },
  { id: "m27", group: "Operations", name: "Govalle run-through", deadline: "2026-06-12", unit: "pct", owner: "Patrick", target: 100, current: 0 },
  { id: "m28", group: "Operations", name: "Akins run-through", deadline: "2026-06-19", unit: "pct", owner: "Jorge", target: 100, current: 0 }
];

/* Project charter: who owns each strategy and SOP. Links are placeholders until the team pastes real ones. */
const SEED_CHARTER = [
  { id: "c01", section: "Strategy", item: "Recruitment strategy", kind: "Overview", owner: "Christina", link: "" },
  { id: "c02", section: "Strategy", item: "Curriculum strategy", kind: "Overview", owner: "Erika", link: "" },
  { id: "c03", section: "Strategy", item: "Marketing strategy", kind: "Overview", owner: "Mary T", link: "" },
  { id: "c04", section: "Systems", item: "Registration interface", kind: "Student details", owner: "Erika / Christina", link: "" },
  { id: "c05", section: "Systems", item: "Payment interface", kind: "Current status", owner: "Jorge", link: "" },
  { id: "c06", section: "Procedures", item: "Payments after registration", kind: "SOP", owner: "Jorge", link: "" },
  { id: "c07", section: "Procedures", item: "Repertoire selection", kind: "SOP", owner: "Erika", link: "" },
  { id: "c08", section: "Procedures", item: "Placement auditions", kind: "SOP", owner: "Erika", link: "" },
  { id: "c09", section: "Procedures", item: "Chamber groupings", kind: "SOP", owner: "Erika", link: "" },
  { id: "c10", section: "Procedures", item: "Elective assignments", kind: "SOP", owner: "Sara", link: "" },
  { id: "c11", section: "Procedures", item: "Elective selections", kind: "Form responses", owner: "Sara", link: "" },
  { id: "c12", section: "Procedures", item: "Abandoned registrations", kind: "SOP", owner: "Christina", link: "" },
  { id: "c13", section: "Folders", item: "SMC folder", kind: "Folder", owner: "", link: "" },
  { id: "c14", section: "Folders", item: "Marketing materials", kind: "Folder", owner: "", link: "" },
  { id: "c15", section: "Folders", item: "Enrollment", kind: "Folder", owner: "", link: "" },
  { id: "c16", section: "Folders", item: "Curriculum", kind: "Folder", owner: "", link: "" },
  { id: "c17", section: "Folders", item: "Repertoire", kind: "Folder", owner: "", link: "" },
  { id: "c18", section: "Folders", item: "Intern support tasks", kind: "Folder", owner: "", link: "" }
];

const SMC_CSS = ":host, .smc {\n--orange: #FD8204;\n--orange-deep: #E06F00;\n--orange-soft: #FFF1E3;\n--orange-line: #FFD9B3;\n--ink: #2A2623;\n--grey: #6D6E71;\n--grey-2: #9A9B9E;\n--line: #ECE9E6;\n--paper: #FAF8F6;\n--white: #FFFFFF;\n--green: #2F8F5B;\n--green-soft: #E7F4EC;\n--amber: #B7791F;\n--amber-soft: #FDF3DF;\n--red: #C2412D;\n--red-soft: #FBE9E5;\n--blue: #3A6EA5;\n--blue-soft: #E8F0F8;\n--display: \"Oswald\", \"Bebas Neue\", \"Arial Narrow\", sans-serif;\n--body: \"Source Sans 3\", \"Source Sans Pro\", -apple-system, \"Segoe UI\", Roboto, sans-serif;\n--r: 10px;\n--shadow: 0 1px 2px rgba(42,38,35,.04), 0 6px 24px rgba(42,38,35,.06);\n--ease: cubic-bezier(.2,.8,.2,1);\nall: initial;\ndisplay: block;\nfont-family: var(--body);\ncolor: var(--ink);\nfont-size: 15px;\nline-height: 1.45;\n-webkit-font-smoothing: antialiased;\n}\n*, *::before, *::after { box-sizing: border-box; }\nbutton, input, select, textarea { font: inherit; color: inherit; }\nbutton { cursor: pointer; }\na { color: var(--orange-deep); }\n.smc { background: var(--paper); min-height: 100vh; }\n/* ---------- Top bar ---------- */\n.top {\nposition: sticky; top: 0; z-index: 30;\nbackground: rgba(255,255,255,.94);\nbackdrop-filter: saturate(1.4) blur(10px);\nborder-bottom: 1px solid var(--line);\n}\n.top-in { max-width: 1320px; margin: 0 auto; padding: 10px 28px; display: flex; align-items: center; gap: 28px; }\n.brand { display: flex; align-items: center; gap: 12px; text-decoration: none; flex: none; }\n.brand img.mark { width: 40px; height: 40px; }\n.brand .bt { display: flex; flex-direction: column; line-height: 1.05; }\n.brand .bt img { height: 13px; width: auto; opacity: .95; }\n.brand .bt span { font-family: var(--display); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--orange-deep); margin-top: 4px; }\n.nav { display: flex; gap: 2px; flex: 1; }\n.nav button {\nborder: 0; background: none; padding: 9px 13px; border-radius: 8px;\ncolor: var(--grey); font-size: 15px; position: relative;\ntransition: color .2s, background .2s;\n}\n.nav button:hover { color: var(--ink); background: #F4F2F0; }\n.nav button.on { color: var(--ink); font-weight: 600; }\n.nav button.on::after {\ncontent: \"\"; position: absolute; left: 13px; right: 13px; bottom: -11px; height: 3px;\nbackground: var(--orange); border-radius: 3px 3px 0 0;\n}\n.top-r { display: flex; align-items: center; gap: 10px; }\n.chip-sync { display: inline-flex; align-items: center; gap: 7px; font-size: 13px; color: var(--grey); padding: 6px 10px; border-radius: 999px; background: #F4F2F0; border: 0; }\n.chip-sync i { width: 7px; height: 7px; border-radius: 50%; background: var(--grey-2); }\n.chip-sync.live i { background: var(--green); box-shadow: 0 0 0 3px rgba(47,143,91,.18); }\n.chip-sync.err i { background: var(--red); }\n.asof { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--grey); }\n.asof input { border: 1px solid var(--line); border-radius: 7px; padding: 5px 8px; background: #fff; font-size: 13px; }\n.icon-btn { border: 1px solid var(--line); background: #fff; width: 36px; height: 36px; border-radius: 9px; display: grid; place-items: center; color: var(--grey); }\n.icon-btn:hover { color: var(--ink); border-color: #DDD8D3; }\n.icon-btn svg { width: 18px; height: 18px; }\n.btn {\ndisplay: inline-flex; align-items: center; gap: 8px; border-radius: 8px; padding: 9px 16px;\nborder: 1px solid var(--line); background: #fff; font-weight: 600; font-size: 14px; color: var(--ink);\ntransition: transform .15s var(--ease), box-shadow .2s, background .2s;\n}\n.btn:hover { border-color: #D9D4CF; }\n.btn:active { transform: translateY(1px); }\n.btn.primary { background: var(--orange); border-color: var(--orange); color: #fff; text-transform: uppercase; letter-spacing: .04em; font-family: var(--display); font-weight: 500; font-size: 15px; box-shadow: 0 2px 0 var(--orange-deep); }\n.btn.primary:hover { background: #FF8E17; }\n.btn.ghost { background: transparent; border-color: transparent; color: var(--grey); }\n.btn.ghost:hover { color: var(--ink); background: #F1EEEB; }\n.btn.small { padding: 6px 11px; font-size: 13px; }\n.btn.danger { color: var(--red); }\n.btn svg { width: 16px; height: 16px; }\n/* ---------- Layout ---------- */\n.main { max-width: 1320px; margin: 0 auto; padding: 28px 28px 80px; }\n.view { animation: viewIn .5s var(--ease) both; }\n@keyframes viewIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }\n.head { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; margin-bottom: 22px; flex-wrap: wrap; }\n.h1 { font-family: var(--display); font-weight: 600; font-size: 34px; line-height: 1; text-transform: uppercase; letter-spacing: .01em; margin: 0; }\n.sub { color: var(--grey); margin: 6px 0 0; font-size: 15px; }\n.card { background: #fff; border: 1px solid var(--line); border-radius: var(--r); box-shadow: var(--shadow); }\n.card-h { display: flex; align-items: center; justify-content: space-between; padding: 16px 18px 6px; }\n.card-t { font-family: var(--display); font-size: 17px; text-transform: uppercase; letter-spacing: .04em; font-weight: 500; margin: 0; }\n.card-b { padding: 8px 18px 18px; }\n.muted { color: var(--grey); }\n.small { font-size: 13px; }\n.grid { display: grid; gap: 18px; }\n.stagger > * { animation: rise .6s var(--ease) both; }\n.stagger > *:nth-child(2) { animation-delay: .05s; } .stagger > *:nth-child(3) { animation-delay: .1s; }\n.stagger > *:nth-child(4) { animation-delay: .15s; } .stagger > *:nth-child(5) { animation-delay: .2s; }\n.stagger > *:nth-child(6) { animation-delay: .25s; }\n@keyframes rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }\n/* ---------- Overview hero ---------- */\n.hero {\nposition: relative; overflow: hidden; border-radius: 14px; padding: 34px 34px 30px; margin-bottom: 18px;\nbackground: radial-gradient(1200px 300px at 85% -40%, rgba(253,130,4,.35), transparent 60%), linear-gradient(120deg, #1E1611, #2D2019 60%, #3A2717);\ncolor: #fff;\n}\n.hero canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; opacity: .7; }\n.hero-row { position: relative; display: flex; justify-content: space-between; align-items: flex-end; gap: 30px; flex-wrap: wrap; }\n.hl { display: inline; font-family: var(--display); font-weight: 600; text-transform: uppercase; font-size: 46px; line-height: 1.28; letter-spacing: .005em; background: var(--orange); color: #fff; padding: 0 12px; box-decoration-break: clone; -webkit-box-decoration-break: clone; }\n.hero p { margin: 14px 0 0; color: #E9DDD3; font-size: 16px; max-width: 560px; }\n.hero-stats { display: flex; gap: 30px; }\n.hs b { display: block; font-family: var(--display); font-size: 44px; font-weight: 500; line-height: 1; }\n.hs span { font-size: 13px; color: #D8C8BA; text-transform: uppercase; letter-spacing: .08em; }\n.kpis { grid-template-columns: repeat(4, 1fr); }\n.kpi { padding: 18px; position: relative; overflow: hidden; }\n.kpi .lab { font-size: 13px; color: var(--grey); text-transform: uppercase; letter-spacing: .07em; }\n.kpi .val { font-family: var(--display); font-size: 40px; font-weight: 500; line-height: 1.1; margin-top: 4px; }\n.kpi .val small { font-size: 18px; color: var(--grey); font-weight: 400; }\n.kpi .note { font-size: 13px; color: var(--grey); margin-top: 2px; }\n.kpi .ring { position: absolute; right: 16px; top: 16px; width: 58px; height: 58px; }\n.ring circle { fill: none; stroke-width: 6; }\n.ring .bg { stroke: #F1EEEB; }\n.ring .fg { stroke: var(--orange); stroke-linecap: round; transform: rotate(-90deg); transform-origin: 50% 50%; transition: stroke-dashoffset 1.2s var(--ease); }\n.camps { grid-template-columns: repeat(3, 1fr); }\n.camp { padding: 18px; cursor: pointer; transition: transform .25s var(--ease), box-shadow .25s; }\n.camp:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(42,38,35,.10); }\n.camp-top { display: flex; justify-content: space-between; align-items: baseline; }\n.camp-name { font-family: var(--display); font-size: 21px; text-transform: uppercase; font-weight: 500; }\n.camp-code { font-size: 12px; font-weight: 700; color: var(--orange-deep); background: var(--orange-soft); border-radius: 5px; padding: 2px 7px; letter-spacing: .05em; }\n.camp-big { font-family: var(--display); font-size: 36px; font-weight: 500; margin: 8px 0 2px; }\n.camp-big small { font-size: 16px; color: var(--grey); font-weight: 400; }\n.bar { height: 8px; background: #F1EEEB; border-radius: 99px; overflow: hidden; }\n.bar i { display: block; height: 100%; border-radius: 99px; background: var(--orange); width: 0; transition: width 1s var(--ease); }\n.bar.green i { background: var(--green); } .bar.amber i { background: #E0A43A; } .bar.red i { background: var(--red); }\n.camp-facts { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 14px; }\n.cf { background: var(--paper); border-radius: 8px; padding: 8px; text-align: center; }\n.cf b { display: block; font-size: 18px; font-weight: 700; }\n.cf span { font-size: 11px; color: var(--grey); text-transform: uppercase; letter-spacing: .05em; }\n.cf.warn b { color: var(--red); }\n.two { grid-template-columns: 1.15fr 1fr; }\n.list { list-style: none; margin: 0; padding: 0; }\n.li { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-top: 1px solid var(--line); }\n.li:first-child { border-top: 0; }\n.li .grow { flex: 1; min-width: 0; }\n.li .t { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.li .m { font-size: 13px; color: var(--grey); }\n.check { width: 20px; height: 20px; border-radius: 6px; border: 2px solid #D6D1CC; background: #fff; display: grid; place-items: center; flex: none; transition: all .2s; padding: 0; }\n.check:hover { border-color: var(--orange); }\n.check.on { background: var(--green); border-color: var(--green); }\n.check.on::after { content: \"\"; width: 9px; height: 5px; border: 2px solid #fff; border-top: 0; border-right: 0; transform: rotate(-45deg) translate(1px,-1px); }\n.issue-tabs { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 6px; }\n.ws-row { display: grid; grid-template-columns: 120px 1fr 52px; align-items: center; gap: 12px; padding: 7px 0; }\n.ws-row .n { font-weight: 600; font-size: 14px; }\n.ws-row .p { text-align: right; font-size: 13px; color: var(--grey); font-variant-numeric: tabular-nums; }\n/* ---------- Pills / tags ---------- */\n.pill { display: inline-flex; align-items: center; gap: 6px; border-radius: 999px; padding: 3px 10px; font-size: 12.5px; font-weight: 600; white-space: nowrap; border: 0; line-height: 1.5; }\n.pill::before { content: \"\"; width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: .9; }\n.pill.plain::before { display: none; }\n.p-green { background: var(--green-soft); color: var(--green); }\n.p-amber { background: var(--amber-soft); color: var(--amber); }\n.p-red { background: var(--red-soft); color: var(--red); }\n.p-blue { background: var(--blue-soft); color: var(--blue); }\n.p-grey { background: #F1EEEB; color: var(--grey); }\n.p-orange { background: var(--orange-soft); color: var(--orange-deep); }\n.p-ink { background: var(--ink); color: #fff; }\n.tag { font-size: 11.5px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--grey); background: #F1EEEB; border-radius: 5px; padding: 2px 6px; }\n.tag.live { color: var(--green); background: var(--green-soft); }\n.fchip { border: 1px solid var(--line); background: #fff; border-radius: 999px; padding: 6px 12px; font-size: 13.5px; color: var(--grey); transition: all .15s; }\n.fchip:hover { color: var(--ink); border-color: #D9D4CF; }\n.fchip.on { background: var(--ink); color: #fff; border-color: var(--ink); }\n.fchip .n { opacity: .7; margin-left: 4px; font-variant-numeric: tabular-nums; }\n/* ---------- Toolbars & tables ---------- */\n.toolbar { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-bottom: 14px; }\n.search { position: relative; flex: 0 1 280px; }\n.search input { width: 100%; border: 1px solid var(--line); background: #fff; border-radius: 9px; padding: 9px 12px 9px 34px; font-size: 14px; outline: none; transition: border .2s, box-shadow .2s; }\n.search input:focus { border-color: var(--orange); box-shadow: 0 0 0 3px rgba(253,130,4,.15); }\n.search svg { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); width: 15px; height: 15px; color: var(--grey-2); }\n.sel { border: 1px solid var(--line); background: #fff; border-radius: 9px; padding: 8px 10px; font-size: 14px; color: var(--ink); outline: none; }\n.sel:focus { border-color: var(--orange); }\n.spacer { flex: 1; }\n.count { font-size: 13px; color: var(--grey); }\n.seg { display: inline-flex; background: #EFECE9; border-radius: 9px; padding: 3px; }\n.seg button { border: 0; background: none; padding: 6px 12px; border-radius: 7px; font-size: 13.5px; color: var(--grey); }\n.seg button.on { background: #fff; color: var(--ink); font-weight: 600; box-shadow: 0 1px 2px rgba(0,0,0,.08); }\n.tbl-wrap { overflow: auto; max-height: calc(100vh - 250px); border-radius: var(--r); }\ntable.tbl { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 14px; }\n.tbl th { position: sticky; top: 0; z-index: 2; background: #FBFAF9; text-align: left; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: var(--grey); padding: 11px 12px; border-bottom: 1px solid var(--line); white-space: nowrap; cursor: pointer; user-select: none; }\n.tbl th.nos { cursor: default; }\n.tbl th .ar { opacity: .5; margin-left: 4px; }\n.tbl td { padding: 9px 12px; border-bottom: 1px solid #F3F1EF; vertical-align: middle; }\n.tbl tr { transition: background .15s; }\n.tbl tbody tr:hover { background: #FFFAF4; }\n.tbl tr.sel-row { background: #FFF4E8; }\n.tbl tr.dim td { opacity: .55; }\n.tbl td.id { font-variant-numeric: tabular-nums; font-weight: 600; white-space: nowrap; }\n.tbl .note { max-width: 240px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--grey); font-size: 13px; }\n.cellsel { appearance: none; -webkit-appearance: none; border: 0; border-radius: 999px; padding: 3px 22px 3px 10px; font-size: 12.5px; font-weight: 600; cursor: pointer; background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23999' fill='none' stroke-width='1.5'/%3E%3C/svg%3E\"); background-repeat: no-repeat; background-position: right 8px center; outline: none; }\n.cellsel:focus { box-shadow: 0 0 0 2px var(--orange-line); }\n.cellsel.p-none { background-color: transparent; color: var(--grey-2); font-weight: 400; }\n.flash { animation: flash 1.2s var(--ease); }\n@keyframes flash { 0% { background: #FFE3C2; } 100% { background: transparent; } }\n.cb { width: 16px; height: 16px; accent-color: var(--orange); cursor: pointer; }\n.bulk { position: fixed; left: 50%; bottom: 24px; transform: translate(-50%, 120px); z-index: 40; display: flex; gap: 10px; align-items: center; background: var(--ink); color: #fff; padding: 10px 12px 10px 18px; border-radius: 12px; box-shadow: 0 16px 40px rgba(0,0,0,.25); transition: transform .35s var(--ease); font-size: 14px; }\n.bulk { visibility: hidden; }\n.bulk.show { transform: translate(-50%, 0); visibility: visible; }\n.bulk .sel { background: #3A3430; color: #fff; border-color: #4A433E; }\n.bulk .btn { padding: 7px 12px; }\n/* ---------- Board ---------- */\n.board { display: grid; grid-template-columns: repeat(4, minmax(240px, 1fr)); gap: 14px; align-items: start; }\n.col { background: #F2EFEC; border-radius: 12px; padding: 10px; min-height: 200px; transition: background .2s, box-shadow .2s; }\n.col.over { background: var(--orange-soft); box-shadow: inset 0 0 0 2px var(--orange-line); }\n.col-h { display: flex; justify-content: space-between; align-items: center; padding: 4px 6px 10px; font-family: var(--display); text-transform: uppercase; letter-spacing: .05em; font-size: 15px; }\n.col-h .n { font-family: var(--body); font-size: 12px; color: var(--grey); background: #fff; border-radius: 99px; padding: 1px 8px; }\n.tcard { background: #fff; border-radius: 9px; padding: 10px 12px; margin-bottom: 8px; border: 1px solid var(--line); cursor: grab; transition: transform .2s var(--ease), box-shadow .2s; }\n.tcard:hover { box-shadow: 0 6px 18px rgba(42,38,35,.08); transform: translateY(-1px); }\n.tcard.dragging { opacity: .4; }\n.tcard .t { font-weight: 600; font-size: 14px; margin-bottom: 6px; }\n.tcard .meta { display: flex; justify-content: space-between; align-items: center; font-size: 12.5px; color: var(--grey); gap: 6px; }\n.av { display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; font-size: 11px; font-weight: 700; color: #fff; flex: none; }\n.due.over { color: var(--red); font-weight: 600; }\n.due.soon { color: var(--amber); font-weight: 600; }\n/* ---------- Timeline ---------- */\n.gantt { overflow: auto; max-height: calc(100vh - 230px); }\n.g-grid { position: relative; min-width: 100%; }\n.g-row { display: grid; align-items: center; height: 34px; border-bottom: 1px solid #F4F2F0; }\n.g-row.grp { height: 38px; background: #FBFAF9; position: sticky; z-index: 1; }\n.g-lab { position: sticky; left: 0; z-index: 3; background: #fff; height: 100%; display: flex; align-items: center; gap: 8px; padding: 0 12px; border-right: 1px solid var(--line); font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.g-row.grp .g-lab { background: #FBFAF9; font-family: var(--display); text-transform: uppercase; letter-spacing: .05em; font-size: 14px; }\n.g-track { position: relative; height: 100%; }\n.g-bar { position: absolute; top: 8px; height: 18px; border-radius: 5px; background: var(--orange); cursor: pointer; transition: filter .2s, transform .2s var(--ease); transform-origin: left center; animation: grow .8s var(--ease) both; }\n@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }\n.g-bar:hover { filter: brightness(1.08); }\n.g-bar.done { background: #9BC9AE; } .g-bar.prog { background: var(--orange); } .g-bar.ns { background: #D6D1CC; } .g-bar.late { background: var(--red); }\n.g-ms { position: absolute; top: 9px; width: 14px; height: 14px; background: var(--ink); transform: rotate(45deg); margin-left: -7px; border-radius: 2px; }\n.g-head { position: sticky; top: 0; z-index: 4; background: #fff; border-bottom: 1px solid var(--line); }\n.g-head .g-row { height: 46px; border: 0; }\n.g-days { position: relative; height: 100%; }\n.g-wk { position: absolute; top: 0; bottom: 0; border-left: 1px solid var(--line); padding: 6px 6px 0; font-size: 11.5px; color: var(--grey); white-space: nowrap; }\n.g-wk b { display: block; color: var(--ink); font-size: 12px; }\n.g-vl { position: absolute; top: 0; bottom: 0; width: 1px; background: #F4F2F0; pointer-events: none; }\n.g-today { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--orange); z-index: 2; pointer-events: none; }\n.g-today span { position: absolute; top: 4px; left: 4px; background: var(--orange); color: #fff; font-size: 11px; font-weight: 700; padding: 1px 6px; border-radius: 4px; white-space: nowrap; }\n.legend { display: flex; gap: 14px; font-size: 13px; color: var(--grey); align-items: center; }\n.legend i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-right: 5px; vertical-align: -1px; }\n/* ---------- Metrics ---------- */\n.m-group { margin-bottom: 16px; }\n.m-row { display: grid; grid-template-columns: minmax(220px, 2fr) 110px 100px 170px 1.6fr 110px; gap: 14px; align-items: center; padding: 11px 18px; border-top: 1px solid var(--line); }\n.m-row.h { border-top: 0; font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: var(--grey); font-weight: 600; padding-top: 4px; padding-bottom: 6px; }\n.m-name { font-weight: 600; }\n.m-name .tag { margin-left: 6px; vertical-align: 1px; }\n.num-in { width: 50px; border: 1px solid transparent; background: transparent; border-radius: 6px; padding: 4px 6px; font-variant-numeric: tabular-nums; font-weight: 600; text-align: right; }\n.num-in:hover { border-color: var(--line); background: #fff; }\n.num-in:focus { border-color: var(--orange); background: #fff; outline: none; }\n.m-val { display: flex; align-items: center; gap: 4px; font-variant-numeric: tabular-nums; }\n/* ---------- Hub ---------- */\n.hub { grid-template-columns: 1fr 1fr 1fr; }\n.hub-item { display: flex; align-items: center; gap: 12px; padding: 11px 0; border-top: 1px solid var(--line); }\n.hub-item:first-child { border-top: 0; }\n.hub-ic { width: 34px; height: 34px; border-radius: 9px; background: var(--orange-soft); color: var(--orange-deep); display: grid; place-items: center; flex: none; }\n.hub-ic svg { width: 17px; height: 17px; }\n.log { font-size: 13.5px; }\n.log .li { align-items: flex-start; }\n.log time { color: var(--grey-2); font-size: 12px; white-space: nowrap; }\n/* ---------- Drawer & modal ---------- */\n.scrim { position: fixed; inset: 0; background: rgba(30,22,17,.32); z-index: 50; opacity: 0; pointer-events: none; transition: opacity .3s; }\n.scrim.show { opacity: 1; pointer-events: auto; }\n.drawer { position: fixed; top: 0; right: 0; bottom: 0; width: min(460px, 100vw); background: #fff; z-index: 51; transform: translateX(105%); transition: transform .45s var(--ease); display: flex; flex-direction: column; box-shadow: -20px 0 60px rgba(0,0,0,.15); }\n.drawer.show { transform: none; }\n.dr-h { padding: 22px 24px 14px; border-bottom: 1px solid var(--line); display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }\n.dr-b { padding: 18px 24px; overflow: auto; flex: 1; }\n.dr-f { padding: 14px 24px; border-top: 1px solid var(--line); display: flex; gap: 10px; justify-content: flex-end; }\n.field { margin-bottom: 14px; }\n.field label { display: block; font-size: 12px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--grey); margin-bottom: 6px; }\n.field input, .field select, .field textarea { width: 100%; border: 1px solid var(--line); border-radius: 8px; padding: 9px 11px; font-size: 14.5px; background: #fff; outline: none; transition: border .2s, box-shadow .2s; }\n.field input:focus, .field select:focus, .field textarea:focus { border-color: var(--orange); box-shadow: 0 0 0 3px rgba(253,130,4,.14); }\n.field textarea { min-height: 90px; resize: vertical; }\n.fields2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0 14px; }\n.opt-row { display: flex; gap: 6px; flex-wrap: wrap; }\n.opt { border: 1px solid var(--line); background: #fff; border-radius: 8px; padding: 6px 11px; font-size: 13.5px; }\n.opt.on { background: var(--orange); border-color: var(--orange); color: #fff; font-weight: 600; }\n.modal { position: fixed; left: 50%; top: 50%; width: min(620px, 94vw); max-height: 88vh; overflow: auto; background: #fff; border-radius: 14px; z-index: 51; transform: translate(-50%, -46%) scale(.97); opacity: 0; pointer-events: none; transition: all .35s var(--ease); box-shadow: 0 30px 80px rgba(0,0,0,.25); }\n.modal.show { opacity: 1; transform: translate(-50%, -50%); pointer-events: auto; }\n.sect { padding: 18px 24px; border-top: 1px solid var(--line); }\n.sect h4 { margin: 0 0 4px; font-family: var(--display); text-transform: uppercase; letter-spacing: .04em; font-weight: 500; font-size: 16px; }\n.sect p { margin: 0 0 12px; color: var(--grey); font-size: 14px; }\n.row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }\n.switch { position: relative; width: 38px; height: 22px; background: #D6D1CC; border-radius: 99px; border: 0; transition: background .2s; flex: none; }\n.switch::after { content: \"\"; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; background: #fff; border-radius: 50%; transition: transform .25s var(--ease); }\n.switch.on { background: var(--orange); }\n.switch.on::after { transform: translateX(16px); }\n/* ---------- Toast ---------- */\n.toasts { position: fixed; bottom: 22px; right: 22px; z-index: 60; display: flex; flex-direction: column; gap: 8px; align-items: flex-end; }\n.toast { background: var(--ink); color: #fff; padding: 10px 12px 10px 16px; border-radius: 10px; font-size: 14px; display: flex; gap: 12px; align-items: center; box-shadow: 0 12px 30px rgba(0,0,0,.2); animation: tIn .4s var(--ease) both; }\n.toast.out { animation: tOut .3s ease both; }\n.toast button { background: none; border: 0; color: #FFB866; font-weight: 700; padding: 2px 4px; }\n@keyframes tIn { from { opacity: 0; transform: translateY(10px) scale(.96); } }\n@keyframes tOut { to { opacity: 0; transform: translateY(6px); } }\n.empty { padding: 36px; text-align: center; color: var(--grey); }\n/* ---------- Intro ---------- */\n.intro { position: fixed; inset: 0; z-index: 100; background: radial-gradient(ellipse at 50% 42%, #2B1A0D 0%, #120B06 55%, #070403 100%); display: grid; place-items: center; overflow: hidden; cursor: pointer; transition: transform 1s cubic-bezier(.7,0,.2,1), opacity .6s ease .45s; }\n.intro.lift { transform: translateY(-100%); opacity: .0; }\n.intro canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n.intro .glow { position: absolute; width: 760px; height: 760px; left: 50%; top: 44%; transform: translate(-50%,-50%) scale(.4); border-radius: 50%; background: radial-gradient(circle, rgba(253,130,4,.42), rgba(253,130,4,0) 62%); opacity: 0; animation: glowIn 2.2s var(--ease) .2s forwards; }\n@keyframes glowIn { to { opacity: 1; transform: translate(-50%,-50%) scale(1); } }\n.intro .stage { position: relative; display: flex; flex-direction: column; align-items: center; transform: translateY(-3vh); }\n.intro svg.waves { width: min(520px, 86vw); height: auto; overflow: visible; }\n.intro .arc { fill: none; stroke: var(--orange); stroke-width: 14; stroke-linecap: round; stroke-dasharray: 260; stroke-dashoffset: 260; filter: drop-shadow(0 0 10px rgba(253,130,4,.6)); }\n.intro .arc.a1 { animation: draw .7s var(--ease) .75s forwards; }\n.intro .arc.a2 { animation: draw .7s var(--ease) 1.0s forwards; }\n@keyframes draw { to { stroke-dashoffset: 0; } }\n.intro .mark { transform-box: fill-box; transform-origin: center; opacity: 0; animation: markIn 1.1s cubic-bezier(.2,1.2,.3,1) .25s forwards; }\n@keyframes markIn { 0% { opacity: 0; transform: scale(.5); filter: blur(8px); } 60% { opacity: 1; filter: blur(0); } 100% { opacity: 1; transform: scale(1); } }\n.intro .echo { fill: none; stroke: rgba(253,130,4,.7); stroke-width: 2; transform-box: fill-box; transform-origin: center; opacity: 0; }\n.intro .echo.e1 { animation: echo 1.6s ease-out .9s; } .intro .echo.e2 { animation: echo 1.6s ease-out 1.3s; } .intro .echo.e3 { animation: echo 1.8s ease-out 2.15s; }\n@keyframes echo { 0% { opacity: .9; transform: scale(1); } 100% { opacity: 0; transform: scale(2.6); } }\n.intro .beat { animation: beat .5s cubic-bezier(.3,1.6,.4,1) 2.15s; transform-box: fill-box; transform-origin: center; }\n@keyframes beat { 40% { transform: scale(1.07); } }\n.intro .word { margin-top: 26px; width: min(360px, 70vw); filter: brightness(0) invert(1); opacity: .92; clip-path: inset(0 100% 0 0); animation: wipe 1s var(--ease) 1.35s forwards; }\n@keyframes wipe { to { clip-path: inset(0 0 0 0); } }\n.intro .kick { margin-top: 16px; font-family: var(--display); color: #FFB866; letter-spacing: .42em; text-transform: uppercase; font-size: 14px; opacity: 0; animation: fadeUp .8s var(--ease) 1.9s forwards; padding-left: .42em; }\n@keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }\n.intro .skip { position: absolute; bottom: 26px; right: 30px; color: rgba(255,255,255,.4); font-size: 13px; letter-spacing: .1em; text-transform: uppercase; }\n.intro .flashlight { position: absolute; inset: 0; background: radial-gradient(circle at 50% 44%, rgba(255,200,140,.55), transparent 50%); opacity: 0; animation: downbeat 1.1s ease-out 2.15s; pointer-events: none; }\n@keyframes downbeat { 10% { opacity: 1; } 100% { opacity: 0; } }\n@media (prefers-reduced-motion: reduce) {\n.intro *, .view, .stagger > * { animation-duration: .01s !important; animation-delay: 0s !important; }\n}\n@media (max-width: 1100px) {\n.kpis { grid-template-columns: repeat(2, 1fr); }\n.two, .hub { grid-template-columns: 1fr; }\n.m-row { grid-template-columns: 1.6fr 90px 90px 140px 1fr 100px; }\n.nav button { padding: 9px 9px; }\n.asof { display: none; }\n}\n@media (max-width: 820px) {\n.camps { grid-template-columns: 1fr; }\n.kpi .ring { width: 40px; height: 40px; top: 12px; right: 12px; }\n.kpi .lab { padding-right: 44px; font-size: 12px; }\n.kpi .val { font-size: 32px; }\n.top-in { flex-wrap: wrap; gap: 10px; padding: 10px 16px; }\n.nav { order: 3; flex-basis: 100%; overflow-x: auto; }\n.nav button.on::after { bottom: -4px; }\n.main { padding: 18px 16px 80px; }\n.hl { font-size: 32px; }\n.board { grid-template-columns: repeat(4, 260px); overflow-x: auto; }\n.m-row { grid-template-columns: 1fr 80px 120px 96px; }\n.m-row > :nth-child(2), .m-row > :nth-child(5) { display: none; }\n}\n.main.still *, .main.still { animation: none !important; transition: none !important; }\n/* ===== Refined product styling (overrides) ===== */\n:host, .smc { --display: var(--body); --r: 8px; --shadow: 0 1px 2px rgba(16,24,40,.04); --paper: #F7F7F8; --line: #E6E6E9; --ink: #1F2328; }\n.smc { font-size: 14px; }\n.top { background: #fff; backdrop-filter: none; }\n.top-in { padding: 8px 28px; }\n.brand img.mark { width: 32px; height: 32px; }\n.brand .bt img { height: 11px; }\n.brand .bt span { font-family: var(--body); text-transform: none; letter-spacing: 0; font-size: 12.5px; color: var(--grey); margin-top: 3px; }\n.nav button { font-size: 14px; padding: 8px 12px; }\n.nav button.on { font-weight: 600; }\n.nav button.on::after { bottom: -9px; height: 2px; }\n.btn { font-size: 13.5px; padding: 7px 13px; border-radius: 6px; font-weight: 600; }\n.btn.primary { font-family: var(--body); text-transform: none; letter-spacing: 0; font-size: 13.5px; font-weight: 600; box-shadow: none; }\n.btn.primary:hover { background: var(--orange-deep); border-color: var(--orange-deep); }\n.main { padding-top: 24px; }\n.head { margin-bottom: 18px; }\n.h1 { font-size: 22px; font-weight: 700; text-transform: none; letter-spacing: -.01em; line-height: 1.25; }\n.sub { font-size: 13.5px; margin-top: 4px; }\n.card { border-radius: 8px; }\n.card-h { padding: 14px 16px 4px; }\n.card-b { padding: 6px 16px 16px; }\n.card-t { font-size: 14px; font-weight: 600; text-transform: none; letter-spacing: 0; }\n.kpi { padding: 16px; }\n.kpi .lab { text-transform: none; letter-spacing: 0; font-size: 13px; }\n.kpi .val { font-size: 28px; font-weight: 700; letter-spacing: -.02em; margin: 4px 0 2px; }\n.kpi .val small { font-size: 14px; font-weight: 500; }\n.kpi .bar { margin-top: 12px; height: 4px; }\n.camp { padding: 16px; }\n.camp:hover { transform: none; box-shadow: 0 0 0 1px #D5D5DA; }\n.camp-name { font-size: 15px; font-weight: 600; text-transform: none; }\n.camp-big { font-size: 26px; font-weight: 700; letter-spacing: -.02em; margin: 6px 0 8px; }\n.camp-big small { font-size: 13.5px; font-weight: 500; }\n.camp-code { font-size: 11.5px; letter-spacing: 0; }\n.bar { height: 6px; }\n.cf { padding: 7px 6px; border: 1px solid var(--line); background: #fff; }\n.cf b { font-size: 16px; }\n.cf span { text-transform: none; letter-spacing: 0; font-size: 12px; }\n.cf.warn b { color: var(--ink); }\n.cf.warn { border-color: #F3C9BF; background: #FFF8F6; }\n.tbl { font-size: 13.5px; }\n.tbl th { text-transform: none; letter-spacing: 0; font-size: 12.5px; background: #FAFAFB; padding: 9px 12px; }\n.tbl td { padding: 7px 12px; }\n.tbl tbody tr:hover { background: #FAFAFB; }\n.tbl tr.sel-row { background: #FFF6EC; }\n.tag { text-transform: none; letter-spacing: 0; font-weight: 600; font-size: 12px; padding: 2px 7px; }\n.pill { font-weight: 600; font-size: 12px; padding: 2px 9px; }\n.cellsel { font-size: 12px; }\n.fchip { font-size: 13px; padding: 5px 11px; }\n.col { background: #F0F0F2; border-radius: 8px; }\n.col-h { font-family: var(--body); text-transform: none; letter-spacing: 0; font-size: 13.5px; font-weight: 600; }\n.tcard { border-radius: 6px; }\n.tcard:hover { transform: none; }\n.g-row.grp .g-lab { font-family: var(--body); text-transform: none; letter-spacing: 0; font-size: 13px; font-weight: 600; }\n.sect h4 { font-family: var(--body); text-transform: none; letter-spacing: 0; font-size: 14px; font-weight: 600; }\n.field label { text-transform: none; letter-spacing: 0; font-size: 12.5px; }\n.m-row.h { text-transform: none; letter-spacing: 0; font-size: 12.5px; }\n.opt { border-radius: 6px; font-size: 13px; }\n.stagger > * { animation-duration: .35s; }\n.view { animation-duration: .25s; }\n.summary { display: flex; gap: 22px; flex-wrap: wrap; color: var(--grey); font-size: 13.5px; }\n.summary b { color: var(--ink); font-weight: 600; }\n.summary .warn b { color: var(--red); }\n.num-in { width: 42px; padding: 3px 4px; -moz-appearance: textfield; }\n.num-in::-webkit-outer-spin-button, .num-in::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }\n.m-val { gap: 2px; }\n/* ===== Simplified overview ===== */\n.camp2 { all: unset; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; padding: 18px 18px 20px; background: #fff; border: 1px solid var(--line); border-radius: 8px; cursor: pointer; transition: border-color .2s ease, box-shadow .2s ease; font-family: var(--body); color: var(--ink); }\n.camp2:hover { border-color: #CFCFD4; box-shadow: 0 4px 14px rgba(16,24,40,.06); }\n.camp2:focus-visible { outline: 2px solid var(--orange); outline-offset: 2px; }\n.camp2-name { font-size: 14px; font-weight: 600; color: var(--grey); }\n.camp2-num { font-size: 14px; color: var(--grey); }\n.camp2-num b { font-size: 30px; font-weight: 700; color: var(--ink); letter-spacing: -.02em; margin-right: 4px; font-variant-numeric: tabular-nums; }\n.camp2 .bar { display: block; height: 6px; }\n.two { grid-template-columns: 1fr 1fr; }\n.attn li { list-style: none; }\n.attn-row { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px 10px; margin: 0 -10px; width: calc(100% + 20px); border-radius: 6px; cursor: pointer; font-family: var(--body); font-size: 14px; color: var(--ink); transition: background .15s ease; }\n.attn-row:hover { background: #F6F6F7; }\n.attn-row:hover .chev { transform: translateX(3px); color: var(--ink); }\n.attn-row b { font-weight: 700; }\n.attn li + li .attn-row { border-top: 1px solid var(--line); border-radius: 0; }\n.attn li + li .attn-row:hover { border-radius: 0; }\n.dot { width: 8px; height: 8px; border-radius: 50%; flex: none; }\n.d-red { background: var(--red); } .d-amber { background: #E0A43A; }\n.chev { color: var(--grey-2); font-size: 20px; line-height: 1; transition: transform .2s ease, color .2s ease; }\n/* ===== Motion: quiet, consistent ===== */\n.view { animation: viewIn .32s cubic-bezier(.16,1,.3,1) both; }\n@keyframes viewIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }\n.stagger > * { animation: rise .5s cubic-bezier(.16,1,.3,1) both; }\n@keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }\n.stagger > *:nth-child(2) { animation-delay: .06s; } .stagger > *:nth-child(3) { animation-delay: .12s; }\n.bar i { transition: width 1.1s cubic-bezier(.16,1,.3,1) .15s; }\n.list .li, .attn li { animation: rise .45s cubic-bezier(.16,1,.3,1) both; }\n.list > :nth-child(2) { animation-delay: .04s; } .list > :nth-child(3) { animation-delay: .08s; } .list > :nth-child(4) { animation-delay: .12s; }\n.list > :nth-child(5) { animation-delay: .16s; } .list > :nth-child(6) { animation-delay: .2s; }\n.check { transition: background .2s ease, border-color .2s ease, transform .15s ease; }\n.check:active { transform: scale(.9); }\n.check.on::after { animation: tick .25s ease-out; }\n@keyframes tick { from { opacity: 0; transform: rotate(-45deg) translate(1px,-1px) scale(.4); } }\n.nav button.on::after { animation: underline .3s cubic-bezier(.16,1,.3,1); transform-origin: center; }\n@keyframes underline { from { transform: scaleX(.3); opacity: 0; } }\n.drawer { transition: transform .4s cubic-bezier(.16,1,.3,1); }\n.scrim { transition: opacity .25s ease; }\n.toast { animation: tIn .3s cubic-bezier(.16,1,.3,1) both; }\n.tbl tbody tr { transition: background .12s ease; }\n.btn { transition: background .15s ease, border-color .15s ease, color .15s ease; }\n.btn:active { transform: none; }\n@media (max-width: 900px) { .two { grid-template-columns: 1fr; } }\n.attn-row .grow { flex: 1; min-width: 0; }\n";
const ASSETS = { mark: "data:image/webp;base64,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", word: "data:image/webp;base64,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" };
window.SMC_SEED = { students: [{"id":"001","name":"Student 001","camp":"EC","status":"Volunteer","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"","flag":"","notes":""},{"id":"002","name":"Student 002","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"003","name":"Student 003","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"004","name":"Student 004","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"005","name":"Student 005","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"006","name":"Student 006","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"007","name":"Student 007","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"008","name":"Student 008","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"009","name":"Student 009","camp":"PP","status":"Pending","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"010","name":"Student 010","camp":"LUL","status":"Withdrawn","paid":"Paid","playing":"Missing","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"011","name":"Student 011","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"Reach out","notes":""},{"id":"012","name":"Student 012","camp":"EC","status":"Pending","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"013","name":"Student 013","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"014","name":"Student 014","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"015","name":"Student 015","camp":"EC","status":"Withdrawn","paid":"Unpaid","playing":"","audition":"","forms":"Missing","electives":"Missing","flag":"","notes":""},{"id":"016","name":"Student 016","camp":"","status":"Withdrawn","paid":"Partial 50+","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"017","name":"Student 017","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"018","name":"Student 018","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"019","name":"Student 019","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"020","name":"Student 020","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"021","name":"Student 021","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"022","name":"Student 022","camp":"PP","status":"Withdrawn","paid":"Unpaid","playing":"Complete","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"023","name":"Student 023","camp":"PP","status":"Active","paid":"Unpaid","playing":"Complete","audition":"","forms":"Complete","electives":"Missing","flag":"Reach out","notes":""},{"id":"024","name":"Student 024","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"025","name":"Student 025","camp":"","status":"Withdrawn","paid":"Unpaid","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"026","name":"Student 026","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"027","name":"Student 027","camp":"EC","status":"Pending","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"028","name":"Student 028","camp":"","status":"Withdrawn","paid":"Paid","playing":"","audition":"","forms":"Missing","electives":"Missing","flag":"","notes":""},{"id":"029","name":"Student 029","camp":"","status":"Withdrawn","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"030","name":"Student 030","camp":"EC","status":"Pending","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"031","name":"Student 031","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"032","name":"Student 032","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"033","name":"Student 033","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"034","name":"Student 034","camp":"PP","status":"Active","paid":"Paid","playing":"Missing","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"035","name":"Student 035","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"036","name":"Student 036","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"037","name":"Student 037","camp":"LUL","status":"Withdrawn","paid":"Unpaid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"038","name":"Student 038","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"039","name":"Student 039","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"040","name":"Student 040","camp":"EC","status":"Pending","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"041","name":"Student 041","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"042","name":"Student 042","camp":"LUL","status":"Withdrawn","paid":"Partial <50","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"043","name":"Student 043","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"044","name":"Student 044","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"045","name":"Student 045","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"046","name":"Student 046","camp":"PP","status":"Withdrawn","paid":"Partial 50+","playing":"Complete","audition":"","forms":"Missing","electives":"Missing","flag":"","notes":""},{"id":"047","name":"Student 047","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"048","name":"Student 048","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"049","name":"Student 049","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"050","name":"Student 050","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"Reach out","notes":""},{"id":"051","name":"Student 051","camp":"EC","status":"Pending","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"052","name":"Student 052","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"053","name":"Student 053","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"054","name":"Student 054","camp":"EC","status":"Pending","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"055","name":"Student 055","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"056","name":"Student 056","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"057","name":"Student 057","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"058","name":"Student 058","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"059","name":"Student 059","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"060","name":"Student 060","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"061","name":"Student 061","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"062","name":"Student 062","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"063","name":"Student 063","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"064","name":"Student 064","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"065","name":"Student 065","camp":"LUL","status":"Withdrawn","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"At risk","notes":""},{"id":"066","name":"Student 066","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"067","name":"Student 067","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"068","name":"Student 068","camp":"EC","status":"Withdrawn","paid":"Unpaid","playing":"","audition":"","forms":"Missing","electives":"Missing","flag":"","notes":""},{"id":"069","name":"Student 069","camp":"","status":"Withdrawn","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"070","name":"Student 070","camp":"LUL","status":"Withdrawn","paid":"Unpaid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"071","name":"Student 071","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"072","name":"Student 072","camp":"PP","status":"Active","paid":"Paid","playing":"Missing","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"073","name":"Student 073","camp":"LUL","status":"Withdrawn","paid":"Unpaid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"074","name":"Student 074","camp":"EC","status":"Withdrawn","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"075","name":"Student 075","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"076","name":"Student 076","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"077","name":"Student 077","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"078","name":"Student 078","camp":"LUL","status":"Withdrawn","paid":"Unpaid","playing":"Complete","audition":"Missing","forms":"Missing","electives":"Missing","flag":"","notes":""},{"id":"079","name":"Student 079","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Missing","electives":"Complete","flag":"","notes":""},{"id":"080","name":"Student 080","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"081","name":"Student 081","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"082","name":"Student 082","camp":"LUL","status":"Withdrawn","paid":"Unpaid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"At risk","notes":""},{"id":"083","name":"Student 083","camp":"LUL","status":"Withdrawn","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"At risk","notes":"not coming"},{"id":"084","name":"Student 084","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"085","name":"Student 085","camp":"EC","status":"Active","paid":"Unpaid","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"At risk","notes":""},{"id":"086","name":"Student 086","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"087","name":"Student 087","camp":"EC","status":"Withdrawn","paid":"Unpaid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"Reach out","notes":""},{"id":"088","name":"Student 088","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"089","name":"Student 089","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"090","name":"Student 090","camp":"EC","status":"Pending","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"091","name":"Student 091","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"092","name":"Student 092","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"093","name":"Student 093","camp":"EC","status":"Active","paid":"Partial <50","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"Reach out","notes":""},{"id":"094","name":"Student 094","camp":"PP","status":"Active","paid":"Unpaid","playing":"Missing","audition":"","forms":"","electives":"","flag":"","notes":""},{"id":"095","name":"Student 095","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"096","name":"Student 096","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"097","name":"Student 097","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"098","name":"Student 098","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"099","name":"Student 099","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"100","name":"Student 100","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"Reach out","notes":""},{"id":"101","name":"Student 101","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"102","name":"Student 102","camp":"","status":"Withdrawn","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"103","name":"Student 103","camp":"PP","status":"Withdrawn","paid":"Unpaid","playing":"Complete","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"104","name":"Student 104","camp":"PP","status":"Active","paid":"Partial <50","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"105","name":"Student 105","camp":"LUL","status":"Withdrawn","paid":"Unpaid","playing":"Complete","audition":"Missing","forms":"Missing","electives":"Missing","flag":"At risk","notes":""},{"id":"106","name":"Student 106","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"107","name":"Student 107","camp":"","status":"Withdrawn","paid":"Partial 50+","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"108","name":"Student 108","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"109","name":"Student 109","camp":"EC","status":"Withdrawn","paid":"Unpaid","playing":"","audition":"","forms":"Missing","electives":"Missing","flag":"","notes":""},{"id":"110","name":"Student 110","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"111","name":"Student 111","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"112","name":"Student 112","camp":"","status":"Withdrawn","paid":"Unpaid","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"113","name":"Student 113","camp":"PP","status":"Active","paid":"Partial <50","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"Reach out","notes":""},{"id":"114","name":"Student 114","camp":"EC","status":"Withdrawn","paid":"Unpaid","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"115","name":"Student 115","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"116","name":"Student 116","camp":"","status":"Withdrawn","paid":"Unpaid","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"117","name":"Student 117","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"118","name":"Student 118","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"119","name":"Student 119","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"120","name":"Student 120","camp":"LUL","status":"Withdrawn","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"121","name":"Student 121","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"122","name":"Student 122","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"123","name":"Student 123","camp":"","status":"Withdrawn","paid":"Unpaid","playing":"","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"124","name":"Student 124","camp":"LUL","status":"Withdrawn","paid":"Unpaid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"At risk","notes":""},{"id":"125","name":"Student 125","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"126","name":"Student 126","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"127","name":"Student 127","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"128","name":"Student 128","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"129","name":"Student 129","camp":"PP","status":"Active","paid":"Paid","playing":"Missing","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"130","name":"Student 130","camp":"LUL","status":"Active","paid":"Paid","playing":"Missing","audition":"","forms":"Missing","electives":"Missing","flag":"","notes":""},{"id":"131","name":"Student 131","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"132","name":"Student 132","camp":"LUL","status":"Active","paid":"Unpaid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"133","name":"Student 133","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"134","name":"Student 134","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"135","name":"Student 135","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"136","name":"Student 136","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"137","name":"Student 137","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"138","name":"Student 138","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"139","name":"Student 139","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"140","name":"Student 140","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"141","name":"Student 141","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"142","name":"Student 142","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"143","name":"Student 143","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"144","name":"Student 144","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"145","name":"Student 145","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"146","name":"Student 146","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"147","name":"Student 147","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"148","name":"Student 148","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"149","name":"Student 149","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"150","name":"Student 150","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"151","name":"Student 151","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"152","name":"Student 152","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"153","name":"Student 153","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"154","name":"Student 154","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"155","name":"Student 155","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"156","name":"Student 156","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"157","name":"Student 157","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"158","name":"Student 158","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"159","name":"Student 159","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"160","name":"Student 160","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"161","name":"Student 161","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"162","name":"Student 162","camp":"LUL","status":"Active","paid":"Unpaid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"At risk","notes":"yes, paying on wednesday"},{"id":"163","name":"Student 163","camp":"LUL","status":"Active","paid":"Unpaid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"At risk","notes":""},{"id":"164","name":"Student 164","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"At risk","notes":""},{"id":"165","name":"Student 165","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Complete","flag":"At risk","notes":"yes, instrument at risk"},{"id":"166","name":"Student 166","camp":"LUL","status":"Volunteer","paid":"Paid","playing":"Missing","audition":"","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"167","name":"Student 167","camp":"LUL","status":"Active","paid":"Paid","playing":"Missing","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"168","name":"Student 168","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Missing","electives":"Missing","flag":"","notes":"19.june"},{"id":"169","name":"Student 169","camp":"LUL","status":"Volunteer","paid":"Paid","playing":"Missing","audition":"","forms":"Missing","electives":"Missing","flag":"","notes":""},{"id":"170","name":"Student 170","camp":"LUL","status":"Active","paid":"Unpaid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"171","name":"Student 171","camp":"LUL","status":"Active","paid":"Partial 50+","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"172","name":"Student 172","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"173","name":"Student 173","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"174","name":"Student 174","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"175","name":"Student 175","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"176","name":"Student 176","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"177","name":"Student 177","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"178","name":"Student 178","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"179","name":"Student 179","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"180","name":"Student 180","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"181","name":"Student 181","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"182","name":"Student 182","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"183","name":"Student 183","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"184","name":"Student 184","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"185","name":"Student 185","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"186","name":"Student 186","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"187","name":"Student 187","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"188","name":"Student 188","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"189","name":"Student 189","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"190","name":"Student 190","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"191","name":"Student 191","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"192","name":"Student 192","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"193","name":"Student 193","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"194","name":"Student 194","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"195","name":"Student 195","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Complete","forms":"Complete","electives":"Missing","flag":"","notes":""},{"id":"196","name":"Student 196","camp":"LUL","status":"Active","paid":"Unpaid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Complete","flag":"At risk","notes":""},{"id":"197","name":"Student 197","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"198","name":"Student 198","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"199","name":"Student 199","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"200","name":"Student 200","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"201","name":"Student 201","camp":"LUL","status":"Active","paid":"Unpaid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"At risk","notes":""},{"id":"202","name":"Student 202","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"At risk","notes":"yes, she sent audition via text, intermediate im assuming"},{"id":"203","name":"Student 203","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"At risk","notes":""},{"id":"204","name":"Student 204","camp":"LUL","status":"Active","paid":"Paid","playing":"Complete","audition":"Missing","forms":"Complete","electives":"Missing","flag":"At risk","notes":"yes"},{"id":"205","name":"Student 205","camp":"LUL","status":"Active","paid":"Paid","playing":"Missing","audition":"Missing","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"206","name":"Student 206","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"207","name":"Student 207","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Missing","flag":"At risk","notes":""},{"id":"208","name":"Student 208","camp":"PP","status":"Active","paid":"Paid","playing":"Missing","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"209","name":"Student 209","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"210","name":"Student 210","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"211","name":"Student 211","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"212","name":"Student 212","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""},{"id":"213","name":"Student 213","camp":"PP","status":"Active","paid":"Paid","playing":"Complete","audition":"","forms":"Complete","electives":"Missing","flag":"Reach out","notes":""},{"id":"214","name":"Student 214","camp":"EC","status":"Active","paid":"Paid","playing":"","audition":"","forms":"Complete","electives":"Complete","flag":"","notes":""}] };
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
        <span class="bt"><img src="${ASSETS.word}" alt="austin soundwaves"><span>Camp Tracker</span></span>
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
    const still = !!UI.noAnim;
    main.classList.toggle("still", still);
    if (UI.noAnim) { main.querySelectorAll("[data-w]").forEach(el => el.style.width = el.dataset.w + "%"); main.querySelectorAll("[data-off]").forEach(el => el.style.strokeDashoffset = el.dataset.off); setTimeout(() => main.classList.remove("still"), 50); }
    const ns = root.querySelector(".tbl-wrap, .gantt"); if (ns && ts && UI.noAnim) { ns.scrollTop = ts[0]; ns.scrollLeft = ts[1]; }
    if (UI.noAnim) host.ownerDocument.defaultView.scrollTo(0, y);
    UI.noAnim = false;
    requestAnimationFrame(() => {
      root.querySelectorAll("[data-w]").forEach(el => el.style.width = el.dataset.w + "%");
      if (!still) countUp();
      root.querySelectorAll("[data-off]").forEach(el => el.style.strokeDashoffset = el.dataset.off);
      if (UI.flashId) { root.querySelectorAll(`[data-row="${CSS.escape(UI.flashId)}"]`).forEach(el => el.classList.add("flash")); UI.flashId = null; }
    });
    renderBulk();
    if (UI.drawer) renderDrawer();
  }
  const rerender = () => { UI.noAnim = true; render(); };
  function countUp() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.querySelectorAll("[data-count]").forEach(el => {
      const end = Number(el.dataset.count), t0 = performance.now(), dur = 900;
      const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(end * e); if (k < 1) requestAnimationFrame(step); };
      el.textContent = "0"; requestAnimationFrame(step);
    });
  }

  /* ============================== views ============================== */
  const VIEWS = {};

  VIEWS.overview = () => {
    const st = rosterStats(), T = Store.data.tasks, E = st.E;
    const over = T.filter(isOverdue);
    const target = c => (Store.data.metrics.find(m => m.auto === "reg_" + c) || {}).target || 70;

    const camps = Object.keys(CAMPS).map(c => {
      const n = st.camps[c].enrolled, t = target(c), p = Math.min(100, pct(n, t));
      return `<button class="card camp2" data-act="campgo" data-v="${c}">
        <span class="camp2-name">${CAMPS[c].name}</span>
        <span class="camp2-num"><b data-count="${n}">${n}</b> of ${t} enrolled</span>
        <span class="bar ${p >= 100 ? "green" : ""}"><i data-w="${p}"></i></span>
      </button>`;
    }).join("");

    const items = [
      { n: E.filter(s => s.paid !== "Paid").length, one: "student hasn't fully paid", many: "students haven't fully paid", go: "payments", tone: "red" },
      { n: E.filter(s => s.forms === "Missing").length, one: "student is missing forms", many: "students are missing forms", go: "forms", tone: "red" },
      { n: E.filter(s => s.electives === "Missing").length, one: "student hasn't chosen electives", many: "students haven't chosen electives", go: "electives", tone: "amber" },
      { n: E.filter(s => s.playing === "Missing" || s.audition === "Missing").length, one: "audition is outstanding", many: "auditions are outstanding", go: "auditions", tone: "amber" },
      { n: over.length, one: "task is overdue", many: "tasks are overdue", go: "overdue", tone: "red" }
    ].filter(i => i.n > 0);

    const next = T.filter(t => t.status !== "Done").sort((a, b) => a.due.localeCompare(b.due)).slice(0, 6);

    return `
    <div class="head"><div><h1 class="h1">Overview</h1><p class="sub">${fmtLong(Settings.v.asOf)}</p></div></div>
    <div class="grid camps stagger">${camps}</div>
    <div class="grid two stagger" style="margin-top:18px">
      <div class="card">
        <div class="card-h"><h3 class="card-t">Needs attention</h3></div>
        <div class="card-b"><ul class="list attn">${items.map(i => `
          <li><button class="attn-row" data-act="attn" data-v="${i.go}">
            <span class="dot d-${i.tone}"></span>
            <span class="grow"><b>${i.n}</b> ${i.n === 1 ? i.one : i.many}</span>
            <span class="chev">›</span></button></li>`).join("") || `<div class="empty">Everything is up to date.</div>`}</ul></div>
      </div>
      <div class="card">
        <div class="card-h"><h3 class="card-t">Up next</h3><button class="btn ghost small" data-act="nav" data-v="tasks">All tasks</button></div>
        <div class="card-b"><ul class="list">${next.map(t => `
          <li class="li" data-row="${t.id}">
            <button class="check" data-act="done" data-id="${t.id}" aria-label="Mark done"></button>
            <div class="grow" data-act="open" data-t="tasks" data-id="${t.id}" style="cursor:pointer"><div class="t">${esc(t.task)}</div><div class="m">${esc(t.owner)}</div></div>
            ${dueLabel(t)}
          </li>`).join("") || `<div class="empty">No open tasks.</div>`}</ul></div>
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
      title = `<div><div class="muted small">${r.camp ? CAMPS[r.camp].name : "No camp assigned"}</div><h2 class="h1" style="margin-top:2px">${esc(r.name)}</h2></div>`;
      body = `<div class="field"><label>Name / ID</label><input data-act="dfield" data-k="name" value="${esc(r.name)}"></div>
        ${S_FIELDS.map(f => `<div class="field"><label>${f.label}</label><div class="opt-row">${f.opts.map(o => `<button class="opt ${r[f.k] === o ? "on" : ""}" data-act="dopt" data-k="${f.k}" data-v="${o}">${o ? (f.k === "camp" ? CAMPS[o].short : o) : (f.k === "camp" ? "None" : "N/A")}</button>`).join("")}</div></div>`).join("")}
        <div class="field"><label>Notes</label><textarea data-act="dfield" data-k="notes" placeholder="Calls, promises, context for the team">${esc(r.notes)}</textarea></div>${histHtml}`;
    } else if (t === "tasks") {
      title = `<div><div class="muted small">${esc(r.workstream)}</div><h2 class="h1" style="margin-top:2px">${esc(r.task)}</h2></div>`;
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
      title = `<div><div class="muted small">${esc(r.section)}</div><h2 class="h1" style="margin-top:2px">${esc(r.item)}</h2></div>`;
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
    m.innerHTML = `<div class="dr-h"><div><h2 class="h1">Settings</h2><p class="sub">Stored in this browser.</p></div><button class="icon-btn" data-act="close" aria-label="Close">${ICON.x}</button></div>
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
        case "attn": {
          if (v === "overdue") { Object.assign(UI.tf, { q: "", owner: "", ws: "", status: "overdue", mode: "list" }); UI.view = "tasks"; render(); break; }
          UI.issue = v;
        } // falls through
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
      l.href = "https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700&display=swap";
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

})();
