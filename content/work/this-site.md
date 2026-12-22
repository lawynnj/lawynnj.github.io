---
slug: this-site
title: "This site, rebuilt by an agent"
date: "2026-12"
order: 3
kind: ai
summary: "My portfolio hadn't changed since 2021. I gave Claude Code the goal and the old repo, and it did the rebuild. The rules it worked under, and what it got wrong or found on the way, are here."
stack: [Claude Code, Next.js, TypeScript, GitHub Actions]
source: "https://github.com/lawynnj/lawynnj.github.io"
---

## The brief

The request was two short paragraphs: make the portfolio modern, start from my old projects, and show recruiters how I work with AI. One rule mattered more than the design: don't invent anything. No made-up projects, job titles or numbers. Where a fact was missing, the agent had to ask me or leave it out.

## What I decided

The agent wrote the code and drafted the words. These calls were mine:

- **What comes first.** My role, what my team owns and four numbers. I chose the numbers, and the company figures link to public sources.
- **What to take off the first screen.** I removed anything that made it loud, including a project picture that made no sense without context.
- **How it feels.** Quiet colours and no animation.
- **What goes public.** I decided which projects the agent could read and which could appear here. I look at changes on my own machine first, and nothing goes live until I merge it.

## What it found in the old repo

- **One case study loaded 13 MB of photos.** Its three sketches are now under 0.3 MB in total.
- **Analytics wasn’t working.** The published pages were loading Google Analytics with the ID `undefined`. I removed it.
- **Deploys ran on a Travis CI setup from 2021.** GitHub Actions now builds, checks and publishes the site.

## Checks, so I don't have to take its word

An agent will tell you the work is finished. I would rather have a script say so. Every pull request builds the site and then runs two checks. [The first](https://github.com/lawynnj/lawynnj.github.io/blob/master/scripts/check-site.mjs) reads the finished pages and fails if:

- an internal link or image points at nothing,
- a page is missing its title, description or main heading, or an image has no alt text,
- a published image still has metadata embedded in it,
- a case study marked as a draft made it into the build,
- a placeholder is still waiting to be filled in.

[The second](https://github.com/lawynnj/lawynnj.github.io/blob/master/scripts/check-browser.mjs) opens every page in a real browser at three widths, in light and dark mode. It fails on an accessibility problem, or if a page scrolls sideways.

The agent tested the checks too, by breaking the site on purpose: a deleted image, an untouched photo, a published draft, text too faint to read and a box too wide for a phone. They caught all five. When something slips through once, the fix is a check, not a reminder to be careful.

## What it got wrong

The first version looked finished on a laptop. On a phone-sized screen the tilted cards on the home page pushed the whole page 24 pixels too wide, and the list of projects skipped a heading level, which matters to people using a screen reader. A browser test at both sizes and an accessibility scan found the two problems before I saw the page. Those tests are now the second check.

No check caught the other problem, which was taste. That version was bright yellow, in a chunky typeface, with two big playing cards beside the introduction. I found it too showy and asked for something cleaner. Later I asked for the most important facts to come first, because they were buried in sentences.
