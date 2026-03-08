-- Ejecutar esto en el SQL Editor de Supabase

-- Perfiles de usuarios
create table profiles (
  id uuid references auth.users primary key,
  username text not null,
  created_at timestamp default now()
);
alter table profiles enable row level security;
create policy "Profiles públicos" on profiles for select using (true);
create policy "Crear propio perfil" on profiles for insert with check (auth.uid() = id);

-- Ligas
create table leagues (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  code text unique not null,
  created_by uuid references auth.users,
  status text default 'waiting', -- waiting | active
  manager_count int default 1,
  created_at timestamp default now()
);
alter table leagues enable row level security;
create policy "Ver ligas" on leagues for select using (true);
create policy "Crear liga" on leagues for insert with check (auth.uid() = created_by);
create policy "Actualizar liga" on leagues for update using (true);

-- Miembros de liga
create table league_members (
  id uuid default gen_random_uuid() primary key,
  league_id uuid references leagues on delete cascade,
  user_id uuid references auth.users,
  username text not null,
  budget numeric default 50,
  total_points int default 0,
  created_at timestamp default now(),
  unique(league_id, user_id)
);
alter table league_members enable row level security;
create policy "Ver miembros" on league_members for select using (true);
create policy "Unirse a liga" on league_members for insert with check (auth.uid() = user_id);
create policy "Actualizar miembro" on league_members for update using (true);

-- Plantillas (squads)
create table squads (
  id uuid default gen_random_uuid() primary key,
  league_id uuid references leagues on delete cascade,
  user_id uuid references auth.users,
  player_id int not null,
  player_data jsonb not null,
  created_at timestamp default now()
);
alter table squads enable row level security;
create policy "Ver squads" on squads for select using (true);
create policy "Insertar squad" on squads for insert with check (true);
create policy "Borrar squad" on squads for delete using (true);

-- Subastas
create table auctions (
  id uuid default gen_random_uuid() primary key,
  league_id uuid references leagues on delete cascade,
  seller_id uuid references auth.users,
  seller_name text not null,
  player_id int not null,
  player_data jsonb not null,
  current_bid numeric not null,
  current_bidder_id uuid,
  current_bidder_name text,
  status text default 'active', -- active | closed
  ends_at timestamp not null,
  created_at timestamp default now()
);
alter table auctions enable row level security;
create policy "Ver subastas" on auctions for select using (true);
create policy "Crear subasta" on auctions for insert with check (true);
create policy "Actualizar subasta" on auctions for update using (true);

-- Chat
create table chat_messages (
  id uuid default gen_random_uuid() primary key,
  league_id uuid references leagues on delete cascade,
  user_id uuid references auth.users,
  username text not null,
  text text not null,
  created_at timestamp default now()
);
alter table chat_messages enable row level security;
create policy "Ver chat" on chat_messages for select using (true);
create policy "Enviar mensaje" on chat_messages for insert with check (auth.uid() = user_id);

-- Activar Realtime para chat y subastas
alter publication supabase_realtime add table chat_messages;
alter publication supabase_realtime add table auctions;
