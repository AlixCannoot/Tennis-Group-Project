# Requirements
written by Gitte 

What the site must do, written so that someone else can check it. Each requirement expresses a need of
your users, and has a check that passes or fails on the live site. Add a row per requirement.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per requirement. Cover both of your user tasks first, then accessibility,
privacy and speed. The five columns:
- **Id:** R1, R2 and so on. A number is never used again.
- **Requirement:** who can do what, under which condition. It names no product.
- **Serves:** the task or the need behind it, in the words of the user or the organisation, with
  the evidence it rests on, or how you will collect it.
- **Check:** the page, the action and the exact result on the live site, so that another person can
  run the check without asking you.
- **Result:** "passed" with the date you checked it on the live site, or "not yet" with what is
  missing, for example "not yet: not built".

A requirement says what the site must do. Ask of each line: can the same outcome be reached in a
different way? "A user can see which events are full" is a requirement, because a "Full" label and
"0 seats left" both reach it. "A red Full label on the button" is one way of building it.

**Example of one row:** R1. Requirement: a user can reserve one seat at an event that still has
seats, with a name and an e-mail address, and sees a confirmation that says the reservation is
saved. Serves: reserving a seat; the events coordinator needs to know before each event how many
people are coming. Check: on `/events`, open "Meet the author" and reserve a seat with made-up
details: the confirmation says the reservation is saved, and the reservation is listed in `/admin`.
Result: not yet: the reservation is listed in `/admin`, but the confirmation does not say that it
is saved.

</td></tr></table>

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A player can book one available time slot on a tennis court with a name and a '.example' e-mail address, and sees a confirmation that the reservation is saved. | Task 1 (reserving an available tennis court). Recreational tennis players need to be sure they have a confirmed court for their chosen date and time, and tennis centre staff need an accurate overview of bookings. Evidence: to collect by asking five recreational tennis players how they currently reserve courts. | On `/book`, select an available court, date, and open time slot and submit the form with made-up details (player@tennis.example): an on-screen confirmation says the reservation is saved, and the booking appears in `/admin`. | not yet: not checked on the live site |
| R2 | A time slot on a tennis court that is already reserved cannot be booked a second time, and visitors can see which courts and time slots are still available. | Task 1 (reserving an available tennis court); tennis centre staff need to manage court availability accurately and prevent two groups from showing up for the same court at the same time. Evidence: to collect by asking staff or volunteers how often double bookings occur with manual scheduling. | On `/book`, reserve a specific court, date, and time slot, then attempt to reserve that exact same court and time slot again: the second attempt is refused with a clear message, no duplicate booking is saved, and the page indicates which slots are still free. | not yet: not checked on the live site |
| R3 | A recreational tennis player can filter the overview of tennis courts by court characteristics such as playing surface and indoor or outdoor location. | Task 2 (finding a suitable tennis court by filtering available options). Recreational tennis players need to quickly find courts matching their preferences without inspecting every court individually. Evidence: to collect by asking potential users which court characteristics matter most before finalising the filters. | On `/courts`, select a playing surface (such as "Clay") and location (such as "Outdoor") in the filters: only tennis courts matching those characteristics remain visible in the list. | not yet: not checked on the live site |
| R4 | Before reserving, a visitor can view each court's characteristics and facilities, and can also see which tennis courts offer a specific facility. | Task 2 (finding a suitable tennis court); players need to compare court types and facilities (such as floodlights or wheelchair access) before choosing where to play. Evidence: learned from Playtomic that court characteristics help users decide where to play. | Starting on `/`, open a court detail page to see its playing surface and linked facilities, then open `/facilities` and confirm that the same tennis court is listed under that facility. | not yet: not checked on the live site |
| R5 | A visitor can filter courts and complete a court reservation using only the keyboard, always seeing which field or button has focus, with every form field showing a visible label, and use the site on a phone screen without horizontal scrolling. | Accessibility: every recreational tennis player must be able to find and book a court on mobile devices or without using a mouse. Evidence: standard accessibility requirement, to verify during usability testing. | Resize the browser to 375px width and complete a reservation on `/book` using only Tab, Enter, and arrow keys: the focus indicator is always visible, every input field keeps a visible label, and no horizontal scrolling occurs. | not yet: not checked on the live site |
| R6 | All contact and reservation e-mail addresses on the live site end in .example, and no real personal data or online payment details are collected. | Privacy: protects visitors on a student test prototype and meets the project constraints (test data only, no payments). Evidence: project brief constraints. | Inspect `/contact`, `/book`, and saved reservations in `/admin` on the live site: every e-mail address ends in .example and no payment fields exist. | not yet: not checked on the live site |
| R7 | Filtering the tennis courts overview and loading court detail pages responds quickly without noticeable delay. | Speed: recreational tennis players checking availability and booking a court need a fast, responsive experience so they do not abandon the reservation process. Evidence: identified in Task 2 failure impact in the project brief. | On `/courts`, toggle court filters and open a court detail page on a standard connection: results update within 1 second without errors. | not yet: not checked on the live site |
