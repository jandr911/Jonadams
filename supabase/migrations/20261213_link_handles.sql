alter table public.links
  add column handle text not null default '',
  add column note text not null default '';
