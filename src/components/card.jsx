import { weatherLabel } from '../api/weather.js'

export default function WeatherCard({ city, weather, unit, loading, error }) {
  const temperature = weather?.temperature_2m
  const convert = (value) => value == null ? '—' : Math.round(unit === 'F' ? value * 9 / 5 + 32 : value)
  const condition = weather ? weatherLabel(weather.weather_code) : '—'

  return <section className="weather-panel" aria-label={`Current weather in ${city.name}`}>
    <div className="panel-top">
      <div className="location"><span className="pin" aria-hidden="true">⌖</span><div><label htmlFor="city-select">Currently viewing</label><select id="city-select" value={city.name} onChange={(event) => city.onChange(event.target.value)}>{city.options.map((item) => <option key={item.name} value={item.name}>{item.name}, {item.country}</option>)}</select></div></div>
      <span className="updated"><span className="pulse" /> CURRENT CONDITIONS</span>
    </div>
    <div className="weather-main"><div className="temperature-block"><div className="temperature">{loading ? '···' : convert(temperature)}<sup>°{unit}</sup></div><div className="condition">{loading ? 'Finding your forecast…' : weather ? condition : 'Weather unavailable'}</div></div><div className="weather-art" aria-hidden="true"><span className="sun-orb" /><span className="cloud cloud-one" /><span className="cloud cloud-two" /><span className="art-spark spark-one">✦</span><span className="art-spark spark-two">·</span></div></div>
    {error && <div className="error-banner" role="alert">{error}</div>}
    <div className="metric-grid">
      <article className="metric-card"><span className="metric-icon humidity-icon" aria-hidden="true">◌</span><span className="metric-label">Humidity</span><strong>{loading || !weather ? '—' : `${weather.relative_humidity_2m}%`}</strong><small>Relative humidity</small></article>
      <article className="metric-card"><span className="metric-icon sky-icon" aria-hidden="true">◒</span><span className="metric-label">Conditions</span><strong className="condition-value">{loading ? 'Loading' : condition}</strong><small>Right now in {city.name}</small></article>
    </div>
    <div className="panel-footer"><span>Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a></span><span>{weather?.time ? `Updated ${weather.time.replace('T', ' ')} local time` : 'Live conditions'}</span></div>
  </section>
}
