import "./Forecast.css";

function Forecast({ forecast }) {
  return (
    <div className="forecast">
      {forecast.map((day, index) => (
        <div
          className="forecast-card"
          key={index}
        >
          <h3>{day.dt_txt}</h3>

          <h2>
            {Math.round(day.main.temp)}°C
          </h2>

          <p>
            {day.weather[0].main}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Forecast;