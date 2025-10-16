import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import CloudIcon from '@mui/icons-material/Cloud';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import AirIcon from '@mui/icons-material/Air';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SpeedIcon from '@mui/icons-material/Speed';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import './InfoBox.css';

export default function InfoBox({ info }) {
    // Weather condition images
    const weatherImages = {
        Clear: "https://images.unsplash.com/photo-1601297183305-6df142704ea2?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        Clouds: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        Rain: "https://images.unsplash.com/photo-1610741083757-1ae88e1a17f7?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        Thunderstorm: "https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        Snow: "https://images.unsplash.com/photo-1551582045-6ec9c11d8697?q=80&w=2065&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        Mist: "https://images.unsplash.com/photo-1487621167305-5d248087c724?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        Haze: "https://images.unsplash.com/photo-1487621167305-5d248087c724?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    };

    // Get weather icon based on condition
    const getWeatherIcon = (weatherMain, temp) => {
        switch (weatherMain?.toLowerCase()) {
            case 'clear':
                return <WbSunnyIcon className="weather-detail-icon" />;
            case 'clouds':
                return <CloudIcon className="weather-detail-icon" />;
            case 'rain':
            case 'drizzle':
                return <ThunderstormIcon className="weather-detail-icon" />;
            case 'thunderstorm':
                return <ThunderstormIcon className="weather-detail-icon" />;
            case 'snow':
                return <AcUnitIcon className="weather-detail-icon" />;
            default:
                return temp > 25 ? <WbSunnyIcon className="weather-detail-icon" /> : <CloudIcon className="weather-detail-icon" />;
        }
    };

    // Get weather card class for styling
    const getWeatherCardClass = (weatherMain, temp) => {
        const baseClass = "weather-card";
        switch (weatherMain?.toLowerCase()) {
            case 'clear':
                return `${baseClass} sunny`;
            case 'clouds':
                return `${baseClass} cloudy`;
            case 'rain':
            case 'drizzle':
            case 'thunderstorm':
                return `${baseClass} rainy`;
            case 'snow':
                return `${baseClass} snowy`;
            default:
                return temp > 25 ? `${baseClass} sunny` : `${baseClass} clear`;
        }
    };

    // Get background image based on weather condition
    const getBackgroundImage = () => {
        if (info.weatherMain && weatherImages[info.weatherMain]) {
            return weatherImages[info.weatherMain];
        }
        // Fallback logic
        if (info.temp > 25) return weatherImages.Clear;
        if (info.humidity > 80) return weatherImages.Rain;
        return weatherImages.Clouds;
    };

    return (
        <div className="weather-info-container">
            <Card className={getWeatherCardClass(info.weatherMain, info.temp)}>
                <CardMedia
                    className="weather-image"
                    image={getBackgroundImage()}
                    title={`Weather in ${info.city}`}
                />
                <CardContent className="weather-content">
                    <div className="weather-header">
                        <div className="weather-location">
                            <Typography className="weather-city">
                                {info.city}
                            </Typography>
                            {info.country && (
                                <span className="weather-country">{info.country}</span>
                            )}
                        </div>
                        <div className="weather-icon-container">
                            {getWeatherIcon(info.weatherMain, info.temp)}
                        </div>
                    </div>

                    <div className="weather-main-info">
                        <Typography className="weather-temp">
                            {info.temp}°C
                        </Typography>
                        <div className="weather-description">
                            {info.weather}
                        </div>
                        <div className="feels-like-badge">
                            <ThermostatIcon style={{ fontSize: '1rem' }} />
                            Feels like {info.feelslike}°C
                        </div>
                    </div>

                    <div className="weather-details">
                        <div className="weather-detail-item">
                            <div className="weather-detail-label">Min Temp</div>
                            <div className="weather-detail-value">
                                <ThermostatIcon className="weather-detail-icon" />
                                {info.tempMin}°C
                            </div>
                        </div>

                        <div className="weather-detail-item">
                            <div className="weather-detail-label">Max Temp</div>
                            <div className="weather-detail-value">
                                <ThermostatIcon className="weather-detail-icon" />
                                {info.tempMax}°C
                            </div>
                        </div>

                        <div className="weather-detail-item">
                            <div className="weather-detail-label">Humidity</div>
                            <div className="weather-detail-value">
                                <WaterDropIcon className="weather-detail-icon" />
                                {info.humidity}%
                            </div>
                        </div>

                        {info.pressure && (
                            <div className="weather-detail-item">
                                <div className="weather-detail-label">Pressure</div>
                                <div className="weather-detail-value">
                                    <SpeedIcon className="weather-detail-icon" />
                                    {info.pressure} hPa
                                </div>
                            </div>
                        )}

                        {info.windSpeed && (
                            <div className="weather-detail-item">
                                <div className="weather-detail-label">Wind Speed</div>
                                <div className="weather-detail-value">
                                    <AirIcon className="weather-detail-icon" />
                                    {info.windSpeed} m/s
                                </div>
                            </div>
                        )}

                        {info.visibility && (
                            <div className="weather-detail-item">
                                <div className="weather-detail-label">Visibility</div>
                                <div className="weather-detail-value">
                                    <VisibilityIcon className="weather-detail-icon" />
                                    {info.visibility} km
                                </div>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}