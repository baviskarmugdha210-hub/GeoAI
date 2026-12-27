
import { useState } from "react";
import Overview from "./pages/Overview";
import SatelliteImagery from "./pages/SatelliteImagery";
import SpatialAnalytics from "./pages/SpatialAnalytics";
import AIModels from "./pages/AIModels";

type Page =
  | "Overview"
  | "Satellite Imagery"
  | "Spatial Analytics"
  | "AI Models";

function App() {
  const [activePage, setActivePage] = useState<Page>("Overview");

  function renderPage() {
    switch (activePage) {
      case "Satellite Imagery":
        return <SatelliteImagery />;

      case "Spatial Analytics":
        return <SpatialAnalytics />;

      case "AI Models":
        return <AIModels />;

      default:
        return <Overview />;
    }
  }

  const navigation: { name: Page; icon: string }[] = [
    { name: "Overview", icon: "🌍" },
    { name: "Satellite Imagery", icon: "🛰️" },
    { name: "Spatial Analytics", icon: "📊" },
    { name: "AI Models", icon: "🤖" },
  ];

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

          {navigation.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              {item.icon} {item.name}
            </button>
          ))}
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
            <h1>{activePage}</h1>
          </div>

          <div className="topbar-tag">DEVELOPMENT VERSION</div>
        </header>

        {renderPage()}
      </section>
    </main>
  );
}

export default App;
