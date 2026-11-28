import { useEffect, useState } from 'react';

// Open-Meteo is free to use for this practice project and does not need an API key.
const weatherWords = {
  0: 'Clear sky', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Cloudy',
  45: 'Foggy', 48: 'Foggy', 51: 'Light drizzle', 53: 'Drizzle', 55: 'Heavy drizzle',
  61: 'Light rain', 63: 'Rain', 65: 'Heavy rain', 71: 'Light snow', 73: 'Snow',
  75: 'Heavy snow', 80: 'Rain showers', 81: 'Rain showers', 82: 'Heavy showers',
  95: 'Thunderstorm', 96: 'Thunderstorm', 99: 'Thunderstorm',
};

function weatherIcon(code) {
  if (code === 0 || code === 1) return '☀️';
  if (code === 2) return '⛅';
  if (code === 3 || code === 45 || code === 48) return '☁️';
  if (code >= 71 && code <= 77) return '❄️';
  if (code >= 95) return '⛈️';
  if (code >= 51) return '🌧️';
  return '🌤️';
}

function App() {
  const [city, setCity] = useState('Lagos');
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState('C');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [recentCities, setRecentCities] = useState(() => {
    return JSON.parse(localStorage.getItem('weatherRecentCities') || '[]');
  });

  async function getWeather(cityName) {
    if (!cityName.trim()) {
      setError('Please enter a city name.');
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      // First find the city's latitude and longitude.
      const cityResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`,
      );
      if (!cityResponse.ok) throw new Error('Could not search for that city. Please try again.');
      const cityData = await cityResponse.json();
      const place = cityData.results?.[0];
      if (!place) throw new Error('City not found. Check the spelling and try again.');

      // Then ask the weather service for current conditions and the next five days.
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`,
      );
      if (!weatherResponse.ok) throw new Error('Weather service is unavailable. Please try again later.');
      const weatherData = await weatherResponse.json();

      setWeather({ ...weatherData, place });
      setCity(place.name);
      const updatedCities = [place.name, ...recentCities.filter((name) => name.toLowerCase() !== place.name.toLowerCase())].slice(0, 5);
      setRecentCities(updatedCities);
      localStorage.setItem('weatherRecentCities', JSON.stringify(updatedCities));
    } catch (problem) {
      if (problem instanceof TypeError) setError('Could not connect. Check your internet and try again.');
      else setError(problem.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  // Try the browser's location once when the app opens.
  useEffect(() => {
    if (!navigator.geolocation) {
      getWeather('Lagos');
      return;
    }
    navigator.geolocation.getCurrentPosition(async (position) => {
      setLoading(true);
      try {
        const { latitude, longitude } = position.coords;
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`,
        );
        if (!response.ok) throw new Error('Weather service is unavailable.');
        const data = await response.json();
        setWeather({ ...data, place: { name: 'Your location', admin1: '' } });
        setCity('Your location');
      } catch {
        setError('Could not load your local weather. Search for a city instead.');
      } finally {
        setLoading(false);
      }
    }, () => {
      // If location is not shared, show Lagos as a useful starting point.
      getWeather('Lagos');
    });
  }, []);

  function showTemperature(celsius) {
    const value = unit === 'C' ? celsius : (celsius * 9) / 5 + 32;
    return `${Math.round(value)}°`;
  }

  function dayName(date) {
    return new Date(`${date}T12:00:00`).toLocaleDateString('en', { weekday: 'short' });
  }

  function submitSearch(event) {
    event.preventDefault();
    getWeather(city);
  }

  return (
    <main className="weather-app">
      <header className="top-bar">
        <a className="brand" href="#home">Weather <span>by AA</span></a>
        <span className="top-note">Made with curiosity in Nigeria</span>
      </header>

      <section className="welcome" id="home">
        <p className="eyebrow">A LITTLE WEATHER CHECK-IN</p>
        <h1>Before you head out,<br /><span>check the sky.</span></h1>
        <p className="welcome-copy">From a bright Lagos afternoon to a rainy morning in Abuja, get a quick feel for the week ahead.</p>

        <form className="search-form" onSubmit={submitSearch}>
          <label className="sr-only" htmlFor="city-search">Search for a city</label>
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input id="city-search" value={city} onChange={(event) => setCity(event.target.value)} placeholder="Search a city — try Lagos or Abuja" />
          <button type="submit" disabled={loading}>{loading ? 'Looking…' : 'Search'}</button>
        </form>

        <div className="recent-searches"><span>{recentCities.length ? 'Recent:' : 'Try:'}</span>{(recentCities.length ? recentCities : ['Lagos', 'Abuja', 'Ibadan', 'Kano']).map((name) => <button type="button" key={name} onClick={() => getWeather(name)}>{name}</button>)}</div>
      </section>

      {error && <p className="message error-message" role="alert">{error}</p>}
      {loading && <p className="message" role="status">Getting the latest weather…</p>}

      {weather && !loading && (
        <section className="results" aria-live="polite">
          <div className="current-card">
            <div className="current-heading">
              <div><p className="eyebrow">RIGHT NOW</p><h2>{weather.place.name}{weather.place.admin1 && weather.place.admin1.toLowerCase() !== weather.place.name.toLowerCase() ? `, ${weather.place.admin1}` : ''}</h2></div>
              <div className="unit-toggle" aria-label="Temperature unit">
                <button className={unit === 'C' ? 'active' : ''} onClick={() => setUnit('C')} aria-pressed={unit === 'C'}>°C</button>
                <button className={unit === 'F' ? 'active' : ''} onClick={() => setUnit('F')} aria-pressed={unit === 'F'}>°F</button>
              </div>
            </div>
            <div className="current-weather">
              <span className="big-icon" aria-hidden="true">{weatherIcon(weather.current.weather_code)}</span>
              <div><p className="temperature">{showTemperature(weather.current.temperature_2m)}</p><p className="condition">{weatherWords[weather.current.weather_code] || 'Changing skies'}</p></div>
            </div>
            <div className="weather-details">
              <div><span>Feels like</span><strong>{showTemperature(weather.current.apparent_temperature)}</strong></div>
              <div><span>Humidity</span><strong>{weather.current.relative_humidity_2m}%</strong></div>
              <div><span>Wind</span><strong>{Math.round(weather.current.wind_speed_10m)} km/h</strong></div>
            </div>
          </div>

          <div className="forecast-heading"><div><p className="eyebrow">AHEAD THIS WEEK</p><h2>5-day forecast</h2></div><span>High &amp; low</span></div>
          <div className="forecast-grid">
            {weather.daily.time.map((date, index) => (
              <article className="forecast-card" key={date}>
                <h3>{index === 0 ? 'Today' : dayName(date)}</h3>
                <span className="forecast-icon" aria-hidden="true">{weatherIcon(weather.daily.weather_code[index])}</span>
                <p>{weatherWords[weather.daily.weather_code[index]] || 'Changing skies'}</p>
                <div className="high-low"><strong>{showTemperature(weather.daily.temperature_2m_max[index])}</strong><span>{showTemperature(weather.daily.temperature_2m_min[index])}</span></div>
              </article>
            ))}
          </div>
        </section>
      )}

      {!weather && !loading && !error && <div className="empty-state"><span aria-hidden="true">🌤️</span><p>Your forecast will show up here.</p></div>}
      <footer><span>Weather by AA</span><span>Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a></span><span>Nigeria 🇳🇬</span></footer>
    </main>
  );
}

export default App;
