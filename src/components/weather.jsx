
import React, { useEffect, useState, useRef } from 'react';
import './weather.css'
import search_icon from '../assets/search.png'
import clear_icon from '../assets/clear sun.png'
import clouds_icon from '../assets/cloudsky.png'
import drizzlie_icon from '../assets/drizzle.png'
import rain_icon from '../assets/rain.png'
import snow_icon from '../assets/snowy.png'
import wind_icon from '../assets/wind.png'
import humidity_icon from '../assets/humidity.png'

const Weather = () => {
     const inputRef = useRef()
   const [weatherData, setWeatherData] = useState({});


       const allIcons = {
  "01d": clear_icon,
  "01n": clear_icon,
  "02d": clouds_icon,
  "02n": clouds_icon,
  "03d": clouds_icon,
  "03n": clouds_icon,
  "09d": drizzlie_icon,
  "09n": drizzlie_icon,
  "10d": rain_icon,
  "10n": rain_icon,
  "11d": rain_icon,
  "11n": rain_icon,
  "13d": snow_icon,
  "13n": snow_icon,
};

      const search = async (city) => {
        if(city === "") {
          alert("Please enter a city name");
          return;
        }
        try {
         const url =  `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
        const response = await fetch(url);
        const data = await response.json();
        if(!response.ok) {
          alert("City not found");
          return;
        }
        console.log(data);
        const icon = allIcons[data.weather[0].icon] || clear_icon;
        setWeatherData({
          humidity : data.main.humidity,
          windSpeed : data.wind.speed,
          temprature : Math.floor(data.main.temp),
          location : data.name,
          icon   : icon

        })
       
        } 
        
        catch (error) {
          setWeatherData({});
          console.error("Error fetching weather data:", error);
        }
      }

    useEffect (() => {
      search("Pakistan");
    }, [])

  return (
    <div className='weather'>
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder='Enter city name'/>
        <button><img src={search_icon} alt="search" onClick={() => search(inputRef.current.value)} /></button>    
      </div>
      {weatherData.icon?<>
        <img src={weatherData.icon} alt="clear" className='weather-icon'/>
      <p className='temprature'>{weatherData.temprature}°C</p>
      <p className='location'>{weatherData.location}</p>

      <div className="weather-data">
        <div className='col'>
          <img src={humidity_icon} alt="humidity" />
          <p>{weatherData.humidity}%</p>
          <span>Humidity</span>
        </div>

        <div className='col'>
          <img src={wind_icon} alt="wind" />
          <p>{weatherData.windSpeed}km/h</p>
          <span>Wind Speed</span>
        </div>
      </div>
          </>:<></> }
      
    </div>
  )
}

export default Weather
