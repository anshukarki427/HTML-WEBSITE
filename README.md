# Calm Mind Hub – Hackney Community Wellbeing Hub, London

Website prototype for 505IT HCI and Web Development.
Built with HTML, CSS and JavaScript only (no frameworks).

## How to open the website

1. Unzip the folder.
2. Open the `calm-mind-hub-website` folder.
3. Double-click **`index.html`**. It opens in your web browser (Chrome, Edge, Firefox or Safari).

You do not need to install anything. The fonts load from Google Fonts when there is
internet. Without internet, the site still works and uses backup fonts.

## Pages and what to try

| Page | File | What to try |
|---|---|---|
| Home | `index.html` | "How can we help" boxes, service cards, upcoming events |
| Services | `services.html` | Press a topic to open or close it (accordion). Type in the search box. "Open all" / "Close all" |
| Events | `events.html` | Filter buttons. Press a yellow date on the calendar. Use › to see January |
| Book a place | `booking.html` | 3-step booking form. Press "Next step" with empty boxes to see the error messages |
| Stories | `news.html` | "Read more" buttons |
| Contact | `contact.html` | Urgent help box, contact form with checks, questions (FAQ) |

On every page:
- **Menu** button (hamburger menu) appears on phones and small windows.
- **A+** button makes the text bigger. The website remembers this choice.
- **Theme** button (shows "Light", "Dark" or "Warm") changes the colours. Press it to move to the next theme. "Warm" is an eye-comfort theme with soft cream and brown colours. The website remembers this choice too.
- Press the `Tab` key once to see the **"Skip to main content"** link.
- Everything works with the keyboard only (`Tab`, `Shift + Tab`, `Enter`, `Space`).

To see the phone view on a computer: press `F12`, then click the phone icon at the top of the panel.

## Files

```
calm-mind-hub-website/
├── index.html       Home page
├── services.html    Services (accordion)
├── events.html      Events calendar and list
├── booking.html     3-step booking form
├── news.html        Stories and news (cards)
├── contact.html     Contact form, urgent help, FAQ
├── images/        16 photos (from Pexels, free to use)
├── css/
│   └── style.css    All the styles for every page
└── js/
    ├── main.js      Menu, A+ and theme buttons, read more, contact form (every page)
    ├── services.js  Accordion and search
    ├── events.js    Filter buttons and calendar
    └── booking.js   Booking form steps
```

## Notes

- This is a prototype. Forms do not send information anywhere. They only show a message on the screen.
- Calm Mind Hub, its street address (7 Kestrel Row), the people and the stories are all made up.
  Hackney, the River Lea, Springfield Park and Hackney Marshes are real places in London.
- The phone numbers 020 7946 0482 and 07700 900 318 are from Ofcom's
  "drama" ranges, so they are not real numbers.
- The emergency numbers (999, NHS 111 and Samaritans 116 123) are real UK numbers.
- All photos are real photos from Pexels (pexels.com), which are free to use. Photographers: Ivan S, Thirdman, MART PRODUCTION, Yan Krukau, Anastasia Shuraeva, Julia Filirovska, Pavel Danilyuk, Gustavo Fring, Alena Darmel, Kampus Production, fauxels, Tima Miroshnichenko, Centre for Ageing Better, Rinat Mustafin and Elizabeth Celestino.
