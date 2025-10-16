import Button from '@mui/material/Button';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SearchIcon from '@mui/icons-material/Search';
import './SerchBox.css';
import { useState } from 'react';

export default function SerchBox({ updateInfo }) {   
    const [city, setCity] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "17cca482987343c4852b59cc9ff0bb2d";

    const getWeatherInfo = async (searchCity = city) => {
        if (!searchCity.trim()) {
            setError("Please enter a city name");
            return null;
        }

        setIsLoading(true);
        setError("");
        
        try {
            const response = await fetch(`${API_URL}?q=${searchCity}&appid=${API_KEY}&units=metric`);
            const jsonResponse = await response.json();
            
            if (jsonResponse.cod !== 200) {
                setError(`City "${searchCity}" not found. Please check the spelling and try again.`);
                return null;
            }   
            
            return {
                city: jsonResponse.name,
                country: jsonResponse.sys.country,
                temp: Math.round(jsonResponse.main.temp),
                tempMin: Math.round(jsonResponse.main.temp_min),
                tempMax: Math.round(jsonResponse.main.temp_max),
                humidity: jsonResponse.main.humidity,
                pressure: jsonResponse.main.pressure,
                feelslike: Math.round(jsonResponse.main.feels_like),
                weather: jsonResponse.weather[0].description,
                weatherMain: jsonResponse.weather[0].main,
                windSpeed: jsonResponse.wind?.speed || 0,
                visibility: jsonResponse.visibility ? jsonResponse.visibility / 1000 : 0,
                icon: jsonResponse.weather[0].icon,
            };
        } catch (err) {
            setError("Unable to fetch weather data. Please check your internet connection and try again.");
            return null;
        } finally {
            setIsLoading(false);
        }
    };

    const getCurrentLocation = () => {
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by this browser.");
            return;
        }

        setIsLoading(true);
        setError("");

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    const response = await fetch(
                        `${API_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
                    );
                    const jsonResponse = await response.json();
                    
                    if (jsonResponse.cod === 200) {
                        const weatherData = {
                            city: jsonResponse.name,
                            country: jsonResponse.sys.country,
                            temp: Math.round(jsonResponse.main.temp),
                            tempMin: Math.round(jsonResponse.main.temp_min),
                            tempMax: Math.round(jsonResponse.main.temp_max),
                            humidity: jsonResponse.main.humidity,
                            pressure: jsonResponse.main.pressure,
                            feelslike: Math.round(jsonResponse.main.feels_like),
                            weather: jsonResponse.weather[0].description,
                            weatherMain: jsonResponse.weather[0].main,
                            windSpeed: jsonResponse.wind?.speed || 0,
                            visibility: jsonResponse.visibility ? jsonResponse.visibility / 1000 : 0,
                            icon: jsonResponse.weather[0].icon,
                        };
                        updateInfo(weatherData);
                        setCity(jsonResponse.name);
                    } else {
                        setError("Unable to get weather for your location.");
                    }
                } catch (err) {
                    setError("Failed to fetch weather for your location.");
                } finally {
                    setIsLoading(false);
                }
            },
            (error) => {
                setError("Unable to retrieve your location. Please enter a city name manually.");
                setIsLoading(false);
            },
            { timeout: 10000, enableHighAccuracy: true }
        );
    };
    
    const handleChange = (evt) => {
        setCity(evt.target.value);
        setError("");
    };

    const handleSubmit = async (evt) => {
        evt.preventDefault();
        const newinfo = await getWeatherInfo();
        if (newinfo) updateInfo(newinfo);
    };

    const handleKeyPress = (evt) => {
        if (evt.key === 'Enter') {
            evt.preventDefault();
            handleSubmit(evt);
        }
    };

    return (
        <div className="search-container">
            <div className="search-box">
                <h2 className="search-title">Search Location</h2>
                
                <Button 
                    className="location-button"
                    onClick={getCurrentLocation}
                    disabled={isLoading}
                    startIcon={<LocationOnIcon />}
                >
                    Use Current Location
                </Button>

                <form className="search-form" onSubmit={handleSubmit}>
                    <div className="search-input-container">
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Enter city name (e.g., London, New York)"
                            value={city}
                            onChange={handleChange}
                            onKeyPress={handleKeyPress}
                            disabled={isLoading}
                            required
                        />
                    </div>

                    <Button 
                        className={`search-button ${isLoading ? 'loading' : ''}`}
                        type="submit"
                        disabled={isLoading}
                        startIcon={!isLoading ? <SearchIcon /> : null}
                    >
                        {isLoading ? (
                            <div className="loading-spinner"></div>
                        ) : (
                            'Search Weather'
                        )}
                    </Button>
                </form>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}
            </div>
        </div>
    );
}