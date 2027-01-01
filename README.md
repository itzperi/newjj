# Hosur Shed Works

Website for factoryshedquote.com. Hosur Shed Works builds factory and warehouse sheds and handles each project to handover. Visitors reach it by Call or WhatsApp only. Built with Astro, hosted on Vercel.

**12 pages are live. 14 more are written but held back** until an engineer or a contractor is confirmed. The plans are in `docs`, which stays on the owner's computer.

## Everyday commands

Run these in this folder.

| Command | What it does |
|---|---|
| `npm install` | First time only |
| `npm run dev` | Preview while you edit. |
| `npm run check` | Build the site and run every test |
| `npm run drafts` | Build every page, held ones too, into `dist-drafts`. For reading only. **Never publish that folder** |
| `npm run check:drafts` | Build and test the drafts |

## 1. Your details

They are all in `src/config/site.ts`. Change them there. If one is put back in [BRACKETS], the whole site is hidden from Google again.

- `ga4Id`: leave empty for no tracking

### Releasing a held page

- **Pages an engineer must check:** put the engineer's name and qualification in `engineer`.
- **Town pages:** add the contractor under `contractors`, for example `krishnagiri: { name: 'Company', offers: [] }`.
- **Roofing and fabrication sections:** add `'roofing'` or `'fabrication'` to that contractor's `offers`.

Read the page with `npm run drafts` first. Then `npm run check` adds it to the menus, links and sitemap. Finished sheds go in `src/data/projects.ts`.

## 2. Hosting (Vercel)

The site is live on Vercel. Build command `npm run build`, output folder `dist`. Never publish `dist-drafts`.

In **Settings**, then **Domains**, make `factoryshedquote.com` the main domain and redirect `www` to it. The page addresses and sitemap use the version without www.

## 3. Enquiries (WhatsApp)

The form checks the answers, then opens WhatsApp with them written out. **The buyer must press Send in WhatsApp.** Nothing is stored on the website, and no key or account is needed. The number is `whatsappBase` in `src/config/site.ts`; each page's WhatsApp message is in `src/config/pages.ts`.

`functions/api/lead.ts` is the earlier Cloudflare version that saved and emailed enquiries. The site does not use it now.

## 4. Test after each change

- On a phone, tap Call, WhatsApp and Get quote.
- Fill the form and check the message that WhatsApp opens.

## 5. Google Search Console

1. Go to search.google.com/search-console and add `factoryshedquote.com` as a **Domain**.
2. Add the DNS record it gives you where your DNS is managed.
3. Under **Sitemaps**, submit `https://factoryshedquote.com/sitemap.xml`.
4. Do the same at bing.com/webmasters. You can import from Search Console.

## How it behaves

- To add a page, create it in `src/pages`, or in `src/guides` if it must be checked first, and list it in `src/config/pages.ts`.
- Each WhatsApp enquiry shows the page it came from, and the site or advert that brought the buyer.
- The drawings on the design page come from `src/data/layouts.ts`.
- If the disk used by npm is full, add `--cache C:/npm-temp` to `npm` and `npx` commands.
- Town pages come from `src/data/towns.ts`. The tests fail if a town page copies too much from another.
