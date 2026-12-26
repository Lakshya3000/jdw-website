# Jayash Digital World: website V1

Static site (HTML, CSS, vanilla JS) + Supabase (database, Edge Function) + Resend (email). Hosted on Vercel.

## Structure
- `*.html`: pages (header/footer are repeated in each file, so edit nav changes in all pages)
- `assets/css/styles.css`: design tokens at the top (colours, fonts)
- `assets/js/social-links.js`: **social URLs, YouTube video IDs, contact details**
- `assets/js/products.js`: **all product data**
- `assets/js/catalogue.js`, `product-details.js`: render the product pages
- `assets/js/enquiry.js`: form validation + submission (endpoint/anon key at the top)
- `assets/js/main.js`: menu, social links, video cards
- `supabase/`: migration, Edge Function, `SETUP.md`
- `vercel.json`, `robots.txt`, `sitemap.xml`

## Run locally
Open the folder in VS Code and use the Live Server extension (or `npx serve`).

## Replace before launch
- [ ] `social-links.js`: Instagram, Facebook, YouTube URLs, video IDs, phone, email, address
- [ ] `products.js`: real products, images (`assets/images/`), brochures (`assets/brochures/`)
- [ ] Download the Cybernetyx and MAXHUB images/brochures into assets/ (they are linked from the brands sites now); confirm you may use them
- [ ] About page, brand descriptions, "Why choose JDW" points (only verifiable claims)
- [ ] `assets/images/hero.jpg` (optional) and `assets/images/og-image.jpg` (1200x630 share image)
- [ ] Search all files for `YOUR-DOMAIN.com` and replace with the real domain (canonical, Open Graph, sitemap, robots)
- [ ] Supabase + Resend: follow `supabase/SETUP.md`, then fill in `enquiry.js`

## Deploy
1. Create a GitHub repo, then: `git init`, `git add .`, `git commit -m "JDW website V1"`, `git remote add origin <repo-url>`, `git push -u origin main`.
   (`.env` is git-ignored. Never commit real secrets.)
2. vercel.com -> Add New Project -> import the repo. Framework preset: **Other**. No build command, output directory is the root.
3. Add the Vercel URL / custom domain to the `ALLOWED_ORIGINS` secret (see SETUP.md) and redeploy the function.
4. Submit `https://your-domain/sitemap.xml` in Google Search Console.

## Test checklist
- [ ] Menu works on a phone; no sideways scrolling on any page
- [ ] Each YouTube video plays inside the site on desktop and mobile (no autoplay)
- [ ] Empty/invalid form shows errors; a valid enquiry reaches the database, the inbox and the thank-you page
- [ ] Product filters, details page, brochure download and Request a quote pre-fill work
- [ ] Lighthouse (Chrome DevTools) run on home and products pages

## Known V1 limitations
- Product pages are built by JavaScript, so search engines may index them less well than static pages.
- Failed notification emails are logged, not retried automatically (see SETUP.md).
- Product and video content is edited in code files, as there is no admin dashboard.
