import { useState } from "react";
import InfoBox from "./InfoBox";
import SerchBox from "./SerchBox";
import WeatherForecast from "./WeatherForecast";
import WeatherInsights from "./WeatherInsights";


export default function WeatherApp(){
    const [getWeatherInfo, setGetWeatherInfo] = useState({
        city: "Delhi",
        country: "IN",
        temp: 25,
        tempMin: 23,
        tempMax: 28,
        humidity: 65,
        pressure: 1013,
        feelslike: 27,
        weather: "partly cloudy",
        weatherMain: "Clouds",
        windSpeed: 3.5,
        visibility: 10,
        icon: "02d"
    });
    let updateInfo=(newinfo)=>{
        setGetWeatherInfo(newinfo)
    }
 
    return(
        <div className="weather-app-main">
            <SerchBox updateInfo={updateInfo}/>
            <InfoBox info={getWeatherInfo}/>
            <WeatherForecast city={getWeatherInfo.city}/>
            <WeatherInsights info={getWeatherInfo}/>
        </div>
    )
}