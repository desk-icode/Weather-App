import { useState } from "react";
import {
  getWeather,
  getForecast,
} from "../services/weatherService";

function useWeather() {
  const [weather, setWeather] =
    useState(null);

  const [forecast, setForecast] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const getWeatherData = async (
    city
  ) => {
    try {
      setLoading(true);
      setError("");

      const weatherData =
        await getWeather(city);

      if (weatherData.cod !== 200) {
        throw new Error(
          "City not found"
        );
      }

      const forecastData =
        await getForecast(city);

      setWeather(weatherData);

      setForecast(
        forecastData.list.slice(0, 5)
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    weather,
    forecast,
    loading,
    error,
    getWeatherData,
  };
}

export default useWeather;