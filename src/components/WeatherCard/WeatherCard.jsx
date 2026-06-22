import "./WeatherCard.css";

function WeatherCard({ weather }) {
  return (
    <div className="card">
      <h2>{weather.name}</h2>

      <h1>
        {Math.round(weather.main.temp)}°C
      </h1>

      <p>
        {weather.weather[0].description}
      </p>

      <div className="details">
        <div>
          Humidity:
          {weather.main.humidity}%
        </div>

        <div>
          Wind:
          {weather.wind.speed} km/h
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;