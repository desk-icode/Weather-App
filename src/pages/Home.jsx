import { useState } from "react";
import Header from "../components/Header/Header";
import SearchBar from "../components/SearchBar/SearchBar";
import WeatherCard from "../components/WeatherCard/WeatherCard";
import Forecast from "../components/Forecast/Forecast";
import Loader from "../components/Loader/Loader";
import ErrorMessage from "../components/ErrorMessage/ErrorMessage";
import useWeather from "../hooks/useWeather";
import "./Home.css";

function Home() {
  const [city, setCity] = useState("");

  const {
    weather,
    forecast,
    loading,
    error,
    getWeatherData,
  } = useWeather();

  const searchWeather = () => {
    if (!city) return;
    getWeatherData(city);
  };

  return (
    <div className="home">
      <Header />

      <SearchBar
        city={city}
        setCity={setCity}
        searchWeather={searchWeather}
      />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {weather && <WeatherCard weather={weather} />}

      {forecast.length > 0 && (
        <Forecast forecast={forecast} />
      )}
    </div>
  );
}

export default Home;