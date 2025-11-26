import React from 'react';

function HourlyWeather({ data }) {
  return (
    <div className="hourly-forecast">
      {data.slice(0, 8).map((item, index) => {
        const hours = new Date(item.dt * 1000).getHours();
        const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;

        return (
          <div key={index} className="hour">
            <p>{hours}:00</p>
            <img src={iconUrl} alt={item.weather[0].description} />
            <p>{Math.round(item.main.temp)}°C</p>
          </div>
        );
      })}
    </div>
  );
}

export default HourlyWeather;
