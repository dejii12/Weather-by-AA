# Weather by AA

A small weather app made while learning React, with Lagos-inspired earthy colors and a few Nigerian cities ready to try. It uses simple state, one main component, and a few helper functions so the code is approachable for a beginner.

## Run it on a Mac

Double-click `Start Weather by AA.command`. The first time, it installs the app's packages, then opens the weather app in your browser. Leave the Terminal window open while using the app; close it to stop the app.

You can also open this folder in VS Code, choose Terminal → New Terminal, run `npm install` once, then run `npm run dev` and open the local address it shows.

Opening `index.html` directly will show an error because React needs the local app server to start first.

## What it does

- Search for a city and see current temperature, conditions, humidity, wind, and feels-like temperature.
- See a five-day forecast.
- Switch between Celsius and Fahrenheit.
- See loading and error messages while weather is fetched.
- Try to use your location on first load (allow the browser prompt); Lagos is the starting city if location is unavailable or declined.
- Keep the five most recent city searches in this browser.

Weather comes from Open-Meteo's free geocoding and forecast APIs. This project does not need an API key. It needs an internet connection to search and load forecasts.

## A few things to learn from

- `src/App.jsx` contains the search, API requests, React state, and the weather cards.
- `src/style.css` contains the page styling and mobile layout.
- `src/main.jsx` starts the React app.

The code is intentionally kept fairly simple. When learning, try changing the colors, adding a new weather detail, or splitting one section into its own component.
