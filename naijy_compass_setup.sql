-- ============================================================
-- Naijy: Founder's Compass setup (run ONCE; safe to run again)
-- Supabase > SQL Editor > New query > paste all > Run.
--
-- Who can see the Compass: you (digvessel@gmail.com) and any
-- sub-admin you approve. This is enforced by the database itself,
-- so nobody else can read it, even if they find the page.
--
-- To approve a sub-admin later, use the Compass page (Viewers tab)
-- or run:  insert into compass_viewers (email) values ('name@example.com');
-- Needs the function is_naijy_admin() from the earlier security fix.
-- ============================================================

create table if not exists compass_viewers (
  email    text primary key,
  added_at timestamptz default now()
);

create table if not exists compass_items (
  id         uuid primary key default gen_random_uuid(),
  due_date   date,
  milestone  text not null,
  title      text not null,
  notes      text,
  status     text not null default 'todo' check (status in ('todo','doing','done')),
  created_at timestamptz default now()
);

create table if not exists compass_money (
  id              uuid primary key default gen_random_uuid(),
  stream          text not null,
  stage           int  not null check (stage between 1 and 4),
  starts_at_users int  not null default 0,
  status          text not null default 'off' check (status in ('off','on')),
  note            text
);

alter table compass_viewers enable row level security;
alter table compass_items   enable row level security;
alter table compass_money   enable row level security;

-- Is the signed-in person the founder or an approved sub-admin?
create or replace function is_compass_viewer()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select coalesce(is_naijy_admin(), false)
      or exists (
           select 1 from compass_viewers v
           where lower(v.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
         );
$$;
grant execute on function is_compass_viewer() to anon, authenticated;

-- compass_viewers: founder only
drop policy if exists "cv_select_admin" on compass_viewers;
create policy "cv_select_admin" on compass_viewers for select to public using (is_naijy_admin());
drop policy if exists "cv_insert_admin" on compass_viewers;
create policy "cv_insert_admin" on compass_viewers for insert to public with check (is_naijy_admin());
drop policy if exists "cv_delete_admin" on compass_viewers;
create policy "cv_delete_admin" on compass_viewers for delete to public using (is_naijy_admin());

-- compass_items: viewers read, founder changes
drop policy if exists "ci_select_viewers" on compass_items;
create policy "ci_select_viewers" on compass_items for select to public using (is_compass_viewer());
drop policy if exists "ci_insert_admin" on compass_items;
create policy "ci_insert_admin" on compass_items for insert to public with check (is_naijy_admin());
drop policy if exists "ci_update_admin" on compass_items;
create policy "ci_update_admin" on compass_items for update to public using (is_naijy_admin()) with check (is_naijy_admin());
drop policy if exists "ci_delete_admin" on compass_items;
create policy "ci_delete_admin" on compass_items for delete to public using (is_naijy_admin());

-- compass_money: viewers read, founder changes
drop policy if exists "cm_select_viewers" on compass_money;
create policy "cm_select_viewers" on compass_money for select to public using (is_compass_viewer());
drop policy if exists "cm_insert_admin" on compass_money;
create policy "cm_insert_admin" on compass_money for insert to public with check (is_naijy_admin());
drop policy if exists "cm_update_admin" on compass_money;
create policy "cm_update_admin" on compass_money for update to public using (is_naijy_admin()) with check (is_naijy_admin());
drop policy if exists "cm_delete_admin" on compass_money;
create policy "cm_delete_admin" on compass_money for delete to public using (is_naijy_admin());

-- Starter roadmap (only added if the table is empty). Edit freely on the Compass page.
do $$
begin
  if not exists (select 1 from compass_items) then
    insert into compass_items (due_date, milestone, title, notes, status) values
    ('2026-12-29','Go live','Upload the latest Naijy update files to GitHub','index.html, naijy-nav.js, featured-sites.js, the new helper, workspace and compass files, netlify.toml and the logo images.','doing'),
    ('2026-12-29','Go live','Run this setup file in Supabase','Creates the Compass tables.','doing'),
    ('2026-12-30','Go live','Test the Talk to Naijy form, the helper, My Workspace and the share buttons on a phone','Fill the form yourself, then delete your test row in site_messages.','todo'),
    ('2026-12-30','First 100 users','Make ElectConnect show only approved reports before promoting it','Right now every fraud report appears publicly at once. Ask Claude: moderate.','todo'),
    ('2027-01-02','First 100 users','Week 1 target: 20 people','10 personal WhatsApp messages a day. Ask 3 group admins for permission to post.','todo'),
    ('2027-01-05','First 100 users','Week 2 target: 50 people in total','Post in groups that said yes. Send the campus message. Print posters.','todo'),
    ('2027-01-12','First 100 users','Week 3 target: 80 people in total','Contact election observer groups and journalists.','todo'),
    ('2027-01-16','First 100 users','Presidential and National Assembly elections; target 100 people','Confirm the date on inecnigeria.org. Keep every message neutral.','todo'),
    ('2027-02-06','First 100 users','Governorship and State Assembly elections; second wave','Confirm the date on inecnigeria.org. Then shift to GomentWatch: hold winners to their promises.','todo'),
    ('2027-01-05','Safety','Download a backup of the main tables from Supabase','The free plan keeps no backups. Repeat every month.','todo'),
    ('2027-01-08','Safety','Approve your two sub-admins as Compass viewers','Use the Viewers tab on this page.','todo'),
    ('2027-01-20','Money','Check the member count; at 100 members open partner logo and sponsor slots','See the Money Stage tab.','todo'),
    ('2027-03-31','Money','At 1,000 members: build boosted listings and seller plans','Money Stage 3.','todo'),
    ('2027-01-25','Quality','Review the 65 template platforms and tailor the wording','Start with WifeyMet, JJCstory, HideIt, NGOHub.','todo');
  end if;

  if not exists (select 1 from compass_money) then
    insert into compass_money (stream, stage, starts_at_users, status, note) values
    ('Partner logo slots', 2, 100, 'off', 'Organisations place their logo on the homepage.'),
    ('Sponsored platform sections', 2, 100, 'off', 'A sponsor name on one platform for a set time.'),
    ('Boosted listings', 3, 1000, 'off', 'Sellers pay to be shown first. First listing free.'),
    ('Seller plans', 3, 1000, 'off', 'More listings and a trusted-seller badge for businesses.'),
    ('Protected payments fee', 4, 10000, 'off', 'Small fee only when a protected deal completes.'),
    ('Organisation dashboards', 4, 10000, 'off', 'Dashboards for governments, NGOs and companies.');
  end if;
end $$;
