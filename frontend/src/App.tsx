
import MapView from "./components/MapView";

function App() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">GEOSPATIAL INTELLIGENCE PLATFORM</p>
        <h1>GeoVision AI</h1>
        <p className="intro">
          Explore satellite imagery, environmental analytics,
          and geospatial machine learning.
        </p>
      </header>

      <section className="map-section">
        <h2>Interactive Map</h2>
        <MapView />
      </section>
    </main>
  );
}

export default App;
