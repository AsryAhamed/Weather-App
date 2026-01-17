import React from 'react';

const CurrentWeather = ({ weather, units }) => {
  const { details, icon, temp, name, country } = weather;
  const iconUrl = `http://openweathermap.org/img/wn/${icon}@4x.png`;

  return (
    <div>
      <div className="flex items-center justify-center py-6 text-xl text-cyan-300 font-semibold">
        {name}, {country}
      </div>
      
      <div className="flex flex-row items-center justify-between text-white py-3 glass-panel px-10">
        <img src={iconUrl} alt="weather icon" className="w-20" />
        
        <p className="text-5xl font-bold pl-5">
           {Math.round(temp)}°{units === 'metric' ? 'C' : 'F'}
        </p>
        
        <div className="flex flex-col items-end">
           <p className="text-xl font-medium">{details}</p>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;