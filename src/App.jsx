import React, { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherDetails from './components/WeatherDetails';
import Forecast from './components/Forecast';
import { getWeatherData, formatCurrentWeather, formatForecastWeather } from './services/weatherService';

function App() {
  const [query, setQuery] = useState({ q: 'London' }); // Default city
  const [units, setUnits] = useState('metric'); // 'metric' or 'imperial'
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [bgClass, setBgClass] = useState('from-cyan-700 to-blue-700'); // Default gradient

  // Fetch Weather Data
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // 1. Fetch Current Weather
        const currentData = await getWeatherData('weather', { ...query, units });
        const formattedCurrent = formatCurrentWeather(currentData);
        setWeather(formattedCurrent);

        // 2. Fetch Forecast
        // Note: We use lat/lon from the current weather result to ensure accuracy for the forecast
        const forecastData = await getWeatherData('forecast', { lat: formattedCurrent.lat, lon: formattedCurrent.lon, units });
        const formattedForecast = formatForecastWeather(forecastData);
        setForecast(formattedForecast);

        // 3. Dynamic Background based on temp
        const threshold = units === 'metric' ? 20 : 68;
        if (formattedCurrent.temp <= threshold) setBgClass('from-cyan-700 to-blue-700');
        else setBgClass('from-yellow-700 to-orange-700');

      } catch (error) {
        console.error("Error fetching weather:", error);
        alert("City not found or API error.");
      }
    };

    fetchWeather();
  }, [query, units]);

  // Toggle Units
  const handleUnitChange = (e) => {
    const selectedUnit = e.currentTarget.name;
    if (units !== selectedUnit) setUnits(selectedUnit);
  };

  return (
    <div className={`mx-auto max-w-screen-md mt-4 py-5 px-8 sm:px-16 bg-gradient-to-br h-fit shadow-xl shadow-gray-400 ${bgClass} rounded-lg transition-colors duration-1000`}>
      
      {/* Header & Unit Toggle */}
      <div className="flex flex-row justify-between items-center mb-4">
        <h1 className="text-white text-2xl font-bold">WeatherApp</h1>
        <div className="flex flex-row items-center space-x-2">
            <button 
                name="metric" 
                className={`text-xl font-bold transition hover:scale-125 ${units === 'metric' ? 'text-white' : 'text-gray-400'}`}
                onClick={handleUnitChange}
            >
                °C
            </button>
            <p className="text-xl text-white">|</p>
            <button 
                name="imperial" 
                className={`text-xl font-bold transition hover:scale-125 ${units === 'imperial' ? 'text-white' : 'text-gray-400'}`}
                onClick={handleUnitChange}
            >
                °F
            </button>
        </div>
      </div>

      <SearchBar setQuery={setQuery} />

      {weather && (
        <>
          <CurrentWeather weather={weather} units={units} />
          <WeatherDetails weather={weather} units={units} />
        </>
      )}

      {forecast && <Forecast items={forecast.daily} units={units} />}
    </div>
  );
}

export default App;