export default function About() {
  return (
    <section>
      <h1>About This App</h1>
      <p>
        This is a small, client-side weather app built as a learning project.
        It shows live temperature, humidity, and conditions for a list of
        cities around the world.
      </p>
      <h2>Build stack</h2>
      <ul>
        <li>React 18 for the user interface</li>
        <li>React Router for navigation between pages</li>
        <li>Vite as the development server and build tool</li>
        <li>Open-Meteo REST API for live weather data (no API key needed)</li>
        <li>Browser Local Storage to remember your theme and temperature unit</li>
      </ul>
    </section>
  );
}
