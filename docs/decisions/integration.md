# Decision: an integration

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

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
**The question:** Do we embed an interactive map showing the location of Tennis Club Grand Slam on the `/contact` page, and from which provider?

**Guidance.** Write in one sentence what had to be decided. Add the need of your users behind it,
or the requirement it serves, and what forces a choice now.

**Example:** Do we show a map of the way to the library, and from which service? Users who reserve
a seat need to find the building (requirement R4).

</td></tr></table>

- **The question:** Do we embed an interactive map showing the location of Tennis Club Grand Slam on the `/contact` page, and from which provider?
- **The need or requirement behind it:** Visiting players, opponents, and new members need to see where the tennis courts (Parklaan 12, Gent) are located and plan their route without leaving the site (Step 4 integration requirement).
## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. No integration at all is an option too: it is the first row here. Choose your
integration from the course's suggested list (Integration Patterns: APIs and Webhooks, Your
integration project's candidates):
- a chat window (tawk.to);
- an e-mail service for confirmations (Resend);
- a booking calendar (Cal.com);
- a newsletter sign-up;
- a map (OpenStreetMap).

None of these has been tried with this starter, so check the one you choose yourself. The brief rules
out payments, so the list has no payment provider. Add a row for each further option.

**Example:** No integration: the address as text on the "Visit us" page. It costs nothing and sends
no data to anyone, but a user must look up the way in another app.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | Only the club's street address (`Parklaan 12, Gent`) as plain text on `/contact`. Sends zero user data to third parties and never breaks.|Visitors must copy the address into a separate map app to see where the courts are located. |
|Map embed (OpenStreetMap)| An interactive map directly on `/contact` with a marker on Parklaan 12, Gent, plus a direct fallback link to open the map in its own window. |No financial cost or API key; requires writing a responsive `<iframe>`, documenting the IP address disclosure on `/privacy`, and accepting that the map depends on OpenStreetMap's servers.|
| Booking calendar (Cal.com) | External scheduling widget for reserving courts. | Overkill because court listings and booking info are already managed in Payload CMS; requires creating and maintaining an external Cal.com account and syncing court availability. |


## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose a map from OpenStreetMap on the "Visit us" page. Its code is in the page's
file, with the library's place in it. We opened the page on the live site, on a phone and on a
laptop: the map shows the marker on the library.

</td></tr></table>

- **We chose:** We chose an embedded map from OpenStreetMap on the `/contact` page.
- **What we installed, and where its settings are:** No external npm package was needed. We added a lazy-loaded `<iframe>` pointing to `openstreetmap.org/export/embed.html` (with the bounding box and marker coordinates for Parklaan 12, Gent) and a fallback link directly in `src/app/(site)/contact/page.tsx`, and added a disclosure notice on the `Privacy` page in Payload CMS (`/admin`).
- **How we checked that it does what we expected:** We opened `/contact` on both `390 px` (phone) and `1100 px` (laptop) viewport widths, verified that the map loads with the marker on Parklaan 12 in Gent without sideways scrolling, confirmed the fallback link opens OpenStreetMap in a new tab, and checked `/privacy` to confirm the disclosure is visible.
- **Who took part in the decision:** Alix, Eline, Gitte, Mattis, 

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** The map needs no account and no key: we read OpenStreetMap's page on embedding a map.
The events coordinator told us that people phone the library to ask the way. Her answer cannot tell
us how many users would look at a map.

</td></tr></table>

- **Why we chose it:**
  1. **Zero setup overhead and no API keys:** We checked OpenStreetMap's Share/HTML export tool and verified that embedding a map works with a single `<iframe>` URL and requires no account, secret key, or billing setup.
  2. **Privacy-friendly and lightweight:** Unlike commercial map embeds, OpenStreetMap does not place advertising or tracking cookies, and using `loading="lazy"` ensures the map does not delay initial page load.
  3. **Direct user value:** Tennis visitors frequently check court locations before matches or clinics; placing the map right beneath the club's e-mail and address answers that need immediately.
- **What this evidence cannot tell us:** Checking the embed locally and in preview cannot tell us how many visitors will actively zoom/pan the embedded map versus clicking the fallback link or using their own navigation app.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** OpenStreetMap receives each user's internet address when the map loads, and our
privacy page says so. When the service is down, the page still shows the address as text.

</td></tr></table>

- **The accounts it needs, and its cost in money and in time:** No account required; EUR 0 in money; ~15 minutes to configure the coordinates, add the accessible `<iframe>`, and update `/privacy`.
- **Who maintains it:** The development team (Team 10) maintains the `<iframe>` in `src/app/(site)/contact/page.tsx` and the disclosure text in Payload CMS.
- **What we give up:** Custom brand styling of the map tiles (we use OpenStreetMap's standard `mapnik` layer) and full independence from an external host for the visual map frame.
- **How we could leave the service later:** Remove the `<section>` containing the `<iframe>` and fallback link from `src/app/(site)/contact/page.tsx` and remove the map paragraph from the `Privacy` page in `/admin`; the club's address remains intact as plain text.
- **The personal data that leaves our site, and whether it needs a cookie banner:** When `/contact` loads, the visitor's browser requests map tiles from `openstreetmap.org`, sending the visitor's IP address and standard HTTP request headers to OpenStreetMap. Because OpenStreetMap sets no tracking or advertising cookies for this embed, no cookie banner is required, and the IP disclosure is documented on `/privacy`.
- **What happens to our site when the service is down:** The rest of `/contact` (including the club's e-mail address and physical address in `<dl>`) still renders normally, and visitors can still read the address or click the plain text link.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** OpenStreetMap's page on embedding a map, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
|OpenStreetMap (Share & HTML Embed)|(https://www.openstreetmap.org)| 11 December 2026 |
| OpenStreetMap Foundation Privacy Policy | https://osmfoundation.org/wiki/Privacy_Policy | 11 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>
We review this decision if Tennis Club Grand Slam moves to a new address, if OpenStreetMap changes its embed URL format or stops loading reliably on the live site, or if the club decides to offer multi-location directions.

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library moves, or when the map stops loading on the live site.

</td></tr></table>

TODO: when to review it.
