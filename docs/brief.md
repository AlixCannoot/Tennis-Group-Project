# Project brief
written by Eline & Alix

The short description of your site: who it is for and what it does. Its reader has never seen your
site, so write what a stranger needs to understand it. Keep the brief
to one page; the details belong in `docs/requirements.md`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## What the site is for

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the promise the site makes as one sentence, in the form given below. The
sentence names no feature and no product. Then describe the organisation or topic the site is about.
Choose a real organisation only if it knows about the project and agrees.

**Example:** Millbrook Library's events help people in the city to reserve a seat at a free event,
so that the library knows before each event how many people are coming. Millbrook Library is a
made-up city library. It runs author talks, a reading group and story hours for children.

</td></tr></table>

- **The promise:** Our Tennis club helps recreational tennis players to find and reserve a suitable tennis court, so that the club can manage its court availability and reservations efficiently.
- **Who runs it:** A fictional tennis club managed by a small team responsible for court reservations and daily operations.
- **What it offers:** Tennis courts with different characteristics, available for reservation at specific dates and times.
- **Real or made up:** made up

## Its users

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per kind of user. Two or three kinds are enough.

A team fills in the two other tables too: two comparable sites that serve similar users, and the
questions the team cannot answer yet. Working alone, you may delete those two tables.

**Example:** A parent looks for a story hour and reserves two seats, so that the family knows it has
a place. The events coordinator opens the reservations of an event, so that she knows how many chairs
to set out. Not known yet: how many people come without a reservation. We will ask the coordinator to
count them at two events.

</td></tr></table>

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| Recreational tennis players | Find and reserve an available tennis court for a specific date and time slot. | A saved reservation with a confirmed date, time and court |
| A saved reservation with a confirmed date, time and court | View reservations and manage court availability | An overview of bookings and available courts |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| https://playtomic.be/tennis/ | 1 december 2026 | Users can explore tennis courts and different playing surfaces, which makes court characteristics useful information when choosing where to play. |
| https://www.tennisenpadelvlaanderen.be/tennis | 1 december 2026 | Court reservations can be organised around selecting a date and an available time slot. |

| What we do not know yet | How and when we will find out |
| --- | --- |
| Whether first-time visitors notice which time slots are already full without getting confused | Tested during round 1 of usability testing (D6) and refined; we will retest after updating the booking flow.|
|How easily users can combine court filters (such as surface and indoor/outdoor) when choosing a court| Observe users completing Task 2 during the second round of usability testing before the final hand-in.|

## The two tasks, ranked

<table width="100%"><tr></tr><tr><td>

**Guidance.** Task 1 is the primary task: the task that must work before anything else. Write each
task as an action, with its type. The four types:
- **Informational:** the user finds and understands something.
- **Transactional:** the user sends something that the site saves, such as a reservation.
- **Application:** the user does ongoing work on information that changes.
- **Platform:** users create content and interact with each other.

Your two tasks have different types, and at least one is transactional. For each task, say what users
lose when it fails. Then say in two or three sentences why task 1 must work first.

**Example:** 1. Reserve a seat at an event (transactional). Outcome: the reservation is saved for an
event that still had a seat, and the user sees an honest confirmation. When it fails, the library
does not know how many people are coming. 2. Find the events of this month that suit you
(informational). Outcome: the user knows the date, the place and the age group of each event. When it
fails, a user can still ask at the library's desk. Reserving must work first, because nothing else
tells the library how many people are coming.

</td></tr></table>

1. **Task 1 (the primary task):** reserve an available tennis court
   - **Type:** transactional
   - **Outcome:** The user has a saved reservation for a selected court, date and time, and receives a clear on-screen confirmation
   - **When it fails:** The user cannot reliably secure a court, and the tennis centre cannot accurately manage reservations.
2. **Task 2:** Find a suitable tennis court by filtering the available options
   - **Type:** informational
   - **Outcome:** The user finds courts matching their preferences and can compare their characteristics and availability.
   - **When it fails:** Users may have difficulty identifying a suitable court and may abandon the booking process.
**Why task 1 must work first:** The reservation function is the main purpose of the website. Users must be able to book an available court reliably before the tennis centre can depend on the website to manage reservations. The informational task supports this process by helping users choose the right court.

## Constraints

<table width="100%"><tr></tr><tr><td>

**Guidance.** A constraint must hold whatever is built. The first three lines below are the
project's own limits: keep them. In the last line, add what the organisation can and cannot do, in
people, time and budget. If you have nothing to add, write "None".

**Example:** Millbrook Library has one events coordinator and no budget for paid software this year.

</td></tr></table>

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- none

## Not in this version

<table width="100%"><tr></tr><tr><td>

**Guidance.** List what you decided to leave out, so that nobody mistakes it for something
forgotten. Give each item its reason, and the condition under which you would look at it again. Two
or three rows are usual.

**Example:** No waiting list for full events: we found no need for one yet. We look at it again if
events are full more than a week before they take place.

</td></tr></table>

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Online payments | We found no need for it yet. You can pay at the counter | When the club grows a lot. |
| Automatic e-mail confirmations | On-screen confirmation is sufficient. | If it becomes unclear whether customers have booked it correctly. |
| Players accounts and membership subscriptions | We want a recreational space, where people with and without experience can book a court | We get a high demand for it. |
