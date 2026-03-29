# Georgeus PHOTO — Ready-to-host multilingual photography website

This project is a complete Next.js photography portfolio prepared for **English**, **Georgian**, and **Czech**.

It is already branded as **Georgeus PHOTO** and personalized around **Giorgi Skhirtladze**.

## What is already done

- Modern dark premium design
- Mobile-friendly layout
- English / ქართული / Čeština support
- Homepage, portfolio overview, category pages, and contact page
- Portfolio categories:
  - Wildlife
  - Nature
  - Portraits
  - Commercial & Product
- Contact details connected
- Custom domain ready
- Sitemap and robots.txt included
- Production build tested successfully

## Important note before launch

The website is fully functional right now.

However, the gallery visuals are still **premium placeholder artworks**, not your real photographs.
If you want the site to look fully personal, replace the images in:

```text
public/images/portfolio/
```

If you do not replace them yet, the website will still work perfectly.

## Fastest way to publish

If you do **not** want to change any code:

1. Upload this project to GitHub
2. Import the GitHub repository into Vercel
3. Add your domain in Vercel
4. Set the environment variable:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

5. Deploy

That is enough to put the website online.

## Local run

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Production build

```bash
npm run build
npm run start
```

## Project structure

```text
src/
  app/
    [locale]/
      contact/
      portfolio/
        [slug]/
  components/
  data/
  i18n/
    messages/
  lib/
public/
  images/portfolio/
```

## Files you would edit only if you want changes later

### Brand and contact details

```text
src/data/settings.ts
```

### Portfolio titles, summaries, captions

```text
src/data/portfolio.ts
```

### Interface text and translations

```text
src/i18n/messages/en.ts
src/i18n/messages/ka.ts
src/i18n/messages/cs.ts
```

## Hosting on Vercel

### Option 1 — GitHub + Vercel

1. Create a new GitHub repository
2. Upload the full project
3. Go to Vercel
4. Click **Add New Project**
5. Select your GitHub repository
6. Add:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

7. Deploy

### Option 2 — Vercel CLI

```bash
npm i -g vercel
vercel
```

For production:

```bash
vercel --prod
```

## Custom domain setup

1. Open your Vercel project
2. Go to **Settings → Domains**
3. Add your domain
4. Copy the DNS records Vercel shows you
5. Add those DNS records where your domain is registered
6. Wait until verification is complete

## Administration model

This website has a simple administration model:

- You are the administrator
- You control the hosting account
- You control the domain
- You update content by replacing images or editing text files later if needed

No dashboard login is required for the current version.

## Recommendation

For the best final result, the next real upgrade should be:

- replacing placeholders with your own photographs
- optionally adding a contact form later
- optionally adding a CMS later if you want a visual admin panel
