# Stage 5: Final Version, Evaluation and Reflection

*Date: 27 November 2026*

## What I did
- Removed the animations (swinging lantern, twinkling stars, moving hover effects) to keep the site calm and simple
- Added a separate dark/light theme button (🌙 / ☀️) next to "A+". Both choices are remembered on every page
- Renamed the hub from Lantern House to **Calm Mind Hub** and set it in **Hackney, London**. The mental health topic was renamed "Mind & Mood" so it does not clash with the hub name
- Carried out a heuristic evaluation, a cognitive walkthrough and accessibility checks

## Final prototype

| Desktop | Phone / tablet |
|---|---|
| ![Home page on desktop](images/home-desktop.png) | ![Mobile menu open](images/mobile-menu.png) |
| ![Events page](images/events-desktop.png) | ![Events on a phone](images/events-phone.png) |
| ![Booking step 2 with errors](images/booking-step2.png) | ![Services on a tablet](images/services-tablet.png) |
| ![Services accordion](images/services-accordion.png) | ![Home page in dark mode](images/home-dark.png) |

## Heuristic evaluation (Nielsen's 10 heuristics, severity 0–4)

| Issue found | Heuristic | Severity | Response |
|---|---|---|---|
| Search only matches exact words ("anxiety" finds nothing) | Match between system and real world | 3 | Helpful "nothing matches" message with a phone number; synonyms are future work |
| Calendar only shows December and January | User control and freedom | 2 | Accepted for the prototype; month buttons clearly labelled |
| Refreshing during booking loses the details | Error prevention | 2 | Kept the form to 3 short steps; noted as a limitation |
| Hamburger icon alone may not be recognised by older users | Recognition rather than recall | 2 | Added the word "Menu" next to the icon |
| Accordion content could be missed | Visibility of system status | 1, raised to 3 after testing | "Open all / Close all", +/− signs, and the "at a glance" list (Stage 4) |
| Contact map is only a placeholder | Aesthetic and minimalist design | 1 | Address, bus routes and step-free access written out in text |
| Emergency links on the yellow help box fail contrast (4.41:1) | Accessibility (WCAG 1.4.3) | 3 | Link colour darkened to 6.86:1; re-test passed |

## Cognitive walkthrough: "Book a place on chair yoga" as Margaret
1. **Home page:** she sees "Book a free place", so the first step is clear.
2. **Events page:** she might not know that "Moonlight Stretch" is chair yoga, so the title includes "(chair yoga)" and the card says it is good for older adults.
3. **Book a place:** the link pre-selects the event in step 1, which removes one decision.
4. **Step 2 (details):** every required field has a red star and there is an explanation at the top. An empty field shows its error under the field and moves focus to it.
5. **Step 3:** her answers are shown in a table with "Change" links.
6. **Confirmation:** she gets a booking reference starting with "CMH-".

## Accessibility checks
- **Keyboard only** (Tab, Shift+Tab, Enter, Space): every control could be reached and used, the focus order matched the visual order, and the yellow focus outline was always visible
- **Colour contrast:** body text 14.7:1, hint text 6.5:1, links 5.0:1; in dark mode body text 15.3:1 and links 9.5:1. All pass AA (4.5:1)
- **axe-core** (WCAG 2.2 A and AA) on all six pages in both themes: the first run found one serious problem, the emergency links at 4.41:1. After darkening them to #0A5C60 (6.86:1), the re-run found **0 violations**

![axe-core results after the fix](images/axe-results.png)

## Final reflection
The design moved from a working first version (Stage 3), to changes based on real peer testing (Stage 4), to a calmer final version that is checked for accessibility (Stage 5). The biggest lesson was that my own review underestimated a problem that a real user found within minutes. The main limitations: the site is front-end only (nothing is really sent or saved), the search does not understand similar words, and it has not been tested with older adults or screen reader users.

**Next step:** usability testing with people who match the personas, measured with the System Usability Scale (SUS).
