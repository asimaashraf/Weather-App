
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
   const [errorMessage, setErrorMessage] = useState('');
   const [aiAdvice, setAIAdvice] = useState('');
   const [aiAdviceParts, setAIAdviceParts] = useState({
     clothing: '',
     hydration: '',
     precaution: '',
     umbrella: '',
   });
   const [aiError, setAIError] = useState('');
   const [aiLoading, setAILoading] = useState(false);
   const hasAIAdvice = Boolean(
     aiAdviceParts.clothing ||
     aiAdviceParts.hydration ||
     aiAdviceParts.precaution ||
     aiAdviceParts.umbrella
   );
   const hasAIAttempt = Boolean(aiAdvice || aiError);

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
        const q = city?.toString().trim() || '';
        if (q === "") {
          setErrorMessage('Please enter a city name');
          inputRef.current?.focus();
          return;
        }

        try {
          const url =  `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
          const response = await fetch(url);
          const data = await response.json();

          if (!response.ok) {
            setErrorMessage(data.message || 'City not found');
            inputRef.current?.focus();
            return;
          }

          setErrorMessage('');
          console.log(data);
          const icon = allIcons[data.weather[0].icon] || clear_icon;
          setWeatherData({
            humidity : data.main.humidity,
            windSpeed : data.wind.speed,
            temprature : Math.floor(data.main.temp),
            feelsLike : Math.round(data.main.feels_like),
            location : formatTitleCase(data.name),
            condition : data.weather[0].description,
            icon   : icon

          })

        } catch (error) {
          console.error("Error fetching weather data:", error);
          setErrorMessage('Unable to fetch weather data. Please try again.');
        }
      }

    useEffect (() => {
      search("Pakistan");
    }, [])

    const getAIWeatherAdvice = async () => {
      if (aiLoading) return; // prevent duplicate requests while loading

      if (!weatherData.location) {
        setAIError('Search a city first to get AI advice.');
        return;
      }

      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      if (!apiKey) {
        setAIError('Please add your Groq API key in the .env file.');
        return;
      }

      setAIError('');
      // Preserve previous successful advice if it exists; only clear when none exists
      if (!hasAIAdvice) {
        setAIAdvice('');
        setAIAdviceParts({ clothing: '', hydration: '', precaution: '', umbrella: '' });
      }
      setAILoading(true);

      try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',
            messages: [
              {
                role: 'system',
                content: "You are an AI Weather Assistant.\nBased on the current weather, provide practical advice.\nReturn only these four sections:\n\nClothing:\nHydration:\nPrecaution:\nUmbrella:\n\nEach section must contain only one short sentence.\nKeep the response under 80 words.\nDo not add introductions or conclusions.",
              },
              {
                role: 'user',
                content: `City: ${weatherData.location}\nTemperature: ${weatherData.temprature}°C\nFeels Like: ${weatherData.feelsLike}°C\nHumidity: ${weatherData.humidity}%\nWind Speed: ${weatherData.windSpeed}km/h\nWeather Condition: ${weatherData.condition || ''}`,
              },
            ],
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error?.message || 'Unable to get AI advice.');
        }

        const content = data.choices?.[0]?.message?.content || '';
        setAIAdvice(content);
        setAIAdviceParts(parseAIAdvice(content));
      } catch (error) {
        setAIError('Unable to generate AI advice. Please try again.');
      } finally {
        setAILoading(false);
      }
    }

    const parseAIAdvice = (text) => {
      const parts = {
        clothing: '',
        hydration: '',
        precaution: '',
        umbrella: '',
      };

      const normalized = text.replace(/\r/g, '').trim();
      const lines = normalized.split(/\n+/).map(line => line.trim()).filter(Boolean);

      lines.forEach((line) => {
        const match = line.match(/^(Clothing|Hydration|Precaution|Umbrella)\s*:\s*(.+)$/i);
        if (!match) {
          return;
        }

        const label = match[1].toLowerCase();
        const value = match[2].trim();

        if (label === 'clothing' && !parts.clothing) {
          parts.clothing = value;
        }
        if (label === 'hydration' && !parts.hydration) {
          parts.hydration = value;
        }
        if (label === 'precaution' && !parts.precaution) {
          parts.precaution = value;
        }
        if (label === 'umbrella' && !parts.umbrella) {
          parts.umbrella = value;
        }
      });

      const missing = Object.entries(parts).filter(([, value]) => !value).map(([key]) => key);
      if (missing.length > 0 && lines.length >= 4) {
        const fallbackLines = lines.slice(0, 4);
        const fallbackKeys = ['clothing', 'hydration', 'precaution', 'umbrella'];

        fallbackLines.forEach((line, index) => {
          const normalizedLine = line.replace(/^(Clothing|Hydration|Precaution|Umbrella)\s*:\s*/i, '').trim();
          const key = fallbackKeys[index];
          if (!parts[key]) {
            parts[key] = normalizedLine;
          }
        });
      }

      return parts;
    };

    const formatTitleCase = (value) => {
      return value
        ? value
            .toString()
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ')
        : '';
    };

  return (
    <div className='weather'>
      <div className="search-bar">
        <input
          ref={inputRef}
          type="text"
          placeholder='Enter city name'
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              search(inputRef.current?.value);
            }
          }}
        />
        <button className='search-button' onClick={() => search(inputRef.current.value)}>
          <img src={search_icon} alt="search" />
        </button>
      </div>
      {errorMessage && <p className='inline-error'>{errorMessage}</p>}
      {weatherData.icon ? <>
        <div className='weather-top'>
          <img src={weatherData.icon} alt="weather" className='weather-icon'/>
          <div className='weather-summary'>
            <p className='temprature'>{weatherData.temprature}°C</p>
            <p className='feels-like'>Feels like {weatherData.feelsLike}°C</p>
            <p className='location'>{weatherData.location}</p>
            <p className='condition'>{formatTitleCase(weatherData.condition)}</p>
          </div>
        </div>

        <div className="weather-data">
          <div className='col stat'>
            <img src={humidity_icon} alt='Humidity' />
            <div>
              <span className='stat-label'>Humidity</span>
              <p>{weatherData.humidity}%</p>
            </div>
          </div>

          <div className='col stat'>
            <img src={wind_icon} alt='Wind Speed' />
            <div>
              <span className='stat-label'>Wind Speed</span>
              <p>{weatherData.windSpeed}km/h</p>
            </div>
          </div>

          <div className='col stat'>
            <div className='no-icon'>
              <span className='stat-label'>Feels Like</span>
              <p>{weatherData.feelsLike}°C</p>
            </div>
          </div>
        </div>

        <div className='ai-section'>
          <div className='ai-header'>
            <span className='ai-badge'>✨</span>
            <div>
              <p className='ai-title'>AI Weather Advice</p>
              <p className='ai-hint'>Concise comfort, safety and umbrella tips</p>
            </div>
          </div>

            {hasAIAdvice ? (
            <div className='ai-content'>
              <div className='ai-row'>
                <p className='ai-row-title'>Clothing Advice</p>
                <p className='ai-row-text'>{aiAdviceParts.clothing}</p>
              </div>
              <div className='ai-row'>
                <p className='ai-row-title'>Hydration & Safety</p>
                <p className='ai-row-text'>{aiAdviceParts.hydration}</p>
              </div>
              <div className='ai-row'>
                <p className='ai-row-title'>Rain / Sun Precaution</p>
                <p className='ai-row-text'>{aiAdviceParts.precaution}</p>
              </div>
              <div className='ai-row'>
                <p className='ai-row-title'>Umbrella Recommendation</p>
                <p className='ai-row-text'>{aiAdviceParts.umbrella}</p>
              </div>
            </div>
          ) : null}

          <div className='ai-actions'>
            {!hasAIAdvice && (
              <button className='ai-button primary' onClick={getAIWeatherAdvice} disabled={aiLoading}>
                  {aiLoading ? 'Generating AI Advice...' : '✨ Get AI Weather Advice'}
                </button>
            )}
            {hasAIAdvice && !aiLoading && (
              <button className='ai-button secondary' onClick={getAIWeatherAdvice}>
                Generate Again
              </button>
            )}
          </div>
          {aiError && <p className='ai-error'>{aiError}</p>}
        </div>
      </> : <></>}
    </div>
  )
}

export default Weather
