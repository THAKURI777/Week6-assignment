import { NavLink } from 'react-router-dom'

export default function About() {
  return <main className="page-shell content-page">
    <p className="eyebrow">A SMALL PROJECT WITH A BIG SKY</p><h1>About Skyline</h1>
    <p className="page-lead">A calm, responsive weather dashboard built to make checking the forecast feel effortless.</p>
    <div className="about-grid">
      <article><span className="about-number">01</span><h2>React</h2><p>Reusable components and focused state keep the interface responsive as locations and settings change.</p></article>
      <article><span className="about-number">02</span><h2>React Router</h2><p>Client-side routes connect the weather dashboard, this project overview, and the contact form.</p></article>
      <article><span className="about-number">03</span><h2>Open-Meteo</h2><p>Live conditions are fetched from a public REST API using each city’s coordinates. No API key is required.</p></article>
      <article><span className="about-number">04</span><h2>Local storage</h2><p>Your Celsius or Fahrenheit preference stays on this device between visits.</p></article>
    </div>
    <NavLink className="text-link" to="/">← Back to the forecast</NavLink>
  </main>
}
