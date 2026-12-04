# Images used in the Calm Mind Hub website

The website uses 16 real photos taken by photographers. There are no emojis and no drawn (SVG) pictures.
The photo files are in `calm-mind-hub-website/images/`. This folder has copies of them.

All photos are from **Pexels** (pexels.com). The Pexels licence allows free use, and credit is not required, but the photographers are listed below for the references.

| File | Where it is used | Alt text | Photographer | Pexels photo |
|---|---|---|---|---|
| `hero.jpg` | Top of the Home page (hero) | "A group of neighbours laughing together outside" | Ivan S | https://www.pexels.com/photo/8117545/ |
| `mind.jpg` | "Mind & Mood" card (Home) | "Two women chatting over a cup of tea" | Thirdman | https://www.pexels.com/photo/7659464/ |
| `move.jpg` | "Moving Body" card (Home) | "A group of friends walking together in a green park" | MART PRODUCTION | https://www.pexels.com/photo/8121667/ |
| `family.jpg` | "Supported Family" card (Home) | "A mother and son playing in autumn leaves" | Yan Krukau | https://www.pexels.com/photo/6209906/ |
| `rosalind.jpg` | Rosalind's story (Home and Stories) | "An older woman out walking in a park" | Anastasia Shuraeva | https://www.pexels.com/photo/8795589/ |
| `glow-room.jpg` | "The Glow Room opens for winter" (Stories) | "Two people holding mugs of hot chocolate" | Julia Filirovska | https://www.pexels.com/photo/8257939/ |
| `kofi.jpg` | "Kofi's story" (Stories) | "A young man talking with someone in a calm room" | Pavel Danilyuk | https://www.pexels.com/photo/8111270/ |
| `volunteer.jpg` | "Become a Lamplighter volunteer" (Stories) | "Smiling volunteers sorting donated clothes together" | Gustavo Fring | https://www.pexels.com/photo/7156175/ |
| `nowak.jpg` | "The Nowak family find their feet" (Stories) | "A family of four relaxing together at home" | Alena Darmel | https://www.pexels.com/photo/7642100/ |
| `tech-tea.jpg` | "Tech Tea Club reaches 150 visitors" (Stories) | "An older man getting help using a tablet" | Kampus Production | https://www.pexels.com/photo/7551607/ |
| `long-table.jpg` | "The Long Table returns" (Stories) | "Friends sharing a meal around a table" | fauxels | https://www.pexels.com/photo/3184177/ |

### Page banner photos
These are shown faded behind the coloured banner at the top of each page. They are decoration only, so their alt text is empty.

| File | Page | Alt text | Photographer | Pexels photo |
|---|---|---|---|---|
| `banner-services.jpg` | Services | empty (decorative) | Tima Miroshnichenko | https://www.pexels.com/photo/5711023/ |
| `banner-events.jpg` | Events | empty (decorative) | Centre for Ageing Better | https://www.pexels.com/photo/11674389/ |
| `banner-booking.jpg` | Book a place | empty (decorative) | Ринат Мустафин (Rinat Mustafin) | https://www.pexels.com/photo/12155667/ |
| `banner-contact.jpg` | Contact | empty (decorative) | Yan Krukau | https://www.pexels.com/photo/8867208/ |
| `banner-news.jpg` | Stories | empty (decorative) | Elizabeth Celestino | https://www.pexels.com/photo/36860297/ |

Every content photo has alt text in the HTML that describes it for screen reader users.

Size: content photos are 1000 x 667 pixels and banner photos are 1400 x 933 pixels (JPEG, about 50–200 KB), downloaded 2 December 2026.

## What replaced the emojis
- Dark/light button: now a theme button that shows the current theme, "Light", "Dark" or "Warm". Pressing it moves to the next one
- Topic icons, quick links, filters, buttons and headings: the emoji was removed and the text was kept
- Form errors start with "Error:" instead of a warning sign

## Warm (eye comfort) theme
The third theme uses soft cream and brown colours instead of bright white and blue, which is easier on the eyes in the evening. Photos get a light warm (sepia) tint in this theme. All text in the warm theme passes WCAG AA contrast (lowest values: body text 10.5:1, hint text 6.4:1, links 5.2:1).

## Text over the banner photos
The banner photos sit at 20% opacity behind white and amber text. Automated testing (axe-core) cannot measure text over a photo, so the lightest pixel behind each piece of banner text was measured by hand (2 December 2026). In the Warm theme the amber "Home" link measured 4.26:1 on the Stories page, below the 4.5:1 minimum, so it was changed to a lighter amber (`#FFCF5C`) for that theme only. Every piece of banner text now measures at least 5.1:1 in all three themes.
