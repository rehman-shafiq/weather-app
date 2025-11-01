export default function WeatherCard({ data }) {
  const { name, main, weather } = data;

  return (
    <div className="weather-card glass">
      <h2>{name}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`}
        alt={weather[0].description}
      />
      <h3>{Math.round(main.temp)}°C</h3>
      <p>{weather[0].description.toUpperCase()}</p>
      <div className="extra">
        <span>💧 {main.humidity}%</span>
        <span>🌬 {main.pressure} hPa</span>
      </div>
    </div>
  );
}