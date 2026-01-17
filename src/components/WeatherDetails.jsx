import React from 'react';
import { UilTemperature, UilTear, UilWind, UilSun } from '@iconscout/react-unicons';

const WeatherDetails = ({ weather, units }) => {
  const { feels_like, humidity, speed } = weather;

  // Simple formatter for time

  const stats = [
    { id: 1, icon: UilTemperature, title: "Real Feel", value: `${Math.round(feels_like)}°` },
    { id: 2, icon: UilTear, title: "Humidity", value: `${humidity}%` },
    { id: 3, icon: UilWind, title: "Wind", value: `${speed} ${units === 'metric' ? 'km/h' : 'mph'}` },
  ];

  return (
    <div className="flex flex-row items-center justify-between space-x-2 w-full mt-8 text-white text-sm py-3">
        {stats.map(({id, title, value}) => (
            <div key={id} className="flex flex-col items-center justify-center glass-panel p-4 min-w-[100px]">
                <Icon size={18} className="mr-1 mb-1" />
                <span className="font-light">{title}</span>
                <span className="font-medium ml-1">{value}</span>
            </div>
        ))}
    </div>
  );
};

export default WeatherDetails;