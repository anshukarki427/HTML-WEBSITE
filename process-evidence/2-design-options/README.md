# Stage 2: Three Design Options

*Date: 25 November 2026*

> The wireframe images below were drawn digitally on 27 November 2026 to record the three options clearly.

## What I did
- Sketched three different UI options as lo-fi wireframes (desktop and mobile)
- Walked through each option as my personas to find problems
- Compared the options against the brief and the persona needs

## Option A: Card-based dashboard
Everything on one busy home page as a grid of equal cards (services, events, news, contact).

![Option A wireframe](images/option-a.png)

## Option B: Accordion directory with a calendar
Services grouped into topics that open one at a time (accordion), and events shown on a month calendar next to a list of event cards.

![Option B wireframe](images/option-b.png)

## Option C: Task-led wizard
The site starts with one question ("What do you need help with?") and leads users through choice screens.

![Option C wireframe](images/option-c.png)

## Comparison

| Criteria | A: Card dashboard | B: Accordion + calendar | C: Task-led wizard |
|---|---|---|---|
| Easy for first-time / low digital literacy users | Low – too many choices at once | High – clear topics, one at a time | High – one question at a time |
| Speed for confident users | High | High | Low – must go through every step |
| Mobile experience | Medium – very long scroll | High – compact, opens on demand | High |
| Accessibility risk | Medium | Low if ARIA is used correctly | Medium – complex state to manage |
| Supports all six required features | Yes | Yes | Partly – news is hard to place |

**Result:** I chose **Option B**, but kept the best parts of the others:
- from Option A, cards only where people want to scan (home page, event list, stories)
- from Option C, a guided step-by-step flow only for booking (a three-step wizard)

## Reflection
Walking through Option A as Margaret, nothing stood out as the place to start. Option C was simple but would frustrate Aisha, who already knows what she wants. Option B balanced both. Its main risk is that content hidden inside closed accordion topics can be missed, so I planned clear headings and an "Open all" button.

**Next:** build the first working version of Option B.
