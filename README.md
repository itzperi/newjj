# Hosur Shed Works

Website for factoryshedquote.com. Hosur Shed Works takes on the project, a contractor from its network builds the shed, and Hosur Shed Works stays the contact until handover. Built with Astro, made for Cloudflare Pages.

**12 pages are ready to launch. 14 more are written but held back** until an engineer or a contractor is confirmed. The plan is in `docs/SEO-PLAN.md`.

## Everyday commands

Run these in this folder.

| Command | What it does |
|---|---|
| `npm install` | First time only |
| `npm run dev` | Preview while you edit. The form cannot save here |
| `npm run check` | Build the site and run every test |
| `npm run drafts` | Build every page, held ones too, into `dist-drafts`. For reading only. **Never publish that folder** |
| `npm run check:drafts` | Build and test the drafts |
| `npm run local` | Preview with a working form and test storage. Needs `wrangler` |

## 1. Your details

They are all in `src/config/site.ts`. Change them there. If one is put back in [BRACKETS], the whole site is hidden from Google again.

- `ga4Id`: leave empty for no tracking

### Releasing a held page

- **Pages an engineer must check:** put the engineer's name and qualification in `engineer`.
- **Town pages:** add the contractor under `contractors`, for example `krishnagiri: { name: 'Company', offers: [] }`.
- **Roofing and fabrication sections:** add `'roofing'` or `'fabrication'` to that contractor's `offers`.

Read the page with `npm run drafts` first. Then `npm run check` adds it to the menus, links and sitemap. Finished sheds go in `src/data/projects.ts`.

## 2. Cloudflare Pages

1. Make a free account at cloudflare.com.
2. In this folder run `npx wrangler login` and allow access in the browser.
3. Run `npm run check`. Everything should pass.
4. Run `npx wrangler pages project create factoryshedquote --production-branch main`
5. Run `npx wrangler pages deploy dist --branch main`

Step 5 puts the site online at a `pages.dev` address, which stays hidden from search engines. Run steps 3 and 5 again after every change. Don't use the drag-and-drop upload, because it leaves out the form.

## 3. Save enquiries (KV)

1. In Cloudflare, open **Storage & Databases**, then **KV**, and create a namespace called `factoryshedquote-leads`.
2. Open your Pages project, then **Settings**, then **Bindings**. Add a KV namespace.
3. Variable name: `LEADS`. Choose the namespace you made.
4. Deploy again.

Enquiries appear in that namespace with names starting `lead:`. Each one is deleted after one year.

## 4. Email enquiries (Resend)

1. Make an account at resend.com and add the domain `factoryshedquote.com`. Add the DNS records it shows you.
2. Create an API key that can only send.
3. In the Pages project, open **Settings**, then **Variables and Secrets**. Add:
   - `RESEND_API_KEY`: the key, saved as a **secret**
   - `LEAD_TO`: the inbox that should get enquiries, `perithefounder@gmail.com`
   - `LEAD_FROM`: for example `Hosur Shed Works <enquiry@factoryshedquote.com>`
4. Deploy again.

Never put the key in a file in this folder.

## 5. The domain

The domain is parked at Hostinger today.

1. In the Pages project, open **Custom domains** and add `factoryshedquote.com`.
2. Follow the steps shown. Cloudflare will ask you to change the nameservers at Hostinger.
3. Add `www.factoryshedquote.com` too, and redirect it to the version without www under **Rules**.

## 6. Test before you tell anyone

- Send one enquiry. Check that it is in KV and in your inbox.
- On a phone, tap Call, WhatsApp and Book a call.

## 7. Google Search Console

1. Go to search.google.com/search-console and add `factoryshedquote.com` as a **Domain**.
2. Add the DNS record it gives you in Cloudflare.
3. Under **Sitemaps**, submit `https://factoryshedquote.com/sitemap.xml`.
4. Do the same at bing.com/webmasters. You can import from Search Console.

## How it behaves

- An enquiry is saved and emailed separately. If one fails the buyer still gets a thank you, and Cloudflare's log shows what broke. If both fail, the buyer sees your phone number.
- One connection can send 5 enquiries an hour. Very fast repeats may slip past, because KV takes a moment to update.
- To add a page, create it in `src/pages`, or in `src/guides` if it must be checked first, and list it in `src/config/pages.ts`.
- Each enquiry email starts with "Call now", "Smaller job" or "Early stage", and shows a guide price, the page and where the buyer came from.
- The drawings on the design page come from `src/data/layouts.ts`.
- If the disk used by npm is full, add `--cache C:/npm-temp` to `npm` and `npx` commands.
- Town pages come from `src/data/towns.ts`. The tests fail if a town page copies too much from another.
