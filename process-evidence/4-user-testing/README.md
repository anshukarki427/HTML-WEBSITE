# Stage 4: Peer Usability Testing and Changes

## What I did
- Ran a small informal usability test with two peers, using the prototype on a laptop
- They did short tasks while thinking aloud, and I noted where they hesitated
- Made two changes to the design because of what I saw

## Peer feedback

**Given by:** Pranisha and Sabbir · **Date:** 25 November 2026 · **On:** Version 1 (Lantern House)

| Peer | What happened | My response |
|---|---|---|
| Pranisha | Completed her tasks but struggled to find the list of services. All five topics start closed, so no services are visible until a topic is opened | Added an "All services at a glance" list |
| Sabbir | Found an event with the calendar, but took around 40 seconds and said it was confusing | Made the calendar instructions and messages clearer |

After the test I looked at the calendar again and found the likely causes: the instructions were in small text below it, the result message did not say which date was chosen, and an active category filter could leave a day showing no events.

## Changes made (26 November 2026)

### 1. "All services at a glance" (from Pranisha's feedback)
A box near the top of the Services page lists every service under its topic. Pressing a name opens the right topic and highlights that service. The page introduction changed from "Press a topic to open it" to "See the full list of services below".

**Before**
![Services before: every topic closed](before-after/before-services.png)

**After**
![Services after: All services at a glance list](before-after/after-services.png)

### 2. Clearer calendar (from Sabbir's feedback)
- Instructions moved above the calendar
- The message now names the date, e.g. "Showing 1 event on 12 December"
- The selected day gets a white outline
- Choosing a day resets the category filter, so a day never shows "no events" by mistake

**Before**
![Calendar before](before-after/before-calendar.png)

**After**
![Calendar after: clearer instructions and message](before-after/after-calendar.png)

## Reflection
In my own heuristic review I had rated the hidden accordion content as only a minor problem (severity 1). Watching Pranisha showed it was more serious, so I raised it to 3. Two students is a very small sample, and both are confident online, so the results do not represent older users like Margaret. But it showed me something my own review had missed.

**Next:** final improvements, then a full accessibility check.
