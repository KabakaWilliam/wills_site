# William Lugoloobi — personal site

The homepage content shared by the research and news sections lives in
`lib/site-content.ts`. Add a paper there once; the research list and future
content tooling can consume the same typed record.

## Previewing and publishing

Start from the latest `origin/main` on a fresh `codex/<topic>` branch. Run
`node --test design/*.test.mjs` and `pnpm exec next build --webpack` before
opening a draft pull request. Check the Vercel preview for that commit on
mobile and desktop. Push any revisions to the same branch.

When satisfied, mark the PR ready and merge it on GitHub. Vercel deploys
`main` to production. Check the live page after deployment.

## Keeping the CV current

The [CV workflow](.github/workflows/sync-cv.yml) checks the website edition
of the Overleaf project hourly at :17 UTC. Keep drafts in a separate project:
any saved revision that compiles and passes validation can be published.
Only the PDF goes into Git history. The homepage research list is curated
separately in `lib/site-content.ts`.

1. Set the repository Actions secrets `OVERLEAF_PROJECT_ID` (the project ID
   from its URL) and `OVERLEAF_GIT_TOKEN` (from Overleaf account settings).
   The token covers the entire account. Never commit it or put it in a URL.
2. Run **Actions → Sync Overleaf CV → Run workflow** on main to check setup.
   A missing token skips publication. Renew expired tokens in GitHub secrets.
3. Check `/cv` after deployment. It points to `public/William_Gitta_Lugoloobi_CV.pdf`
   unless `CV_PDF_URL` overrides it. A failed build leaves the previous PDF intact.

The compiler expects `cv.tex` at the project root and uses pdfLaTeX with
shell escape disabled. Unchanged revisions skip compilation. If GitHub pauses
the schedule after prolonged repository inactivity, re-enable it in Actions.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

The homepage uses system reading fonts. Fonts used elsewhere are self-hosted in
`public/fonts/`, with their licenses, so builds do not depend on Google Fonts.

## Interaction analytics

Game and meadow interactions are sent to the
[GoatCounter dashboard](https://willgitta.goatcounter.com/); Vercel continues to
handle page views. See [the analytics notes](design/analytics.md) for event
definitions, privacy choices, and testing instructions.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
