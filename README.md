# Janam Kundli

A simple web app that generates a Vedic (sidereal, Lahiri) birth chart from date, time and place of birth.

## Features (Phase 1)

- Birth details form with city search (about 190 built-in places) or manual coordinates and UTC offset
- Lagna (D1) and Navamsa (D9) charts in North Indian and South Indian styles
- Planetary positions table: sign, degree, nakshatra and pada, house, navamsa, retrograde and combust
- Vimshottari Dasha (Mahadasha and Antardasha)
- Short rule-based summary

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

```
index.html        page markup
css/style.css     styles (light theme)
js/cities.js      built-in place list
js/engine.js      calculation engine (Julian day, ayanamsa, planets, Lagna, nakshatra, Dasha)
js/app.js         form, place search, chart drawing, results
```

## Accuracy

`js/engine.js` uses a compact astronomical model (low-precision planetary theory, mean lunar node, Lahiri ayanamsa, whole-sign houses), good to a few arc-minutes. Before real use, replace it with Swiss Ephemeris (`pyswisseph`) behind a small API, or a third-party astrology API.
The engine was checked against a documented reference chart (New Delhi, 15 Aug 1947, 00:00 IST).

## Roadmap

1. Phase 2: user accounts, saved profiles, PDF report, LLM-written explanations on top of the computed data
2. Phase 3: Swiss Ephemeris backend (FastAPI), place search via GeoNames, regional languages, mobile app
