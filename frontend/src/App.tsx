
import MapView from "./components/MapView";

function App() {
  return (
    <main className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">G</div>
          <div>
            <h2>GeoVision AI</h2>
            <p>Geospatial Intelligence</p>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="section-label">WORKSPACE</p>
          <button className="nav-item active">🌍 Overview</button>
          <button className="nav-item">🛰️ Satellite Imagery</button>
          <button className="nav-item">📊 Spatial Analytics</button>
          <button className="nav-item">🤖 AI Models</button>
        </div>

        <div className="sidebar-footer">
          <span className="status-dot"></span>
          All systems operational
        </div>
      </aside>

      <section className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">GEOSPATIAL WORKSPACE</p>
            <h1>Overview</h1>
          </div>
          <div className="topbar-tag">DEVELOPMENT VERSION</div>
        </header>

        <section className="welcome-section">
          <div>
            <h2>Explore your world.</h2>
            <p>
              Monitor satellite data, analyse geographical patterns,
              and discover insights with AI.
            </p>
          </div>
        </section>

        <section className="map-panel">
          <div className="panel-header">
            <div>
              <h2>Interactive Map</h2>
              <p>Explore geographical locations</p>
            </div>
            <span className="live-label">● MAP ACTIVE</span>
          </div>

          <MapView />
        </section>
      </section>
    </main>
  );
}

export default App;
