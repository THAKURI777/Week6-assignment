import { useEffect, useState } from 'react'
import { CITIES, fetchCurrentWeather } from '../api/weather.js'
import WeatherCard from '../components/card.jsx'

export default function Home() {
  const [cityName, setCityName] = useState('Kathmandu')
  const [weather, setWeather] = useState(null)
  const [unit, setUnit] = useState(() => localStorage.getItem('skyline-unit') || 'C')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const city = CITIES.find((item) => item.name === cityName) ?? CITIES[0]

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')
    fetchCurrentWeather(city, controller.signal)
      .then(setWeather)
      .catch((cause) => {
        if (cause.name !== 'AbortError') setError(cause.message || 'Could not load weather. Please try again.')
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [city.latitude, city.longitude])

  function changeUnit(nextUnit) {
    setUnit(nextUnit)
    localStorage.setItem('skyline-unit', nextUnit)
  }

  return <main className="page-shell">
    <section className="intro-row"><div><p className="eyebrow">YOUR WINDOW TO THE WORLD</p><h1>Weather, at a glance.</h1><p className="intro-copy">A little clarity for whatever the day brings.</p></div>
      <div className="unit-control" role="group" aria-label="Temperature unit"><span>Units</span><button className={unit === 'C' ? 'selected' : ''} onClick={() => changeUnit('C')} aria-pressed={unit === 'C'}>°C</button><button className={unit === 'F' ? 'selected' : ''} onClick={() => changeUnit('F')} aria-pressed={unit === 'F'}>°F</button></div>
    </section>
    <WeatherCard city={{ ...city, onChange: setCityName, options: CITIES }} weather={weather} unit={unit} loading={loading} error={error} />
    <section className="bottom-note"><span className="note-sun" aria-hidden="true">✳</span><p><strong>Wherever you are headed,</strong> we hope the skies are on your side.</p><span className="note-location">{city.name.toUpperCase()} · {city.country.toUpperCase()}</span></section>
  </main>
}
