import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Fetch current weather
export const getWeatherData = async (infoType, searchParams) => {
  const url = new URL(BASE_URL + "/" + infoType);
  url.search = new URLSearchParams({ ...searchParams, appid: API_KEY });

  return axios.get(url.toString()).then((res) => res.data);
};

// Format data for the UI
export const formatCurrentWeather = (data) => {
  const {
    coord: { lat, lon },
    main: { temp, feels_like, temp_min, temp_max, humidity, pressure },
    name,
    dt,
    sys: { country, sunrise, sunset },
    weather,
    wind: { speed },
  } = data;

  const { main: details, icon } = weather[0];

  return { lat, lon, temp, feels_like, temp_min, temp_max, humidity, pressure, name, dt, country, sunrise, sunset, details, icon, speed };
};

export const formatForecastWeather = (data) => {
  let { list, city } = data;
  
  // Filter to get one forecast per day (e.g., at 12:00 PM)
  const daily = list.filter((reading) => reading.dt_txt.includes("12:00:00")).map(d => {
    return {
        temp: d.main.temp,
        title: d.dt_txt, // raw date string
        icon: d.weather[0].icon,
        date: d.dt_txt
    }
  });

  return { daily, timezone: city.timezone };
};