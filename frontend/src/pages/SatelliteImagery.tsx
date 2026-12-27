
function SatelliteImagery() {
  return (
    <section className="workspace-page">
      <div className="page-heading">
        <p className="eyebrow">EARTH OBSERVATION</p>
        <h2>Satellite Imagery</h2>
        <p>
          Access and analyse satellite imagery for geographical
          monitoring and remote sensing.
        </p>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <span className="feature-icon">🛰️</span>
          <h3>Satellite Data</h3>
          <p>
            Connect satellite imagery sources and retrieve
            geographical datasets.
          </p>
          <span className="feature-status">Planned integration</span>
        </div>

        <div className="feature-card">
          <span className="feature-icon">🌿</span>
          <h3>Vegetation Monitoring</h3>
          <p>
            Prepare vegetation analysis using spectral indices
            such as NDVI.
          </p>
          <span className="feature-status">Planned analysis</span>
        </div>

        <div className="feature-card">
          <span className="feature-icon">🌊</span>
          <h3>Water Detection</h3>
          <p>
            Identify and monitor water bodies using satellite
            imagery and NDWI.
          </p>
          <span className="feature-status">Planned analysis</span>
        </div>
      </div>
    </section>
  );
}

export default SatelliteImagery;
