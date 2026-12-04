For teams; a learner working alone can delete this file.

# Content and structure

**Written by:** AlixCannoot, ElineB1970, mattisgeldof-source, Gittevangucht and MichaelVerhelst12345

What content your site holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

The collection your transactional task saves into is also named in `src/course-check.config.ts`,
with the text field that names a record: the course's checks read them there. Fill it in when your
own task replaces the booking example.

## Content inventory

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per piece of content the site needs, and add a row for each further
piece. Start with the content each user task needs. The columns:
- **Content:** the piece of content, with anything you do not know about it yet.
- **User question:** what the user needs to decide or do.
- **Source:** the evidence you can check the content against.
- **Kept up to date by:** the role you propose for it.
- **Pages:** the pages that show it.
- **Status:** to write, written or checked.

**Example:** Event dates, times and seats. User question: when is it, and is there room? Source: the
library's events calendar. Kept up to date by: the events coordinator, in `/admin`. Pages: the events
list and each event's page. Status: checked.

</td></tr></table>

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Court information: name, summary, playing surface, indoor/outdoor setting, capacity and opening hours | Which courts are available, and which one suits my needs? | Court records in the CMS and club information | Club administrator, in `/admin` | Home, Courts overview, Court detail | Written |
| Court availability: dates, start times and remaining places | When can I book a court, and are there still places available? | Time slot records and booking data in the CMS | Club administrator, in `/admin` | Court detail | Checked |
| Court filters: playing surface and indoor/outdoor setting | Can I find a court with the surface and setting I prefer? | Court records in the CMS | Club administrator, in `/admin` | Courts overview | To write |
| Equipment information: name and description | What equipment is available at a particular court? | Equipment records in the CMS | Club administrator, in `/admin` | Court detail, Equipment detail | Checked |
| Court-equipment relationships | Which courts offer this equipment, and what equipment does a court offer? | Relationships between Courts and Equipment in the CMS | Club administrator, in `/admin` | Court detail, Equipment detail | Checked |
| Booking information: customer name, e-mail address, selected time slot, optional number of players and optional note | How can I reserve a court, and what information do I need to provide? | Booking form and booking records in the CMS | Booking system and club administrator | Court detail | Written |
| Booking confirmation: confirmed court, date and time | Was my booking saved successfully? | Saved booking record and confirmation page | Booking system | Booking confirmation page | Checked |
| Club information | What is Tennis Club Grand Slam, and who can use its courts? | Club description and project brief | Club administrator | Home, About | Written |
| Contact information: e-mail address and location | How can I contact the club or find its location? | Club contact details | Club administrator | Contact | Checked |
| Privacy information | What happens to the information I enter when making a booking? | Project privacy policy and data-handling arrangements | Project team / club administrator | Privacy | Written |

## Content model

<table width="100%"><tr></tr><tr><td>

**Guidance.** Draw the model before you build it. Then write here:
- each collection with its fields. Your model has at least four collections of your own topic;
  users, media and pages do not count;
- each relation between two collections: one-to-many or many-to-many;
- your one many-to-many relation, and the page that shows it from each side;
- a picture of your drawing. A photo of a paper drawing is fine.

Upload the picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Our content model](content-model.jpg)`. Give the file a name without
spaces, and write that name with the same capitals. Keep faces and names out of the photo.

**Example:** Events: title, date, start time, seats, age group. Speakers: name, short biography.
Rooms: name, floor. Reservations: name, e-mail address. Each event takes place in one room, and
each reservation is for one event (both one-to-many). Events and speakers are many-to-many: each
event's page lists its speakers, and each speaker's page lists their events.

</td></tr></table>

| Collection | Its fields |
| --- | --- |
| **Courts** (`clinics`) | `name` (text, required), `slug` (text, required), `day` (text), `startTime` (text), `endTime` (text, required), `summary` (textarea, required), `capacity` (number), `equipment` (relationship to Equipment, multiple), `timeSlots` (join to Time Slots). **To be added:** `surface` (playing surface, e.g. clay or hardcourt) and `indoorOutdoor` (indoor or outdoor). |
| **Time Slots** (`timeSlots`) | `clinic` (relationship to one Court, required), `startsAt` (date and time, required), `places` (number, required; default 2, minimum 1), `label` (virtual date/time label), `bookings` (join to Bookings). |
| **Equipment** (`equipment`) | `name` (text, required), `slug` (text, required), `description` (textarea), `rooms` (reverse join to Courts; represents the courts linked to this equipment). |
| **Bookings** (`bookings`) | `timeSlot` (relationship to one Time Slot, required), `name` (text, required), `email` (e-mail address, required), `note` (optional textarea), `groupSize` (optional number, 1–4), `requestId` (unique technical identifier), `member` (optional relationship to a member when the members feature is enabled). |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Courts and Time Slots | One-to-many: one court can have multiple time slots; each time slot belongs to one court. |
| Time Slots and Bookings | One-to-many: one time slot can have multiple bookings; each booking belongs to one time slot. |
| Courts and Equipment | Many-to-many: one court can offer multiple types of equipment, and one type of equipment can be available at multiple courts. |

- **Our many-to-many:** Courts and Equipment. Each Court detail page lists its associated equipment. Each Equipment detail page lists the courts where that equipment is available.
- **Our drawing:** ![Our content model](IMG20261204171903.jpg)

## Sitemap

<table width="100%"><tr></tr><tr><td>

**Guidance.** List your 6 to 9 pages in the first table, one row each. A page counts when a user can
reach it from the home page through links. A page that shows one record, such as each event's own
page, counts once. The three pages in the second table do not count towards the 6 to 9: give their
addresses.

**Example:** Events (`/events`): the list of coming events, with its filters. It leads to each
event's page (`/events/<slug>`), which shows the seats left and the reservation form.

</td></tr></table>

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Introduces Tennis Club Grand Slam and directs visitors towards booking a court. | Courts overview, About, Contact |
| Courts overview | `/courts` | Shows the available courts and allows visitors to filter them by playing surface and indoor/outdoor setting. | Court detail pages |
| Court detail | `/courts/[slug]` | Shows a court's characteristics, capacity, opening information, associated equipment and available time slots. Contains the booking form. | Equipment detail pages, Booking confirmation page |
| Equipment detail | `/equipment/[slug]` | Describes a type of equipment and lists the courts where it is available. | Court detail pages |
| About | `/about` | Explains the club's purpose, its courts and how visitors can use them. | Courts overview, Contact |
| Contact | `/contact` | Provides the club's contact details and location. | Home, Courts overview |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/courts/[slug]/booked` |
| The privacy page | `/privacy` |
| The not-found page | Any address that does not exist (404 page) |

## Navigation labels

<table width="100%"><tr></tr><tr><td>

**Guidance.** List the words in your main menu, in the order they appear. Choose the words your
users use, and give your reason where a choice was not obvious.

**Example:** "Home", "What's on", "Speakers", "Visit us", "About". We chose "What's on" over
"Events" because users ask the library's desk "what's on this week?".

</td></tr></table>

- **The words in our main menu:** "Home", "Courts", "About", "Contact".
- **Why users will understand these words:** These are short, familiar labels that clearly describe the destination of each link. "Courts" is used instead of a more general label such as "Services" because visitors primarily want to find and reserve a tennis court. "About" provides information about the club, while "Contact" makes it clear where visitors can find the club's contact details. The order places the main booking destination near the beginning of the menu.

## Each user task, step by step

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list per task, and add a line for each step. Each step names the
page, what the user does and what they see next. The last step is the outcome of the task. Use the
words your buttons and links show: someone who has never seen your site must be able to follow the
steps on the live site without asking you.

**Example:** Task 1: reserve a seat.
1. On the home page, the user chooses "What's on" in the menu.
2. The events list shows the coming events. The user opens "Meet the author".
3. The event's page shows "12 seats left" and the reservation form.
4. The user fills in a name and an e-mail address, and chooses **Reserve my seat**.
5. The confirmation says: "Your seat is reserved. This is a practice project: use made-up details."

</td></tr></table>

**Task 1:** TODO: the name of your primary task

1. On the home page, the user selects **"Book a court"** or **"Courts"** in the main menu. The Courts overview opens.
2. On the Courts overview page (`/courts`), the user sees the available courts and their basic information. The user selects a suitable court by opening its detail page or choosing **"Book a time slot"**.
3. On the Court detail page (`/courts/[slug]`), the user sees the court's characteristics, associated equipment and available time slots, including the remaining places. The user selects an available time slot under **"Choose a time (required)"**. Full time slots cannot be selected.
4. The booking form asks the user to enter **"Your name"** and **"Your e-mail address"**. The user can also enter the optional **"Number of players"** (between 1 and 4) and an optional **"Note"**. The user uses fictional details because this is a practice project.
5. The user selects **"Book this slot"**. The system checks the submitted information and whether the selected time slot still has enough available places. If the booking is successful, it is saved in the `bookings` collection.
6. The Booking confirmation page (`/courts/[slug]/booked`) displays **"Booking saved"** and confirms the selected court, date and time. It also explains: "Your booking is saved. This is a practice project: use made-up details; no one will contact you."

**Outcome:** The user has successfully reserved an available tennis court and receives an on-screen confirmation showing the relevant booking details.


**Task 2:** TODO: the name of your second task

1. On the home page, the user selects **"Courts"** in the main menu or **"Book a court"**. The Courts overview page (`/courts`) opens.
2. The user sees the available courts and the filters **"Playing surface"** and **"Indoor/outdoor"**. The user selects the preferred playing surface, such as clay or hardcourt, and the preferred setting, indoor or outdoor.
3. The Courts overview updates to show only courts matching the selected filters. The user compares the remaining courts using their names and descriptions.
4. The user opens a suitable court's detail page. The page shows its characteristics, capacity, opening information, available equipment and available time slots.
5. The user can inspect the associated equipment by selecting an equipment link. The Equipment detail page shows its description and the courts where it is available.

**Outcome:** The user has found a court matching their preferences and can compare its characteristics, equipment and available booking times before deciding whether to reserve it.
