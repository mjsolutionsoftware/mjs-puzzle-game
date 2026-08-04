// Supabase leaderboard table DDL (run once in Supabase SQL editor):
//
// create table leaderboard (
//   id          uuid primary key default gen_random_uuid(),
//   player_name text not null,
//   avatar      text not null,
//   level       text not null,
//   image       text not null,
//   score       integer not null,
//   time        integer not null,   -- seconds remaining
//   speed       numeric not null,   -- speedMultiplier used
//   created_at  timestamptz default now()
// );
//
// create index on leaderboard (score desc);

export {};
