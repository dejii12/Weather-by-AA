# Weather by AA

A simple weather app I am making while learning React. The page has one light green background and starts with Nigerian cities such as Lagos, Abuja, Ibadan, and Kano.

## Run it on a Mac

Double-click `Start Weather by AA.command`. The first time, it installs the app's packages, then opens the weather app in your browser. Leave the Terminal window open while using the app; close it to stop the app.

You can also open this folder in VS Code, choose Terminal → New Terminal, run `npm install` once, then run `npm run dev` and open the local address it shows.

Opening `index.html` directly will show an error because React needs the local app server to start first.

## What it does

- Search for a city and see current temperature, conditions, humidity, wind, and feels-like temperature.
- See a five-day forecast.
- Switch between Celsius and Fahrenheit.
- See loading and error messages while weather is fetched.
- Show Lagos on first load, with quick buttons for other Nigerian cities.
- Keep the five most recent city searches in this browser.

Weather comes from Open-Meteo's free geocoding and forecast APIs. This project does not need an API key. It needs an internet connection to search and load forecasts.

## A few things to learn from

- `src/App.jsx` contains the search, API requests, React state, and the weather cards.
- `src/style.css` contains the page styling and mobile layout.
- `src/main.jsx` starts the React app.

The code is intentionally kept fairly simple. When learning, try changing the colors, adding a new weather detail, or splitting one section into its own component.

## Publish on GitHub Pages

This project is configured for a GitHub repository named `weather-by-aa`. Push the project to the `main` branch, then open the repository's Settings → Pages and choose GitHub Actions as the source. The workflow in `.github/workflows/deploy.yml` builds the app and publishes it automatically. The site address will be `https://YOUR-USERNAME.github.io/weather-by-aa/`.

If you choose a different repository name, update the `base` value in `vite.config.js` to `/<your-repository-name>/` before publishing.

## Put it on Netlify

The `netlify.toml` file tells Netlify how to build the app. Connect your GitHub repository to Netlify and choose **Add new project → Import an existing project**. Netlify will run `npm run build` and publish the `dist` folder. The app uses the normal website address on Netlify, so no API key or extra setup is needed.

Weather data comes from Open-Meteo. The browser needs an internet connection to search cities and get forecasts.
