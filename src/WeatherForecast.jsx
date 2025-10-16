import { useState, useEffect } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import CloudIcon from '@mui/icons-material/Cloud';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import './WeatherForecast.css';

export default function WeatherForecast({ city }) {
    const [forecast, setForecast] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const API_URL = "https://api.openweathermap.org/data/2.5/forecast";
    const API_KEY = "17cca482987343c4852b59cc9ff0bb2d";

    const getWeatherIcon = (weatherMain) => {
        switch (weatherMain?.toLowerCase()) {
            case 'clear':
                return <WbSunnyIcon className="forecast-icon" />;
            case 'clouds':
                return <CloudIcon className="forecast-icon" />;
            case 'rain':
            case 'drizzle':
                return <ThunderstormIcon className="forecast-icon" />;
            case 'thunderstorm':
                return <ThunderstormIcon className="forecast-icon" />;
            case 'snow':
                return <AcUnitIcon className="forecast-icon" />;
            default:
                return <CloudIcon className="forecast-icon" />;
        }
    };

    const getForecastData = async () => {
        if (!city) return;

        setIsLoading(true);
        setError("");

        try {
            const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            const data = await response.json();

            if (data.cod !== "200") {
                setError("Unable to fetch forecast data");
                return;
            }

            // Process forecast data - get one forecast per day
            const dailyForecasts = [];
            const processedDates = new Set();

            data.list.forEach(item => {
                const date = new Date(item.dt * 1000);
                const dateStr = date.toDateString();

                if (!processedDates.has(dateStr) && dailyForecasts.length < 5) {
                    processedDates.add(dateStr);
                    dailyForecasts.push({
                        date: date,
                        temp: Math.round(item.main.temp),
                        tempMin: Math.round(item.main.temp_min),
                        tempMax: Math.round(item.main.temp_max),
                        weather: item.weather[0].description,
                        weatherMain: item.weather[0].main,
                        humidity: item.main.humidity,
                        windSpeed: item.wind?.speed || 0
                    });
                }
            });

            setForecast(dailyForecasts);
        } catch (err) {
            setError("Failed to fetch forecast data");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (city) {
            getForecastData();
        }
    }, [city]);

    const formatDate = (date) => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) {
            return "Today";
        } else if (date.toDateString() === tomorrow.toDateString()) {
            return "Tomorrow";
        } else {
            return date.toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
            });
        }
    };

    if (!city) return null;

    return (
        <div className="forecast-container">
            <Card className="forecast-card">
                <CardContent className="forecast-content">
                    <Typography className="forecast-title">
                        5-Day Forecast
                    </Typography>

                    {isLoading && (
                        <div className="forecast-loading">
                            <div className="loading-spinner"></div>
                            <span>Loading forecast...</span>
                        </div>
                    )}

                    {error && (
                        <div className="forecast-error">
                            {error}
                        </div>
                    )}

                    {!isLoading && !error && forecast.length > 0 && (
                        <div className="forecast-list">
                            {forecast.map((day, index) => (
                                <div key={index} className="forecast-item">
                                    <div className="forecast-date">
                                        {formatDate(day.date)}
                                    </div>
                                    
                                    <div className="forecast-icon-container">
                                        {getWeatherIcon(day.weatherMain)}
                                    </div>
                                    
                                    <div className="forecast-weather">
                                        {day.weather}
                                    </div>
                                    
                                    <div className="forecast-temps">
                                        <span className="forecast-temp-max">{day.tempMax}°</span>
                                        <span className="forecast-temp-min">{day.tempMin}°</span>
                                    </div>
                                    
                                    <div className="forecast-details">
                                        <div className="forecast-detail">
                                            <span>💧 {day.humidity}%</span>
                                        </div>
                                        <div className="forecast-detail">
                                            <span>💨 {day.windSpeed}m/s</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
