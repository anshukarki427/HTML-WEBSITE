# Stage 6: Final Update: Photos, Three Colour Themes and Re-testing

*Date: 2 December 2026*

## What I changed
- Replaced the emoji icons and the drawn (SVG) lantern pictures with 16 photos from Pexels (credits in `website images/images-list.md`)
  - Every meaningful photo has descriptive alt text, e.g. "A group of friends walking together in a green park"
  - The faded banner photos at the top of each page are decoration only, so their alt text is empty and screen readers skip them
- Changed the 🌙 / ☀️ dark mode button into a **theme button that cycles Light → Dark → Warm**. It shows the theme name as a word instead of an icon, and the choice is remembered on every page
- Error messages now start with the word "Error:" instead of a ⚠ symbol
- Corrected the home page numbers to match the site: 13 local services and 11 events this winter
- Moved the "Showing 11 events" message above the calendar

![Home page with the new photos](images/home-desktop-photos.png)

![Home page in the Light, Dark and Warm themes](images/home-three-themes.png)

## Re-testing after the changes

**axe-core 4.14.1** (WCAG 2.2 A and AA) on all six pages in all three themes: **18 scans, 0 violations**.

![axe-core results in three themes](images/axe-results-three-themes.png)

**Text over the photo banners.** axe cannot measure text that sits on a photo, so it marks it "needs manual review". I measured the lightest part of the photo behind each piece of banner text:

| Text | Light | Dark | Warm (before fix) | Warm (after fix) |
|---|---|---|---|---|
| "Home" breadcrumb link (amber) | 5.1:1 | 5.1:1 | **4.26:1 (fail)** | 5.1:1 |
| Page heading (white) | 7.33:1 | 7.33:1 | 5.22:1 | 5.22:1 |
| Intro text (white) | 7.63:1 | 7.63:1 | 5.73:1 | 5.73:1 |

**Fix:** in the Warm theme the breadcrumb link is now a lighter amber (`#FFCF5C`), so it measures 5.1:1 (AA needs 4.5:1).

```css
body.warm .breadcrumb a {
  color: #ffcf5c;
}
```

**Warm theme contrast** (lowest values, on the darker cream sections): body text 10.5:1, hint text 6.4:1, links 5.2:1. All pass AA.

## Reflection
Adding photos and a third theme made the site warmer, but every visual change needs re-testing. The automated tool reported 0 violations, yet it could not check text over photos at all. A manual check found a real failure that only appeared in the new Warm theme. Automated testing is a starting point, not proof of accessibility.

## Two alternative prototypes (rough sketches)

To check that my final design was the right choice, I sketched two more ideas and compared them with it. The full write-up is in Appendix D of my report.

### Prototype 1: Map-based finder
Services and events shown as pins on a map of Hackney, with a nearest-first list.

![Prototype 1 sketch](images/proto1-map.png)

### Prototype 2: One-page site
The whole site on one long scrolling page, with sticky jump links.

![Prototype 2 sketch](images/proto2-onepage.png)

### Comparison

| Criteria | Map finder | One-page site | Final version |
|---|---|---|---|
| Easy for low-confidence users (Margaret) | Low | Medium | High |
| Fast for confident users (Aisha) | Medium | Medium | High |
| Calm and private (Daniel) | Low (asks for location) | Medium | High |
| Keyboard and screen reader access | Low | Medium | High (0 axe-core violations) |
| Works on old tablets and phones | Low | Medium | High |
| Fits all six required features | Partly | Yes | Yes |

**Decision:** I kept the final version. The map adds little because almost everything happens in one building, and maps are hard to make accessible. The one-page site shows everything at once, which overloads users like Margaret. The final version keeps a small version of each good idea: events show where they happen, and the "All services at a glance" list shows every service without a long page.
