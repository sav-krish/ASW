-- SMC Tracker schema. Run once in the Supabase SQL editor (or `supabase db push`).

create table if not exists public.students (
  id text primary key,
  name text not null,
  camp text not null default '' check (camp in ('', 'EC', 'PP', 'LUL')),
  status text not null default 'Active' check (status in ('Active', 'Pending', 'Withdrawn', 'Volunteer')),
  paid text not null default 'Unpaid' check (paid in ('Paid', 'Partial 50+', 'Partial <50', 'Unpaid')),
  playing text not null default '' check (playing in ('', 'Complete', 'Missing')),
  audition text not null default '' check (audition in ('', 'Complete', 'Missing')),
  forms text not null default '' check (forms in ('', 'Complete', 'Missing')),
  electives text not null default '' check (electives in ('', 'Complete', 'Missing')),
  flag text not null default '' check (flag in ('', 'Reach out', 'At risk')),
  notes text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id text primary key,
  task text not null,
  workstream text not null default '',
  owner text not null default '',
  consult text not null default '',
  start date,
  due date,
  status text not null default 'Not started' check (status in ('Not started', 'In progress', 'Blocked', 'Done')),
  milestone boolean not null default false,
  notes text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.metrics (
  id text primary key,
  "group" text not null,
  name text not null,
  deadline date,
  unit text not null default 'pct' check (unit in ('pct', 'count')),
  owner text not null default '',
  target numeric not null default 0,
  current numeric not null default 0,
  auto text,                              -- set = calculated live from students
  lower_is_better boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.charter (
  id text primary key,
  section text not null,
  item text not null,
  kind text not null default '',
  owner text not null default '',
  link text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.activity (
  id text primary key,
  at timestamptz not null default now(),
  who text not null default 'Staff',
  entity text not null,
  ref text not null,
  label text not null default '',
  field text not null,
  from_value text not null default '',
  to_value text not null default ''
);
create index if not exists activity_at_idx on public.activity (at desc);

-- Real-time updates for everyone who has the tracker open.
alter publication supabase_realtime add table public.students, public.tasks, public.metrics, public.charter, public.activity;

-- ACCESS
-- The mockup has no login, so these policies let anyone holding the publishable key read and write.
-- Before entering real student information, add Supabase Auth and replace `to anon, authenticated`
-- with `to authenticated` (see README, "Before real student data").
alter table public.students enable row level security;
alter table public.tasks    enable row level security;
alter table public.metrics  enable row level security;
alter table public.charter  enable row level security;
alter table public.activity enable row level security;

do $$
declare t text;
begin
  foreach t in array array['students', 'tasks', 'metrics', 'charter', 'activity'] loop
    execute format('drop policy if exists "staff full access" on public.%I', t);
    execute format('create policy "staff full access" on public.%I for all to anon, authenticated using (true) with check (true)', t);
  end loop;
end $$;
