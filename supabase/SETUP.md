# Supabase + Resend setup

## 1. Create the project
Create a project at supabase.com. Note the **Project ref** (the part before `.supabase.co` in the URL).

## 2. Create the table
Easiest: Dashboard -> SQL Editor -> paste `migrations/20261217000000_create_enquiries.sql` -> Run.
Check Table Editor -> `enquiries` shows a lock/"RLS enabled" badge.

## 3. Set up Resend
1. Create a Resend account and an API key.
2. Production: add and verify your own domain in Resend, then use an address on it for `RESEND_FROM`.
   Without a verified domain, Resend only lets you send test emails to your own account email.

## 4. Install the Supabase CLI and deploy (run in the jdw-website folder)
    supabase login
    supabase link --project-ref YOUR_PROJECT_REF
    supabase secrets set RESEND_API_KEY=re_xxx BUSINESS_EMAIL=you@company.com \
      RESEND_FROM="JDW Website <enquiries@yourdomain.com>" \
      ALLOWED_ORIGINS="http://127.0.0.1:5500,https://your-site.vercel.app" RATE_LIMIT_SALT=some-random-text
    supabase functions deploy submit-enquiry

## 5. Connect the frontend
In `assets/js/enquiry.js` set:
- `ENQUIRY_ENDPOINT` = `https://YOUR_PROJECT_REF.supabase.co/functions/v1/submit-enquiry`
- `SUPABASE_ANON_KEY` = Dashboard -> Project Settings -> API -> **anon / public** key.
Never use the `service_role` key there.

## 6. Test
Submit the form. Expect: redirect to thank-you, a new row in Table Editor, an email in your inbox.
Logs: Dashboard -> Edge Functions -> submit-enquiry -> Logs.

## Failed emails (retry)
Run in the SQL Editor to see enquiries whose email failed:
    select id, customer_name, phone, email_error, created_at from enquiries where email_status = 'failed';
The enquiry is always saved, so you can contact those customers manually. After fixing Resend, you can
reset the status: `update enquiries set email_status = 'pending' where email_status = 'failed';`
(automatic retry is not built in V1).
