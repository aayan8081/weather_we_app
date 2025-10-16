import './App.css'
import WeatherApp from './WeatherApp';

function App() {
  return (
    <div className="app-container">
      {/* Floating decorative elements */}
      <div className="floating-element"></div>
      <div className="floating-element"></div>
      <div className="floating-element"></div>
      
      <div className="weather-app-wrapper">
        <header className="app-header">
          <h1 className="app-title">Weather Forecast</h1>
          <p className="app-subtitle">Get real-time weather information for any location</p>
        </header>
        <WeatherApp />
      </div>
    </div>
  );
}

export default App