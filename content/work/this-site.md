---
slug: this-site
title: "This site, rebuilt by an agent"
date: "2026-12"
order: 2
kind: ai
summary: "My portfolio hadn't changed since 2021. I gave Claude Code the goal and the old repo, and it did the rebuild. The rules it worked under, and what it got wrong or found on the way, are here."
stack: [Claude Code, Next.js, TypeScript, GitHub Actions]
source: "https://github.com/lawynnj/lawynnj.github.io"
---

## The brief

The request was two short paragraphs: make the portfolio modern, start from my old projects, and show recruiters how I work with AI. One rule mattered more than the design: don't invent anything. No made-up projects, job titles or numbers. Where a fact was missing, the agent had to ask me or leave it out.

## What it found in the old repo

- **One case study loaded 13 MB of photos.** Its three sketches are now under 0.3 MB in total.
- **Analytics wasn’t working.** The published pages were loading Google Analytics with the ID `undefined`. I removed it.
- **Deploys ran on a Travis CI setup from 2021.** GitHub Actions now builds, checks and publishes the site.

## Checks, so I don't have to take its word

An agent will tell you the work is finished. I would rather have a script say so. Every pull request builds the site and then runs [one short check](https://github.com/lawynnj/lawynnj.github.io/blob/master/scripts/check-site.mjs) over the finished pages. It fails if:

- an internal link or image points at nothing,
- a page is missing its title, description or main heading, or an image has no alt text,
- a published image still has metadata embedded in it,
- a case study marked as a draft made it into the build.

The agent tested the check too, by breaking the site on purpose: a deleted image, an untouched photo and a published draft. It caught all three. When something slips through once, the fix is a check, not a reminder to be careful.

## What it got wrong

The first version looked finished on a laptop. On a phone-sized screen the tilted cards on the home page pushed the whole page 24 pixels too wide, and the list of projects skipped a heading level, which matters to people using a screen reader. A browser test at both sizes and an accessibility scan found the two problems before I saw the page.

## What stayed with me

The agent chose the layout, wrote the code and drafted the words. I set the goal, decided which projects it could read and what could be made public, and nothing goes live until I merge it.
