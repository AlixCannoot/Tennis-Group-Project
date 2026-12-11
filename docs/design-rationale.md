For teams; a learner working alone can delete this file.

# Design rationale
Written by: Gitte, MichaelVerhelst12345

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

## Sketches

- **Our sketches:** ![Home page sketched at phone width](sketch-home-phone.HEIC); ![Home page sketched at laptop width](Sketch-home-pc.HEIC) 
- **What we changed between them:** In the initial phone-width sketch, the court filters and court cards were stacked in a single vertical column, and the booking form sat below the fold under the court description. In the laptop-width sketch, we placed the court cards in a multi-column grid for faster scanning, and positioned the court details and booking form side by side so players can check court characteristics while selecting a time slot.

## Palette and type

All colours are defined once, as custom properties in `src/app/(site)/globals.css`. We kept the
starter's names for the four accents, so every component still finds them, but gave them tennis
colours: mint is grass green, purple is hard-court blue, coral is clay and yellow is the ball.

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--color-ink: #0b3b2e` (dark court green) | Headings, body text, frames, and the background of the primary "Book a court" button. |
| `--color-ink-soft: #4b5f57` (grey green) | Secondary text, such as "(optional)" next to a label and helper text under a field. |
| `--color-canvas: #fbfaf6` (chalk white) | Page background, like the white lines on a court. |
| `--color-line: #d3dccf` (light grey green) | Thin dividing lines. |
| `--color-link: #1d4e9e` (court blue) | Links, always underlined as well. Also the keyboard focus ring (`--color-focus`). |
| `--color-coral: #f0875a` (clay) | Our brand colour (`--color-brand`): the solid offset behind framed items and buttons, and the marker on the page you are on. |
| `--color-mint: #5fcf8c` (grass green), with `--color-mint-wash: #eaf6ee` | Success marks, and the light green panel of the hero. |
| `--color-purple: #7fa8f2` (hard-court blue), with `--color-blue-tint: #e8eef8` | Accent offsets, and information boxes and the footer. |
| `--color-yellow: #d4ec2f` (ball yellow), with `--color-yellow-wash: #f8fcdc` | Warning marks and boxes, such as "Not open yet". |
| `--color-error: #ff6868`, with `--color-error-wash: #fff0f0` | Error marks and boxes. Errors have their own red, so they never look like the clay brand colour. |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| `#0b3b2e` (ink) | `#fbfaf6` (canvas) | 11.97:1 | WCAG 2 contrast formula, calculated with a script |
| `#4b5f57` (ink-soft) | `#fbfaf6` (canvas) | 6.54:1 | WCAG 2 contrast formula, calculated with a script |
| `#1d4e9e` (link) | `#fbfaf6` (canvas) | 7.63:1 | WCAG 2 contrast formula, calculated with a script |
| `#fbfaf6` (canvas) | `#0b3b2e` (ink, the primary button) | 11.97:1 | WCAG 2 contrast formula, calculated with a script |
| `#0b3b2e` (ink) | `#eaf6ee` (mint wash, the hero) | 11.26:1 | WCAG 2 contrast formula, calculated with a script |
| `#0b3b2e` (ink) | `#e8eef8` (blue tint, info boxes and footer) | 10.73:1 | WCAG 2 contrast formula, calculated with a script |
| `#0b3b2e` (ink) | `#f8fcdc` (yellow wash, warnings) | 11.88:1 | WCAG 2 contrast formula, calculated with a script |
| `#0b3b2e` (ink) | `#f0875a` (clay) | 4.95:1 | WCAG 2 contrast formula, calculated with a script |
| `#0b3b2e` (ink) | `#5fcf8c` (grass green) | 6.43:1 | WCAG 2 contrast formula, calculated with a script |

- **Our fonts and sizes:** Headings use Barlow Condensed (weights 700 to 900), a narrow, sporty typeface like the names on a scoreboard. Running text uses Hanken Grotesk, from the starter, because it stays easy to read at small sizes. Both fonts are free to share (SIL Open Font Licence) and are served from our own site, so a user's browser sends no request to Google. Body text is 17 px (`1.0625rem`); headings grow with the window, up to 72 px for the main title on a laptop.
- **Why these colours and fonts fit our users:** The green, clay and ball yellow are the colours players know from a tennis club, so the site feels like a club and not like a template. Text is always dark green on a light background, with at least 4.5:1 contrast, so court details and buttons stay readable on a phone outdoors. The narrow heading font fits long court names, such as "Court 1 - Clay", on one line on a phone.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| **Home (`/`)** | The hero card stacks the title, "Book a court" button, and photo vertically in one column. The booking card, "Good to know" box, and footer sections also stack vertically with full-width padding. | The hero card uses a 2-column grid (text on the left, photo on the right), followed by centred content cards (`max-width: 960px`) and a 2-column footer. |
| **Courts overview (`/courts`)** | Filter controls and tennis court cards stack in a single vertical column with full-width buttons so there is no horizontal scrolling. | Court cards are arranged side by side in a multi-column grid with filters clearly accessible above the list. |
| **Court detail & booking (`/courts/[slug]`)** | Court summary, equipment list, and the reservation form stack vertically in one column with full-width time slot buttons. | Court information and available equipment sit alongside the reservation form so players can view court details while booking. |
| **Equipment (`/equipment/[slug]`)** | Equipment title and description sit above a single-column list of linked tennis courts. | Clean centred text layout listing all tennis courts that offer that specific piece of equipment. |

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| **Fitts’s Law** | Placed a prominent, high-contrast "Book a court" primary button directly inside the hero banner and made form buttons large and easy to tap on mobile. | Hero section on `/` and the reservation form on `/courts/[slug]`. |
| **Visual Hierarchy & Grouping** | Used distinct containers (light green hero, framed booking card with a clay offset, light blue info box) and uppercase labels so users scan the page effortlessly. | Home page (`/`) and court cards on `/courts`. |
| **Signifiers** | Styled interactive navigation items, primary buttons, and available time slots with clear borders and solid fills, while booked slots display "Full" and are disabled so colour is never the only signal. Links are blue and underlined. | Top navigation bar and time slot selector on `/courts/[slug]`. |
| **Visibility of system status** | Highlighted the active page in the top navigation with a framed item and a clay offset, and show clear pending and confirmation states when a player submits a booking. The courts filter says how many courts it found ("Courts with Ball Machine: 1"). | Header navigation across all pages, the filter on `/courts`, and the booking form on `/courts/[slug]`. |
| **Error prevention** | Disabled already booked time slots from selection and specified `.example` e-mail requirements directly in the form instructions. | Reservation form on `/courts/[slug]`. |

## Forms and feedback

**Form:** Court reservation form (on `/courts/[slug]`)

| State | What the user sees |
| --- | --- |
| Empty | Available time slots can be selected (booked slots are marked "Full"). Required fields (time slot, name, `.example` e-mail address) and optional fields (number of players with helper text "Enter 1 to 4 players (e.g. 2 for singles, 4 for doubles)." and note) each have a persistent visible label above the input. |
| Pending | The submit button changes to "Saving your reservation…" and is disabled so the player cannot submit twice while waiting. |
| Invalid | If a required field is empty, the e-mail address is invalid, or the number of players is outside 1–4, an error message appears directly under that field explaining what to fix, while all other typed values remain intact. |
| Full | If another player booked the chosen slot while the form was being filled in, an alert explains that the slot is now full, updates the slot label to "Full", and preserves the user's name and e-mail address. |
| Failed | If the network or server fails, a clear message states that the reservation was not saved and invites the user to try again without losing their entered values. |
| Repeated | Clicking submit twice rapidly or resubmitting the same request is blocked while pending and prevented from creating duplicate bookings. |
| Saved | An on-screen confirmation banner states that the court reservation is saved for the selected court and time slot, noting that this is a practice site using made-up details. |

**Form:** Courts filter (on `/courts`)

| State | What the user sees |
| --- | --- |
| Empty | The list "Equipment" shows "Any equipment", and the page lists all courts with "All courts: …". |
| Pending | The filter is a plain form that sends with GET: the browser loads the page again, as for any link. There is no separate pending state. |
| Invalid | Cannot happen: the user can only choose from the list. An address with equipment that does not exist shows all courts. |
| Full | Does not apply: the filter saves nothing. When no court has the chosen equipment, the page says "No court matches this filter." with a button "Show all courts". |
| Failed | When the page cannot load, the browser shows its own error, and the Back button returns to the last list. |
| Repeated | Sending the same filter twice shows the same list. Nothing is saved, so nothing is doubled. |
| Saved | Does not apply. The filter lives in the address, so a filtered list can be bookmarked or shared. |

## What makes it our own

- **What differs from the starter:** Our own palette for **Tennis club Grand Slam** (dark court green, clay, grass green, court blue and ball yellow instead of the course's navy, mint and coral), tighter corners like the lines on a court instead of the starter's round ones, and Barlow Condensed for headings instead of the starter's font. A tennis racket replaces the starter's bicycle logo. We rewrote the hero, booking card and footer copy for recreational tennis players, added tennis court and equipment pages (`/courts`, `/equipment`) with a many-to-many link and a filter by equipment, and added a court capacity and player-count field.
- **What we kept from the starter, and why it fits our users:** We kept the system of framed items with a solid offset, the underlined links, the visible focus ring and the single-column form layout, because the strong contrast and large touch targets work well for players booking a court on their phone, also with the keyboard.
