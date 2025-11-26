import React, { useState, useEffect } from 'react';
import SearchBar from './SearchBar';
import CurrentWeather from './CurrentWeather';
import HourlyWeather from './HourlyWeather';
import './App.css';

const API_KEY = import.meta.env.VITE_API_KEY; // Replace with your real API key

function App() {
  const [city, setCity] = useState('el jadida'); // default city
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!city) return;

    setError(''); // reset error

    // Fetch current weather
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`)
      .then(res => res.json())
      .then(data => {
        if (data.cod === 200) {
          setWeather(data);
        } else {
          setError(`Weather API error: ${data.message}`);
          setWeather(null);
        }
      })
      .catch(err => {
        console.error(err);
        setError('Failed to fetch weather data.');
        setWeather(null);
      });

    // Fetch forecast
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`)
      .then(res => res.json())
      .then(data => {
        if (data.cod === "200") {
          setForecast(data.list);
        } else {
          setError(`Forecast API error: ${data.message}`);
          setForecast([]);
        }
      })
      .catch(err => {
        console.error(err);
        setError('Failed to fetch forecast data.');
        setForecast([]);
      });

  }, [city]);

  return (
    <div className="app">
      <h1>Weather App</h1>
      <SearchBar setCity={setCity} />
      
      {error && <p style={{color: 'red'}}>{error}</p>}

      {weather && weather.main && <CurrentWeather data={weather} />}
      {forecast && forecast.length > 0 && <HourlyWeather data={forecast} />}
    </div>
  );
}

export default App;
