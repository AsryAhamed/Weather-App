import React from 'react';

const Forecast = ({ items }) => {
  return (
    <div className="mt-8">
      <div className="flex items-center justify-start mt-6">
        <p className="text-white font-medium uppercase">5-Day Forecast</p>
      </div>
      <hr className="my-2 border-gray-500" />

      <div className="flex flex-row items-center justify-between text-white overflow-x-auto gap-4">
        {items.map((item, index) => (
          <div key={index} className="glass-panel p-4 flex flex-col items-center justify-center min-w-[100px] cursor-pointer hover:scale-105 transition">
            <p className="font-light text-sm">
                {new Date(item.date).toLocaleDateString("en-US", { weekday: 'short' })}
            </p>
            <img src={`http://openweathermap.org/img/wn/${item.icon}@2x.png`} className="w-12 my-1" alt="" />
            <p className="font-medium">{Math.round(item.temp)}°</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;