import React from 'react';

function CurrentWeather({ data }) {
  const { main, weather, wind, name, sys } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div className="current-weather">
      <h2>{name}, {sys.country}</h2>
      <div className="weather-main">
        <img src={iconUrl} alt={weather[0].description} />
        <div className="temp">{Math.round(main.temp)}°C</div>
      </div>
      <p>{weather[0].description}</p>
      <p>Humidity: {main.humidity}%</p>
      <p>Wind: {wind.speed} m/s</p>
      <p>Min: {Math.round(main.temp_min)}°C | Max: {Math.round(main.temp_max)}°C</p>
    </div>
  );
}

export default CurrentWeather;
