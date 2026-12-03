For teams; a learner working alone can delete this file.

# Design rationale
Written by: Gitte

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

## Sketches

<table width="100%"><tr></tr><tr><td>

**Guidance.** Show your first sketches of the main pages, at phone width and at laptop width, and
say in a few lines what you changed between them. Photos of paper sketches are fine.

Upload each picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Home page sketched at phone width](sketch-home-phone.jpg)`. Give the file
a name without spaces, and write that name with the same capitals. Keep faces and names out of the
photos.

**Example:** In the first sketch the reservation form was on a page of its own. In the second it is
on the event's page, under the seats left, so that the user sees both at once.

</td></tr></table>

- **Our sketches:** ![Home page sketched at phone width](sketch-home-phone.HEIC); ![Home page sketched at laptop width](Sketch-home-pc.HEIC) 
- **What we changed between them:** In the initial phone-width sketch, the court filters and court cards were stacked in a single vertical column, and the booking form sat below the fold under the court description. In the laptop-width sketch, we placed the court cards in a multi-column grid for faster scanning, and positioned the court details and booking form side by side so players can check court characteristics while selecting a time slot.

## Palette and type

<table width="100%"><tr></tr><tr><td>

**Guidance.** Define each colour once, as a custom property (a CSS variable) in
`src/app/(site)/globals.css`, and write one row per colour. Then write one row per pair of text
colour and background colour, with the contrast ratio you measured. Normal text needs at least 4.5:1,
and large text at least 3:1. Add rows as you need them.

**Example:** Text `#1d3557` on the page background `#f8f5ee`: 11.35:1, measured with WebAIM's
Contrast Checker. We chose a warm background because the library's own posters use one.

</td></tr></table>

| Colour (its name and value) | What it is used for |
| --- | --- |
|`--color-bg: #FFFFFF` (Pure white) | Main page background so cards and coloured containers stand out cleanly. |
| `--color-ink: #06214D` (Deep navy blue) | Primary headings, body text, card borders, and the primary "Book a court" button background. |
| `--color-hero-bg: #E2F6F3` (Soft mint) | Rounded hero banner container on the home page. |
| `--color-surface-soft: #EDF2FA` (Light ice blue) | Secondary info panels ("Good to know") and the site footer background. |
| `--color-accent: #F7B9BD` (Coral pink) | Category pills ("Court booking") and decorative offset card shadow. |
| `--color-pill-lavender: #D8DBFA` (Soft lavender) | Section badge background ("GOOD TO KNOW"). |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| `#06214D` | `#FFFFFF` | 15.65:1 | WebAIM Contrast Checker |
| `#06214D` | `#E2F6F3` | 14.12:1 | WebAIM Contrast Checker |
| `#06214D` | `#EDF2FA` | 13.88:1 | WebAIM Contrast Checker |
| `#FFFFFF` | `#06214D` | 15.65:1 | WebAIM Contrast Checker |
| `#06214D` | `#F7B9BD` | 9.52:1 | WebAIM Contrast Checker |

- **Our fonts and sizes:** We use a clean geometric sans-serif typeface (`Plus Jakarta Sans` / system sans-serif) with `16px` (`1rem`) body text, `13px` uppercase tracking labels (`TENNIS COURTS TO RENT`, `GOOD TO KNOW`), and bold `36px`–`48px` hero headings (`#06214D`) for immediate visual hierarchy.
- **Why these colours and fonts fit our users:** High-contrast deep navy text on bright white, mint, and ice-blue surfaces gives a fresh, sporty club feel while keeping court details and booking buttons easy to read outdoors on bright phone screens.

## Layout at phone and laptop width

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per main page: how it is laid out at each width. The starter's checks
look at both widths.

**Example:** On a phone, the events are one column of cards and the filters open from a button. On a
laptop, the cards are three in a row and the filters stay visible on the left.

</td></tr></table>

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| **Home (`/`)** | The hero card stacks the title, "Book a court" button, and photo vertically in one column. The booking card, "Good to know" box, and footer sections also stack vertically with full-width padding. | The hero card uses a 2-column grid (text on the left, photo on the right), followed by centred content cards (`max-width: 960px`) and a 2-column footer. |
| **Courts overview (`/courts`)** | Filter controls and tennis court cards stack in a single vertical column with full-width buttons so there is no horizontal scrolling. | Court cards are arranged side by side in a multi-column grid with filters clearly accessible above the list. |
| **Court detail & booking (`/courts/[slug]`)** | Court summary, facilities list, and the reservation form stack vertically in one column with full-width time slot buttons. | Court information and facilities sit alongside the reservation form so players can view court details while booking. |
| **Facilities (`/facilities/[slug]`)** | Facility title and description sit above a single-column list of linked tennis courts. | Clean centred text layout listing all tennis courts that offer that specific facility. |

## The principles we applied

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name three to five design principles, each with the place on your site where it shows.
Four principles to start from:
- **Visibility of system status** (Nielsen's first heuristic): the site shows what is happening.
- **Error prevention** (also one of Nielsen's ten heuristics): the design stops the most common
  mistake before a user makes it.
- **Fitts's Law:** a large target close to the finger or the pointer is easy to hit.
- **Signifiers:** a button looks like a button, and colour is never the only signal.

The course's module on user experience teaches more: visual perception, the other heuristics of
Nielsen's ten, and UX patterns with their trade-offs.

**Example:** Visibility of system status: each event says how many seats are left. It shows on the
events list and on each event's page.

</td></tr></table>

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| **Fitts’s Law** | Placed a prominent, high-contrast "Book a court" primary button directly inside the hero banner and made form buttons large and easy to tap on mobile. | Hero section on `/` and the reservation form on `/courts/[slug]`. |
| **Visual Hierarchy & Grouping** | Used distinct rounded containers (mint hero, bordered booking card with coral offset shadow, ice-blue info box) and uppercase category badges so users scan the page effortlessly. | Home page (`/`) and court cards on `/courts`. |
| **Signifiers** | Styled interactive navigation items, primary buttons, and available time slots with clear borders and solid fills, while booked slots display "Full" and are disabled so colour is never the only signal. | Top navigation bar and time slot selector on `/courts/[slug]`. |
| **Visibility of system status** | Highlighted the active page in the top navigation with a bordered pill (`Home`), and show clear pending and confirmation states when a player submits a booking. | Header navigation across all pages and booking form on `/courts/[slug]`. |
| **Error prevention** | Disabled already booked time slots from selection and specified `.example` e-mail requirements directly in the form instructions. | Reservation form on `/courts/[slug]`. |

## Forms and feedback

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each form, write what the user sees in each of the seven states. Where a state
cannot happen on a form, say so. Copy the two parts below for each further form. The states:
- **Empty:** what is required and what is optional.
- **Pending:** the request is on its way.
- **Invalid:** an answer is missing or wrong.
- **Full:** a rule refused the request, for example because the last seat was taken.
- **Failed:** the request did not get through, or no answer came back.
- **Repeated:** the same request was sent twice.
- **Saved:** the confirmation, which says honestly what happened.

**Example:** Full: the last seat was taken while the user was typing. The message says that the
event is full, the event now shows "Full", and the name and e-mail address stay in the form.

</td></tr></table>

**Form:** Court reservation form (on `/courts/[slug]`)

| State | What the user sees |
| --- | --- |
| Empty | Available time slots can be selected (booked slots are marked "Full"). Required fields (time slot, name, `.example` e-mail address) and optional fields (group size / note) each have a persistent visible label above the input. |
| Pending | The submit button changes to "Saving your reservation…" and is disabled so the player cannot submit twice while waiting. |
| Invalid | If a required field is empty or the e-mail address is invalid, an error message appears directly under that field explaining what to fix, while all other typed values remain intact. |
| Full | If another player booked the chosen slot while the form was being filled in, an alert explains that the slot is now full, updates the slot label to "Full", and preserves the user's name and e-mail address. |
| Failed | If the network or server fails, a clear message states that the reservation was not saved and invites the user to try again without losing their entered values. |
| Repeated | Clicking submit twice rapidly or resubmitting the same request is blocked while pending and prevented from creating duplicate bookings. |
| Saved | An on-screen confirmation banner states that the court reservation is saved for the selected court and time slot, noting that this is a practice site using made-up details. |

## What makes it our own

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what differs from the starter beyond its colours: layout, fonts, images, words.
For a choice you kept from the starter, say why it fits your users.

**Example:** Every event card starts with its date in large type, because users look for a day
first. We kept the starter's form layout, because most of our users reserve on a phone.

</td></tr></table>

- **What differs from the starter:**  We customised the brand identity for **Tennis Club Grand Slam**, rewrote the hero, booking card, and footer copy for recreational tennis players, added tennis court and facility pages (`/courts`, `/facilities`), and replaced the starter's bicycle photography, favicon, and repair notes with tennis-specific content.
- **What differs from the starter:** We customised the brand identity for **Tennis Club Grand Slam**, rewrote the hero, booking card, and footer copy for recreational tennis players, added tennis court and facility pages (`/courts`, `/facilities`), and replaced the starter's bicycle photography, favicon, and repair notes with tennis-specific content.
- **What we kept from the starter, and why it fits our users:** We kept the starter's high-contrast navy-on-mint/white card system, rounded containers with offset accent shadows, and single-column form layout because the strong visual contrast and large touch targets work well for players booking a court on their phone.
