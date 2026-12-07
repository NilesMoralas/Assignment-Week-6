import { useState, useEffect } from "react";
import { CITIES, fetchWeather } from "../services/weatherApi";
import useLocalStorage from "../hooks/useLocalStorage";

export default function Home() {
  const [cityName, setCityName] = useState(CITIES[0].name); // default city
  const [unit, setUnit] = useLocalStorage("unit", "C"); // saved preference
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs on first mount and again only when the selected city changes.
  useEffect(() => {
    const controller = new AbortController();
    const city = CITIES.find((c) => c.name === cityName);

    setLoading(true);
    setError("");
    fetchWeather(city, controller.signal)
      .then((data) => setWeather(data))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort(); // cancel stale request
  }, [cityName]);

  const showTemp = (c) =>
    unit === "C" ? `${c.toFixed(1)} °C` : `${(c * 9 / 5 + 32).toFixed(1)} °F`;

  return (
    <section>
      <h1>Weather Dashboard</h1>

      <div className="controls">
        <label htmlFor="city">City: </label>
        <select
          id="city"
          value={cityName}
          onChange={(e) => setCityName(e.target.value)}
        >
          {CITIES.map((c) => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>

        <label htmlFor="unit" className="unit-label">Unit: </label>
        <select id="unit" value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="C">Celsius</option>
          <option value="F">Fahrenheit</option>
        </select>
      </div>

      {loading && <p>Loading weather...</p>}
      {error && <p role="alert" className="error">{error}</p>}

      {!loading && !error && weather && (
        <div className="card">
          <h2>{cityName}</h2>
          <p><strong>Temperature:</strong> {showTemp(weather.temperatureC)}</p>
          <p><strong>Humidity:</strong> {weather.humidity}%</p>
          <p><strong>Conditions:</strong> {weather.conditions}</p>
        </div>
      )}
    </section>
  );
}
