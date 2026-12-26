-- Enquiries submitted from the website contact form.
create table public.enquiries (
  id            uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 2 and 100),
  phone         text not null check (char_length(phone) between 7 and 20),
  email         text check (email is null or char_length(email) <= 150),
  company_name  text check (company_name is null or char_length(company_name) <= 150),
  brand_name    text check (brand_name is null or char_length(brand_name) <= 100),
  product_name  text check (product_name is null or char_length(product_name) <= 150),
  message       text check (message is null or char_length(message) <= 1000),
  status        text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at    timestamptz not null default now(),

  -- Extra columns beyond your list (used by the backend only):
  ip_hash       text,                                   -- hashed IP, for rate limiting (raw IP is never stored)
  email_status  text not null default 'pending'
                check (email_status in ('pending', 'sent', 'failed')),
  email_error   text                                    -- why the notification email failed, for retrying
);

create index enquiries_ip_hash_created_at_idx on public.enquiries (ip_hash, created_at);

-- Row Level Security: ON, with NO policies = the public (anon) key can neither read nor write.
-- Only the Edge Function (service-role key) and you in the Supabase dashboard can access rows.
alter table public.enquiries enable row level security;
revoke all on table public.enquiries from anon, authenticated;
