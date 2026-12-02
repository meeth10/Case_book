# The Case File

Independent research site: companies, sectors, cases, valuations (dated, versioned, model attached) and research. Static Astro site; the content is markdown files in this repo, so history lives in git and nothing needs a database or a login.

## Publish something

    npm install
    npm run new -- valuation "Walmart DCF v1"   # also: company | sector | case | research
    # edit the file in src/content/..., set draft: false
    git add -A && git commit -m "Add Walmart DCF v1" && git push   # Vercel rebuilds

Relations use slugs (the filename without `.md`): a valuation's `company: walmart` links to `src/content/companies/walmart.md`, a company's `sector:` links to a sector file. A wrong field fails the build.

## Versioning a thesis

Never edit an old valuation. Write a new file with `version` + 1 and a new as-of `date`; the company page lists them as thesis history, newest first.

## Models

Drop `.xlsx`/`.pdf` files in `public/models/` and set `model: /models/<file>` on the valuation. Keep files small; use Git LFS above ~50 MB.

## Local

    npm run dev

## Updating the site (cheat sheet)

Add something new:

    npm run new -- company "Name"      # or: sector | case | valuation | research
    # open the file it prints, fill it in, change draft: true to draft: false
    git add -A && git commit -m "Add Name" && git push

No terminal? On GitHub, open `src/content/<type>/`, choose Add file, Create new file, name it `something.md`, paste an entry (copy any template from `templates/`), and commit. Vercel rebuilds in about a minute.

Change something: edit the file in `src/content/...` and commit. Hide something: set `draft: true`. Remove it: delete the file.

Add a valuation model: put the `.xlsx` in `public/models/` and set `model: /models/<file>` in the valuation entry.

Contact details: fill `src/lib/site.ts` (LinkedIn, email, phone). They appear on About and in the footer.

Dates: use `dateLabel: "May 2026"` when you only know the month, or `dateLabel: "In progress"` for work still going.

Links inside entries: write them relative to the page, for example `[NVIDIA](../../companies/nvidia/)` from any entry. This works on both GitHub Pages (which serves the site under /Case_book/) and Vercel.
