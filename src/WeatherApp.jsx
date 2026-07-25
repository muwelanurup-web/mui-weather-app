import React, { useState } from "react";
import SearchBox from './searchBox'
import InfoBox from './InfoBox'

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
         city: "Delhi",
    feelslike: 24.04,
    temp: 25,
    temp_min: 24.04,
    temp_max: 25.93,
    humidity: 78,
    weather: "clear sky"
    });

   let updateWeatherInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    return (
        <div style={{ textAlign: 'center' }}>
            <h1>Weather App</h1>
            <SearchBox updateWeatherInfo={updateWeatherInfo} />
            <InfoBox Info={weatherInfo} />
        </div>
    );
}