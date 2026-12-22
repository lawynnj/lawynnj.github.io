# lawynnj.github.io

My portfolio: https://lawynnj.github.io

Next.js, exported to static files and published to GitHub Pages. The site was rebuilt with Claude Code. [The case study](content/work/this-site.md) covers the brief, what it found and how the result is checked.

## Run it

```sh
npm install
npm run dev        # http://localhost:3000, drafts included
npm run build      # static site in out/
npm run check      # broken links, missing alt text, image metadata, published drafts
npm run typecheck
npm run check:browser  # accessibility and sideways scrolling, in a real browser
```

`check` and `check:browser` test the built site, so run `npm run build` first. `check:browser` also needs `npx playwright install chromium` once.

## Add a case study

Add a Markdown file to `content/work/` and copy the front matter from an existing one. `kind: ai` puts it on the home page, and `kind: earlier` lists it only on the Work page. With `draft: true` it shows in `npm run dev` and is left out of the build. `demo` adds a link, and `demoLabel` sets its text ("Try it" by default).

A useful case study says what the problem was, what I asked the model to do and what I kept for myself, how I knew the output was good, and what went wrong.

## Publishing

`.github/workflows/site.yml` builds and checks every pull request. A push to `master` also publishes the result to the `gh-pages` branch.
