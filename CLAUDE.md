# CLAUDE.md — Growth Axis Careers

Growth Axis Careers (https://growthaxiscareers.github.io) is Madan Kumar PC's own guidance site for school students and parents in India. The source of truth is `Future_Pathways_PRD_v2.0.md`, kept one folder above this repository and not committed. This file carries the rules that travel with the code.

## Project notes

- Renamed 21 Dec 2026 (FPC-239): formerly **Future Pathways** at futurepathways.github.io; now **Growth Axis Careers** at https://growthaxiscareers.github.io (GitHub organisation `growthaxiscareers`). A separate `futurepathways` organisation hosts only a forwarding site so old links keep working. Madan's job titles keep the old name ("Future Pathways Head", "Future Pathways counselling"); so do the ISP "Future Pathways" webinar names quoted in posts, the GoatCounter code `futurepathways`, the PRD file name and past reports.

- Astro 7 static site, no framework islands. Plain `.astro` components, vanilla TypeScript in `<script>` tags. Markdown uses Astro's default processor (no rehype plugins).
- Scripts: `npm run dev` (drafts visible with a banner), `npm run build` (what GitHub Actions runs; drafts hidden), `npm run build:drafts` then `npm run preview` (review drafts as a built site), `npm run check` (types), `npm run images` (preview images), `npm run cms` (regenerate `.pages.yml`), `python scripts/make-templates.py` (Word templates).
- Live URL and base path live only in `astro.config.mjs`. Site name, owner, contact email and contact page live in `src/config/site.ts`.
- Content: five collections under `src/content/` (careers, opportunities, courses, countries, universities). Tags are one YAML file each under `src/data/tags/<group>/`; countries under `src/data/countries/`; curated grade lists in `src/data/start.yml`; the Roadmaps tool data in `src/data/roadmaps.yml`. All are edited in Pages CMS.
- Tables ("finders"): `src/data/competitions-2027.json` (rendered by `CompetitionFinder.astro`, schema and helpers in `src/lib/competitions.ts`), `src/data/summer-schools-2027.json` (`SummerSchoolFinder.astro`) and `src/data/summer-abroad-2027.json` (`SummerAbroadFinder.astro`, `src/lib/summerAbroad.ts`; `{ "ref": "<competitions row id>" }` rows reuse a competitions row), and `src/data/entrance-exams-2027.json` (`EntranceExamFinder.astro`, `src/lib/entranceExams.ts`; Class 12 entrance exams and admission rounds, FPC-234: a date with `tentative: true` shows as "Not confirmed yet" and never reaches the Deadlines page, and `elsewhere: true` marks a date another post already lists). A post shows a table through its `finder` field. A date is stored once: for posts with a finder, the table's `deadline` and `key_dates` feed the post's Key dates box, the Deadlines page and the home strip through `src/lib/finders.ts`; rows with their own `post`, or with `dates_elsewhere: true`, are skipped. Every competitions row carries `checked` (the day it was read on the organiser's page) and, for "Through a national round" rows, `india_route` (name and link of the Indian organiser).
- `reports/verification-log.md` records every date check (what page was read, what it said, Confirmed / Changed / Removed / Added / Could not verify); `reports/competitions-and-deadline-audit-2026-12.md` is the summary for Madan. Rule for dates (PRD Competitions, F5): a date goes on the Deadlines page only when it is confirmed on the organiser's own page; "expected" or month-only dates stay in body text with the words "not announced" or "tentative". Deadlines are the IST calendar date (11:59 PM US Eastern on 6 Jan is 7 Jan).
- Build checks live in `src/content.config.ts`: unknown tag or country, wrong tag group, 3 to 8 tags with at least one Subject area tag for published posts, main category must match the folder, `cover_alt` required with a cover image. Drafts only get a console warning for tag counts. `src/lib/roadmaps.ts` checks the roadmap data the same way.
- Listings: the first 12 cards are in the HTML; `src/scripts/listing.ts` builds the rest from `/index.json` with `src/scripts/cards.ts` when a reader filters, pages, searches or taps "Show all". Card styles live in `src/styles/global.css` so both match.
- Search: Pagefind indexes post pages (`data-pagefind-body`); tag names, search words and category names are inside each post page.
- Dates: everything in IST. `src/lib/deadlines.ts` holds the badge rules; `key_dates` on any post feed the Deadlines page.

## Rules

- Time: before any time-of-day reference, run `TZ="Asia/Kolkata" date`. Never guess the time.
- Support page (`/support/`, label "Support site", matching the Razorpay button; Razorpay limits the label length): say "support" or "contribution", never "donate" or "donation", anywhere in the feature. The Razorpay Payment Button ID (`razorpayButtonId`) and the Web3Forms key (`web3formsKey`) in `src/config/site.ts` are public values; never put a key secret in the repo.
- Reader entries (`/share/`): nothing sent through "Share an update" goes on the site unless Madan asks for it, and only after the usual official-page check. A contributor's name is added to `src/data/contributors.json` (name to show, month as YYYY-MM, what they shared) only when their mail says "Credit: yes". Never show an email address.
- Plain, friendly English a Grade 6 student and parent can follow. First person is fine; the site is written by one person. Gloss jargon on first use.
- Nothing specific to one school. Tamil Nadu examples are welcome. No private information in any post, even a draft (the repository is public).
- Every fee, salary, cut-off and deadline is approximate, with a year and an official link.
- Claude drafts content for Madan's review and fact-checks every figure and date against the official source first, noting anything it could not verify (decision 47).
- Verify changes with `npm run build`, then a preview at 360 px wide and at desktop width, before committing. Use `npx astro preview stop` if a stale preview blocks a port.
- Commit from Madan's personal account; push to `main` deploys (GitHub Actions builds and publishes). Always `git pull --rebase origin main` before committing: other sessions and computers push here too. Never force-push or reset main. `deploy.bat` in the repo root does pull, build, commit and push for Madan (17 Dec 2026).
- Monthly deadline audit (agreed 8 Dec 2026): on or about the 1st of each month, recheck every upcoming date within the next three months on the organiser's own page, log it in `reports/verification-log.md`, fix what changed, and note what could not be read. Sites known to block automated readers: UCL, Imperial, McGill, NUS, UWC Dilijan, MAA, NYT, World of 8 Billion, PLURAL+, FAI, Pulitzer Center. Never use a spoofed user agent; mark those "could not verify" and ask Madan to open them.
- Tech stack icons: any programming-language, framework or developer-tool logo comes only from skill-icons (`tandpfun/skill-icons`): `<img src="https://skillicons.dev/icons?i=<ids>&theme=dark&perline=15" alt="Tech stack: …">`. Use only IDs in that repo's Icons List (`py`, `js`, `ts`, `cs`, `cpp`, `tailwind`, …); never invent one. Ship a `theme=dark` and a `theme=light` copy and show the one matching the light/dark toggle. A tool with no ID stays a text tag. UI controls (arrows, search, menu, close) use the site's UI icon set, never skill-icons.
- Badges (status, version, platform) are static SVGs made with `badge-maker` (installed under `C:\Users\madan\node_modules`, ESM-only) and saved into the site, not loaded from shields.io.

## Decisions log (summary)

Decisions 1 to 42 are in PRD v1.5 and still apply unless superseded. New in v2.0:

| # | Decision |
|---|---|
| 43 | Listings render the first 12 cards; the rest load from `/index.json` on demand |
| 44 | The site is Madan's own; all school, campus and programme-team references removed; contact is pcmadankumar@gmail.com and the portfolio contact page; the Tamil Nadu angle stays |
| 45 | Reviewer quick fixes of 18 Oct 2026 applied (overflow, spaces, dates, one search box, labels, aria, new-tab links, jump links, curated Start lists) |
| 46 | Tags with no published post are removed; add a tag when a post needs it |
| 47 | Claude drafts and fact-checks content for Madan's review (supersedes 8 and 32) |
| 48 | 8 Dec 2026: only the organiser's own page is a source for a date; news and listing sites can point to it but not stand in for it (PRD Competitions, rule 6.1) |
| 49 | 8 Dec 2026: the competitions table is the single store of competition dates; the Deadlines page derives from it (add-on PRD, G2) |
| 50 | 8 Dec 2026: no new category or India-entry fields; the existing Subject and "Through a national round" filters are used, with the Indian organiser named in the row (add-on PRD, section 4) |
| 51 | 8 Dec 2026: rows that fail the organiser-page check are dropped and listed in the report; US-only competitions are left out; competitions needing travel to the USA stay with an "in person, USA" note; the competitions post title carries no count; the deadline audit runs monthly |

Road map: Round 1 AI layer and roadmap data fields; Round 2 Batch 1 roles; Round 3 Batch 2 roles, quiz, print; Round 4 glossary, Careers split, NEET and stream-choice posts. See PRD v2.0 Section 22.
