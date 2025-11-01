import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SearchBox from './Component/SearchBox';
import WeatherCard from './Component/WeatherCard';
import Loader from './Component/Loader';
import { useWeather } from './Component/useWeather';

export default function App() {
  const { data, loading, error, getWeather } = useWeather();

  return (
    <div className="app">
      <h1>🌦 WeatherNow</h1>
      <SearchBox onSearch={getWeather} />
      {loading && <Loader />}
      {error && <p className="error">{error}</p>}
      {data && <WeatherCard data={data} />}
    </div>
  );
}

