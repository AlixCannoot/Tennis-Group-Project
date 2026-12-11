# Decision: analytics
written by Alix, Gitte

Whether the site measures how it is used, and with which tool. Its reader comes later, with one
question: can I change this, and what happens if I do? The starter's
analytics are off until `NEXT_PUBLIC_ANALYTICS` names a tool; see `src/lib/analytics.ts`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write in one sentence what had to be decided. Add the need or the requirement behind
it, and what you want the numbers to tell you.

**Example:** Do we measure how the site is used, and with which tool? The library wants to know how
many people who open an event's page go on to reserve a seat (requirement R1).

</td></tr></table>

- **The question:** Should we measure how visitors use the Tennis Club Grand Slam website, and with which analytics tool? 
- **The need or requirement behind it:** The club wants to see how many players visit the home page and browse the tennis courts overview (`/courts`) so we know whether players actually reach the court booking pages.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. One of them is the simplest thing, which is the first row here. The other usual options
for analytics are Vercel Web Analytics, which the starter can switch on, and Matomo, only if someone
already hosts it for you. Add a row for each further option.

**Example:** No analytics: it costs nothing and collects nothing, but we cannot see whether anyone
opens an event's page.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| **No analytics** | Complete privacy with zero tracking and no setup work, but no insight into how many visitors view our courts or drop off before booking. | Free (EUR 0) and zero maintenance time, at the cost of having no usage data at all. |
| **Vercel Web Analytics** | Basic privacy-friendly page view counts and top-visited pages (such as `/` and `/courts`) integrated directly into our existing Vercel hosting dashboard. | Free (EUR 0) on Vercel's Hobby plan (up to 50,000 events/month) and ~10 minutes to enable, with no custom event tracking on the free tier. |
| **Self-hosted Matomo** | Detailed visitor statistics, custom funnel goals, and full data ownership without third-party cloud limits. | Free software, but requires setting up and maintaining a separate server and database (high setup and maintenance time). |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose Vercel Web Analytics. It is switched on with `NEXT_PUBLIC_ANALYTICS=vercel` in
Vercel's settings and with **Enable** on the project's Analytics tab. We opened the live site with
the browser's Network tab open, and saw the request named `view` that records a page view.

</td></tr></table>

**We chose:** We chose **Vercel Web Analytics** because it requires no extra hosting or third-party account and respects visitor privacy without needing a cookie banner.
- **What we installed, and where its settings are:** We installed the `@vercel/analytics` package (or enabled the built-in integration via `NEXT_PUBLIC_ANALYTICS=vercel` / `<Analytics />` in `src/app/layout.tsx`) and clicked **Enable** on the Analytics tab in our Vercel project dashboard. We also added a disclosure on the `/privacy` page in Payload CMS.
- **How we checked that it does what we expected:** We opened the live site (`tennis-group-project.vercel.app`) with the browser's Developer Tools Network tab open and verified that the `script.js` and `view` requests (`/_vercel/insights/view`) fire when navigating between pages, and confirmed page views appear in the Vercel Analytics dashboard.
- **Who took part in the decision:** Team 10 (Gitte, Alix, and the rest of the team).

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** It needs no second account, because the site already runs on Vercel. We read Vercel's
pricing page: the free plan includes page views. That page cannot tell us whether page views alone
will answer our question.

</td></tr></table>

- **Why we chose it:**
  - Our site is already deployed on Vercel and the starter template includes built-in support for Vercel Web Analytics via `src/lib/analytics.ts`, which keeps setup fast and reliable.
  - Vercel's documentation confirms that Vercel Web Analytics does not use cookies and anonymizes visitor data, meaning we do not need an intrusive cookie consent banner on our club site.
  - Vercel's Hobby plan includes Web Analytics at no financial cost for small projects.
- **What this evidence cannot tell us:** Documentation and pricing pages cannot tell us whether simple page views alone will be enough to diagnose why a user might abandon the court booking form halfway through.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** On the free plan we see page views only, so we cannot count saved reservations. To
leave the tool, we remove the setting and switch Analytics off in Vercel.

</td></tr></table>

- **Its cost in money and in time:** EUR 0 per month on Vercel's free Hobby tier, and roughly 10–15 minutes to configure and verify.
- **Who maintains it:** The team member responsible for Vercel deployment and integrations (and after handover, the club's website maintainer).
- **What we give up:** On the free plan we only see page views, referrers, and device types—we cannot track custom conversion events such as completed court reservations or filter clicks.
- **How we could leave the tool later:** Remove `NEXT_PUBLIC_ANALYTICS=vercel` from `.env.production` (or set it to empty) and click Disable on the Analytics tab in the Vercel project dashboard.
- **The data it collects about our users, and whether it needs a cookie banner:** It collects anonymized page URLs, referrer headers, browser/OS type, and country without storing cookies or persistent personal identifiers, so no cookie banner is required.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** Vercel's pricing page for Web Analytics, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel Web Analytics Overview | https://vercel.com/docs/analytics | 3 December 2026 |
| Vercel Web Analytics Pricing & Limits | https://vercel.com/docs/analytics/limits-and-pricing | 3 December 2026 |
| Vercel Web Analytics Privacy & Compliance | https://vercel.com/docs/analytics/privacy-policy | 3 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library asks how many reservations come from each event's page,
because the free plan cannot answer that.

</td></tr></table>

We will review this decision if Tennis Club Grand Slam wants to measure exact conversion rates from court detail pages to completed reservations, or if monthly traffic exceeds the free Vercel Hobby plan limits.
