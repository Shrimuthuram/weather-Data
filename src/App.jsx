/*  89af34f18d9ae8c026be3dc9ef538793 -- thisis the API for weather fetchingggg-
-----------------------------------------------------------------------------------------------------------------

yesterday code on 11/03/2026&*/
/*import React, { useState } from 'react'

const App = () => {

  const [city, setcity] = useState("")
  const [weatherdata, setweatherdata] = useState("")

  const API_key="89af34f18d9ae8c026be3dc9ef538793"

  const fetchweatherdata = async () => {
    const responsedata = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_key}`)
    const jsondata = await responsedata.json()
    setweatherdata(jsondata)
  }

  return (
    <div>
      <h1>WEATHER APP</h1>

      <input
        type="text"
        placeholder="Enter the city"
        onChange={(e)=>setcity(e.target.value)}
      />

      <button onClick={fetchweatherdata}>Get Weather</button>

    </div>
  )
}

export default App */

import React from 'react'
import { useState } from 'react'
import './App.css'

const App = () => {
  const [city, setCity] = useState("pondicherry")
  const [data, setData] = useState(null)
  const API_key = "ca427278acac9e99cb0ae17383e7823d"
  
  const fetchingdata = async() => {
    try{
      const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_key}`)
      const result = await response.json()
      setData(result)
    } catch (error) {
      console.error("invalid city")
    }
  };

  // Process forecast data to get one entry per day (using noon data)
  const getDailyForecasts = () => {
    if (!data || !data.list) return []
    
    const dailyData = {}
    data.list.forEach(item => {
      const date = new Date(item.dt * 1000)
      const dateKey = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      const hour = date.getHours()
      
      // Prefer data around noon (12pm)
      if (!dailyData[dateKey] || Math.abs(hour - 12) < Math.abs(dailyData[dateKey].hour - 12)) {
        dailyData[dateKey] = {
          ...item,
          hour: hour,
          dateKey: dateKey,
          dayName: date.toLocaleDateString('en-US', { weekday: 'short' })
        }
      }
    })
    
    return Object.values(dailyData).slice(1) // Skip today (first entry)
  }

  const dailyForecasts = data ? getDailyForecasts() : []

  // Get hourly forecasts (next 24 hours / 8 entries of 3-hour intervals)
  const getHourlyForecasts = () => {
    if (!data || !data.list) return []
    return data.list.slice(0, 8) // Get first 8 entries (24 hours)
  }

  const hourlyForecasts = data ? getHourlyForecasts() : []

  return (
    <div className="app-container">
      <div className="search-container">
        <input 
          type="text" 
          placeholder="Enter city" 
          onChange={(e) => setCity(e.target.value)}
          className="search-input"
        />
        <button onClick={fetchingdata} className="search-button">Get Weather</button>
      </div>
      
      {data && data.list && (
        <div className="weather-layout">
          {/* Left Side - Today's Weather */}
          <div className="left-column">
            <div className="today-weather">
              <h1 className="city-name">{data.city.name}, {data.city.country}</h1>
              <div className="today-date">
                {new Date(data.list[0].dt * 1000).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
              <div className="weather-icon">
                <img 
                  src={`https://openweathermap.org/img/wn/${data.list[0].weather[0].icon}@4x.png`}
                  alt={data.list[0].weather[0].description}
                />
              </div>
              <div className="today-temp">
                {(data.list[0].main.temp - 273.15).toFixed(1)}°C
              </div>
              <p className="today-description">
                {data.list[0].weather[0].description}
              </p>
              <div className="today-details">
                <div className="detail-item">
                  <span className="detail-label">Feels like</span>
                  <span className="detail-value">{(data.list[0].main.feels_like - 273.15).toFixed(1)}°C</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Humidity</span>
                  <span className="detail-value">{data.list[0].main.humidity}%</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Wind Speed</span>
                  <span className="detail-value">{data.list[0].wind.speed} m/s</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Pressure</span>
                  <span className="detail-value">{data.list[0].main.pressure} hPa</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Forecasts */}
          <div className="right-column">
            {/* Top Right - Multi-Day Forecast */}
            {dailyForecasts.length > 0 && (
              <div className="forecast-section">
                <h2 className="forecast-title">Next Days Forecast</h2>
                <div className="forecast-grid">
                  {dailyForecasts.map((forecast, index) => (
                    <div key={index} className="forecast-card">
                      <div className="forecast-day">{forecast.dayName}</div>
                      <div className="forecast-date">{forecast.dateKey}</div>
                      <img 
                        src={`https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`}
                        alt={forecast.weather[0].description}
                        className="forecast-icon"
                      />
                      <div className="forecast-temp">
                        {(forecast.main.temp - 273.15).toFixed(1)}°C
                      </div>
                      <div className="forecast-description">
                        {forecast.weather[0].description}
                      </div>
                      <div className="forecast-details">
                        <div>💧 {forecast.main.humidity}%</div>
                        <div>💨 {forecast.wind.speed} m/s</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Right - Hourly Forecast */}
            {hourlyForecasts.length > 0 && (
              <div className="hourly-section">
                <h2 className="forecast-title">Hourly Forecast</h2>
                <div className="hourly-container">
                  {hourlyForecasts.map((forecast, index) => {
                    const time = new Date(forecast.dt * 1000)
                    const hours = time.getHours()
                    const ampm = hours >= 12 ? 'PM' : 'AM'
                    const displayHours = hours % 12 || 12
                    
                    return (
                      <div key={index} className="hourly-card">
                        <div className="hourly-time">
                          {displayHours}:00 {ampm}
                        </div>
                        <img 
                          src={`https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`}
                          alt={forecast.weather[0].description}
                          className="hourly-icon"
                        />
                        <div className="hourly-temp">
                          {(forecast.main.temp - 273.15).toFixed(1)}°C
                        </div>
                        <div className="hourly-description">
                          {forecast.weather[0].main}
                        </div>
                        <div className="hourly-details">
                          <div>💧 {forecast.main.humidity}%</div>
                          <div>💨 {forecast.wind.speed} m/s</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App