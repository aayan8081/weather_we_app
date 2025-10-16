import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AirIcon from '@mui/icons-material/Air';
import './WeatherInsights.css';

export default function WeatherInsights({ info }) {
    const getTemperatureInsight = (temp, feelsLike) => {
        const diff = Math.abs(temp - feelsLike);
        if (diff <= 2) return "Temperature feels accurate";
        if (feelsLike > temp) return "Feels warmer due to humidity";
        return "Feels cooler due to wind";
    };

    const getHumidityLevel = (humidity) => {
        if (humidity < 30) return { level: "Low", color: "#ff9800", advice: "Stay hydrated" };
        if (humidity < 60) return { level: "Comfortable", color: "#4caf50", advice: "Perfect conditions" };
        if (humidity < 80) return { level: "High", color: "#ff5722", advice: "May feel sticky" };
        return { level: "Very High", color: "#f44336", advice: "Expect rain soon" };
    };

    const getVisibilityLevel = (visibility) => {
        if (visibility >= 10) return { level: "Excellent", color: "#4caf50" };
        if (visibility >= 5) return { level: "Good", color: "#8bc34a" };
        if (visibility >= 2) return { level: "Moderate", color: "#ff9800" };
        return { level: "Poor", color: "#f44336" };
    };

    const getWindLevel = (windSpeed) => {
        if (windSpeed < 2) return { level: "Calm", color: "#4caf50", description: "Smoke rises vertically" };
        if (windSpeed < 6) return { level: "Light", color: "#8bc34a", description: "Light breeze" };
        if (windSpeed < 12) return { level: "Moderate", color: "#ff9800", description: "Small branches move" };
        if (windSpeed < 20) return { level: "Strong", color: "#ff5722", description: "Large branches move" };
        return { level: "Very Strong", color: "#f44336", description: "Whole trees in motion" };
    };

    const humidityData = getHumidityLevel(info.humidity);
    const visibilityData = info.visibility ? getVisibilityLevel(info.visibility) : null;
    const windData = info.windSpeed ? getWindLevel(info.windSpeed) : null;

    return (
        <div className="insights-container">
            <Card className="insights-card">
                <CardContent className="insights-content">
                    <Typography className="insights-title">
                        Weather Insights
                    </Typography>

                    <div className="insights-grid">
                        {/* Temperature Insight */}
                        <div className="insight-item">
                            <div className="insight-header">
                                <ThermostatIcon className="insight-icon" />
                                <span className="insight-label">Temperature</span>
                            </div>
                            <div className="insight-value">
                                {getTemperatureInsight(info.temp, info.feelslike)}
                            </div>
                        </div>

                        {/* Humidity Insight */}
                        <div className="insight-item">
                            <div className="insight-header">
                                <WaterDropIcon className="insight-icon" />
                                <span className="insight-label">Humidity</span>
                            </div>
                            <div className="insight-value">
                                <span 
                                    className="insight-level"
                                    style={{ color: humidityData.color }}
                                >
                                    {humidityData.level}
                                </span>
                                <span className="insight-advice">{humidityData.advice}</span>
                            </div>
                        </div>

                        {/* Visibility Insight */}
                        {visibilityData && (
                            <div className="insight-item">
                                <div className="insight-header">
                                    <VisibilityIcon className="insight-icon" />
                                    <span className="insight-label">Visibility</span>
                                </div>
                                <div className="insight-value">
                                    <span 
                                        className="insight-level"
                                        style={{ color: visibilityData.color }}
                                    >
                                        {visibilityData.level}
                                    </span>
                                    <span className="insight-advice">{info.visibility} km range</span>
                                </div>
                            </div>
                        )}

                        {/* Wind Insight */}
                        {windData && (
                            <div className="insight-item">
                                <div className="insight-header">
                                    <AirIcon className="insight-icon" />
                                    <span className="insight-label">Wind</span>
                                </div>
                                <div className="insight-value">
                                    <span 
                                        className="insight-level"
                                        style={{ color: windData.color }}
                                    >
                                        {windData.level}
                                    </span>
                                    <span className="insight-advice">{windData.description}</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Weather Tips */}
                    <div className="weather-tips">
                        <Typography className="tips-title">
                            Today's Tips
                        </Typography>
                        <div className="tips-list">
                            {info.temp > 30 && (
                                <div className="tip-item">
                                    🌡️ High temperature - Stay hydrated and avoid direct sunlight
                                </div>
                            )}
                            {info.temp < 10 && (
                                <div className="tip-item">
                                    🧥 Cold weather - Dress warmly and protect exposed skin
                                </div>
                            )}
                            {info.humidity > 80 && (
                                <div className="tip-item">
                                    ☔ High humidity - Carry an umbrella, rain is likely
                                </div>
                            )}
                            {info.windSpeed > 10 && (
                                <div className="tip-item">
                                    💨 Strong winds - Secure loose objects and be cautious outdoors
                                </div>
                            )}
                            {info.visibility && info.visibility < 5 && (
                                <div className="tip-item">
                                    🌫️ Limited visibility - Drive carefully and use headlights
                                </div>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
