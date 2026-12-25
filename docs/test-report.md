# Test report

Written by Gitte & Alix

What you learned by watching people use your site. It is read by whoever decides whether the site can
go live, and later by whoever improves it.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

The report grows in two rounds. In the first round, one person does your primary task, and you fix the
most important problem you saw. In the second round, a person does the same task again after your
change, and you write the release check.

## What was tested, and how

<table width="100%"><tr></tr><tr><td>

**Guidance.** One task and one person are enough for the first round. Read the task to the person
in the same words you write here. Name nobody: write "a fellow learner" or "a family member". With
nobody to ask, do the task yourself in a private window, and write that nobody else was watched. The
person uses made-up details. Write the date with its year, like 6 May 2026.

**Example:** Task: "Reserve one seat for the author talk on Thursday. Use made-up details." Who took
part: one fellow learner, who had never seen our site. Success: she reserves the seat without help.
Version of the site: the live site. Device and browser: her own phone and its browser. Place: the
library. Date of the test: 6 May 2026.

</td></tr></table>

- Task: "Book a tennis court for next Saturday. Use made-up details."
- Who took part: Self-test by one team member (Gitte) in a private browser window; nobody outside the team was watched for this first round.
- Success: A tennis court booking is completed from start to finish on the live site without errors, shows the confirmation page, and appears in `/admin` under Bookings.
- Version of the site: The live site (`https://tennis-group-project.vercel.app`), before pull request #9.
- Device and browser: MacBook Air with Safari (private window, laptop viewport).
- Place: At home (remote self-test).
- Date of the test: 3 December 2026

## What we saw

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per finding, with at least one row. Keep three things apart: what you
**saw** the person do (behaviour), what you **think** it means (interpretation), and what you are
**not sure** of (uncertainty).

**Example of one row:** Saw: she stopped at "3 places left" and asked whether a child needs a place
of its own. Think: "places" does not say that each person needs one. Not sure: whether other people
would ask; we watched one person.

</td></tr></table>

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | At the optional "Number of players (optional)" input on the booking form, the tester paused before typing because the empty input field did not show how many players are allowed per court (1 to 4). | Without helper text or an example placeholder, users cannot tell whether a court booking supports singles (2), doubles (4), or larger groups until they submit an invalid number and trigger an error. | Whether external players would guess 1–4 immediately from tennis conventions or also hesitate; only one team member was watched. |
| 2 | On the courts overview page, available equipment (such as rental rackets or the ball machine) is only visible after clicking into each individual court's detail page. | Users who want a specific piece of equipment have to open multiple court pages one by one to check availability. | How often users filter their court choice by equipment rather than by date and time slot. |

## What we changed, and the retest

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each finding, say whether you fixed it, and why. For each fix, say what you
changed and name the pull request that made the change by its number, for example #21. That pull
request changes the site's code and is merged after the test. Copy the four lines below for each
further finding.

In the second round, add a line that starts with **Retest:** and gives the date, who tried the same
task again, and what happened.

**Example:** "Places" was unclear. Fixed in pull request #21: each event now says "3 seats left, one
per person". Retest on 13 May 2026 with a second fellow learner: he reserved two seats for himself
and a child without asking.

</td></tr></table>

Finding: 1
- Fixed or not fixed: Fixed, because clarifying input constraints prevents avoidable validation errors during the primary booking task.
- What we changed: Added visible helper text ("Enter 1 to 4 players (e.g. 2 for singles, 4 for doubles).") linked via `aria-describedby` and a `placeholder="2"` attribute to the optional player-count field in `src/components/site/BookingForm.tsx`.
- Pull request: #9
- Retest: 25 December 2026 with a family member: the updated booking form clearly showed the 1 to 4 player limit, and the tester completed the booking without hesitating or triggering a validation error.

Finding: 2
- Fixed or not fixed: Not fixed in this release, because keeping the courts overview page clean and scannable took priority over showing full equipment lists per card. Equipment remains accessible on each court detail page and via the equipment pages (many-to-many links).

## The release check

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the release check before the site goes live. The three lines below are enough.
Do both of your user tasks on one device and browser, then with the keyboard only and at phone
width. The decision is one of three: release, release with a named follow-up, or hold. In the first
round, write "Not run yet" on each line.

**Example:** Device and browser: a laptop with Chrome and a phone with its own browser. Keyboard only
and phone width: both tasks completed; the focus ring on the "Reserve my seat" button was hard to
see, and we fixed it. Decision: release, with one follow-up: a test with a screen reader on a phone.

</td></tr></table>

- **Device and browser:** MacBook Air with Safari, iPhone with Safari and a Windows laptop with Chrome
- **What we found with the keyboard only, and at phone width:**
  - Keyboard only: Both user tasks completed using only `Tab`, `Shift+Tab`, and `Enter`. All navigation links, court cards, time slots, and booking form fields are reachable with visible focus.
  - Phone width (390 px in DevTools): Both user tasks completed cleanly without sideways scrolling. Text is readable and buttons and form fields fit the screen.
- **Our decision:** Release, with one follow-up: test on a real mobile device over a slow mobile network (3G/4G).
## Not tested yet

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what remains untested, which conditions you did not test, and what could go wrong
because of it. One or two rows are enough.

**Example:** A screen reader on a phone: a user who relies on one may not hear that an event is full.

</td></tr></table>

| Not tested | What could go wrong because of it |
| --- | --- |
|Real mobile device on a slow mobile network (3G/4G) |Images or time slot data could load slowly on a poor connection outside Wi-Fi. |

