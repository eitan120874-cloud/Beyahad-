-- ============================================================
-- ביחד — סכמת מסד הנתונים ל-Supabase
-- הריצו את כל הקובץ הזה ב-SQL Editor של פרויקט ה-Supabase שלכם.
-- ============================================================

create extension if not exists pgcrypto;

-- זוגות
create table if not exists public.couples (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  start_date date,
  spicy_enabled boolean not null default false,
  created_at timestamptz not null default now()
);

-- בני זוג (עד שניים לזוג)
create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references public.couples(id) on delete cascade,
  name text not null,
  token text not null,
  mood text,
  age_confirmed boolean not null default false,
  created_at timestamptz not null default now()
);

-- תשובות לשאלה היומית
create table if not exists public.daily_answers (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references public.couples(id) on delete cascade,
  member_id uuid not null references public.members(id) on delete cascade,
  day date not null,
  kind text not null default 'daily' check (kind in ('daily', 'spicy')),
  question_idx int not null,
  answer text not null,
  created_at timestamptz not null default now(),
  unique (couple_id, member_id, day, kind)
);

-- לבבות "חשבתי עליך"
create table if not exists public.hearts (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references public.couples(id) on delete cascade,
  from_member uuid not null references public.members(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- פתקים וציורים (ציור נשמר כ-data URL של PNG)
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references public.couples(id) on delete cascade,
  from_member uuid not null references public.members(id) on delete cascade,
  kind text not null check (kind in ('note', 'drawing')),
  body text not null,
  created_at timestamptz not null default now()
);

-- יומן זיכרונות משותף
create table if not exists public.diary_entries (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references public.couples(id) on delete cascade,
  member_id uuid not null references public.members(id) on delete cascade,
  title text not null,
  body text not null default '',
  entry_date date not null default current_date,
  created_at timestamptz not null default now()
);

-- בחירות במשחקים (סודיות עד ששני בני הזוג בחרו)
create table if not exists public.game_picks (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references public.couples(id) on delete cascade,
  member_id uuid not null references public.members(id) on delete cascade,
  game text not null,
  round_key text not null,
  pick text not null,
  created_at timestamptz not null default now(),
  unique (couple_id, member_id, game, round_key)
);

create index if not exists idx_members_couple on public.members(couple_id);
create index if not exists idx_answers_couple_day on public.daily_answers(couple_id, day);
create index if not exists idx_hearts_couple on public.hearts(couple_id, created_at desc);
create index if not exists idx_notes_couple on public.notes(couple_id, created_at desc);
create index if not exists idx_diary_couple on public.diary_entries(couple_id, entry_date desc);
create index if not exists idx_picks_couple on public.game_picks(couple_id, game);

-- ============================================================
-- Row Level Security
-- הערת אבטחה: זהו MVP. ה-policies פתוחות ל-anon כדי שהאתר
-- הסטטי יוכל לעבוד בלי מערכת התחברות. המשמעות: מי שיודע את
-- כתובת הפרויקט וה-anon key (שניהם גלויים בקוד האתר) יכול
-- תיאורטית לקרוא ולכתוב נתונים. ההגנה המעשית היא שקוד הצימוד
-- ומזהי הזוג (UUID) אינם ניתנים לניחוש. לגרסה מסחרית יש
-- לעבור ל-Supabase Auth עם policies לפי משתמש מחובר.
-- ============================================================

alter table public.couples enable row level security;
alter table public.members enable row level security;
alter table public.daily_answers enable row level security;
alter table public.hearts enable row level security;
alter table public.notes enable row level security;
alter table public.diary_entries enable row level security;
alter table public.game_picks enable row level security;

do $$
declare
  t text;
begin
  foreach t in array array['couples','members','daily_answers','hearts','notes','diary_entries','game_picks']
  loop
    execute format('drop policy if exists "anon all" on public.%I', t);
    execute format(
      'create policy "anon all" on public.%I for all to anon, authenticated using (true) with check (true)', t
    );
  end loop;
end $$;
