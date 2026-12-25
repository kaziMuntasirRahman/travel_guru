# Travel Guru

A travel booking web app built with React + Vite. Browse destinations around Bangladesh, pick travel dates, and search for places to stay — currently showcasing Cox&apos;s Bazar, home of the world&apos;s longest natural sandy beach.

## Features

- Destination home page with a hero slider
- Booking page with date picker and guest selection
- Hotel search results with:
  - Search stays by name or amenity (e.g. "WiFi", "Pool")
  - Sort by price (low to high or high to low) or top rated
  - Minimum-guests filter (2+, 4+ or 6+), maximum-price filter (up to $30, $40 or $60 per night) and a clear-filters button
  - Save a stay on its card; saved stays stay saved after reload (localStorage)
  - Live result count and an empty state when nothing matches
- Login and registration pages with social login

## Tech stack

- React 18 + Vite
- React Router 6
- Tailwind CSS + DaisyUI
- react-datepicker / react-calendar

## Run locally

```bash
npm install
npm run dev
```

## Changelog

### v0.3.0 — 25 Dec 2026

- Added a maximum-price filter to the hotel search page, included in clear filters.
- Added a Save stay button on each hotel card, persisted in localStorage.

### v0.2.0 — 21 Dec 2026

- Added a minimum-guests filter, top-rated sorting and a clear-filters button to the hotel search page.
- Hotel card images now lazy-load, and ratings show one decimal place with the review count.


### v0.1.0 — 9 Dec 2026

- Hotel search results are now data-driven: `HotelCart` renders any hotel passed in as a prop instead of one hardcoded card.
- Added search by stay name or amenity, price sorting (low to high / high to low), a live stays count and an empty state to the search page.
- Fixed the hotel card showing "4 guest" four times (now guests / bedrooms / beds / baths), the "Wif" and "Cancellation fexibility availiable" typos, and added alt text to card images.
