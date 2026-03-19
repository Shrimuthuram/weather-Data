import React, { useState } from 'react';

const Weather = () => {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const API_key = "89af34f18d9ae8c026be3dc9ef538793";

  const fetchWeather = async () => {
    const a = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_key}`
    );
    const b = await a.json();
    setData(b);
  };

  return (
    <div>
      <h2>Weather Data :</h2>

      <input
        type="text"
        placeholder="Enter your City..."
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={fetchWeather}>Submit</button>

      {console.log(data)}
      <marque>

      {data && <h3><h4>city name:</h4>{data.city.name}</h3>}
      {data&&<h4><h5>population</h5>{data.city.population}</h4>}</marque>
      <br />
    </div>
  );
};

export default Weather;