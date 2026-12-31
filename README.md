# aryanranjan.com

Next.js (App Router), React, TypeScript and custom CSS.

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build

## Deploy
Push to the Git repository linked to Vercel. Region is set to Mumbai (`bom1`).
Before replacing the live site, copy over any redirects, headers, analytics or
verification tags from the current project if needed.

## Edit
- Text, roles and logos list: `app/content.json` (headings and intro are in `app/page.tsx`)
- Styles: `app/globals.css`
- Logos used on the site: `public/logos/` (WebP + SVG); originals as supplied: `logos-original/`
- Resume: `public/Aryan_Ranjan_Resume.pdf` (download) and `public/resume-page-1-v2.webp` (preview & print). Replace both.
- `standalone/portfolio.html` is a single-file offline copy that opens without a server.
