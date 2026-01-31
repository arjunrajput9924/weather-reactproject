import React, { useEffect, useRef, useState } from 'react';
import './Weather.css';
import search_icon from '../assets/search11.png';
import cloudy_icon from '../assets/cloudy1.png';
import heavyrain_icon from '../assets/heavy-rain1.png';
import snowy_icon from '../assets/snow1.png';
import sun_icon from '../assets/sun1.png';
import weather_icon from '../assets/weather1.png';
import wind_icon from '../assets/wind1.png';
import humidity_icon from '../assets/humidity1.png';

const Weather = () => {
  const inputRef = useRef();
  const [weatherdata, setweatherdata] = useState(false);

  const search = async (city) => {
    if (city === "") {
      alert("Enter City Name Buddy");
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

      const allIcons = {
        "01d": sun_icon,
        "01n": sun_icon,
        "02d": cloudy_icon,
        "02n": cloudy_icon,
        "03d": cloudy_icon,
        "03n": cloudy_icon,
        "04d": weather_icon,
        "04n": weather_icon,
        "09d": heavyrain_icon,
        "09n": heavyrain_icon,
        "10d": heavyrain_icon,
        "10n": heavyrain_icon,
        "13d": snowy_icon,
        "13n": snowy_icon,
      };

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      const icon = allIcons[data.weather[0].icon] || sun_icon;
      setweatherdata({
        humidity: data.main.humidity,
        windspeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon
      });

    } catch (error) {
      setweatherdata(false);
      console.error("Error fetching weather data:", error);
    }
  };

  useEffect(() => {
    search("London");
  }, []);

  return (
    <div className='weather-container'>
     
    <iframe
  className="video-bg"
  src="https://www.youtube.com/embed/kcfs1-ryKWE?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&loop=1&playlist=kcfs1-ryKWE&fs=0&disablekb=1"
  title="Background Video"
 frameBorder={0}
  allow="autoplay; fullscreen"
></iframe>



      <div className='weather'>
        <div className="search-bar">
          <input ref={inputRef} type="text" placeholder='Search' />
          <img src={search_icon} alt="search" onClick={() => search(inputRef.current.value)} />
        </div>

        {weatherdata &&
          <>
            <img src={weatherdata.icon} alt="weather" className='weather-icon' />
            <p className='temprature'>{weatherdata.temperature}°C</p>
            <p className='location'>{weatherdata.location}</p>

            <div className='weather-data'>
              <div className="col">
                <img src={humidity_icon} alt='humidity' />
                <div>
                  <p>{weatherdata.humidity} %</p>
                  <span>Humidity</span>
                </div>
              </div>

              <div className="col">
                <img src={wind_icon} alt='wind' />
                <div>
                  <p>{weatherdata.windspeed} km/h</p>
                  <span>Wind speed</span>
                </div>
              </div>
            </div>
          </>
        }
      </div>
    </div>
  );
};

export default Weather;
