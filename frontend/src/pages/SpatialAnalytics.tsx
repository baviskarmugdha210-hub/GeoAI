
function SpatialAnalytics() {
  return (
    <section className="workspace-page">
      <div className="page-heading">
        <p className="eyebrow">GEOSPATIAL ANALYSIS</p>
        <h2>Spatial Analytics</h2>
        <p>
          Process geographical data and identify patterns
          across different regions.
        </p>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <span className="feature-icon">🌱</span>
          <h3>NDVI Analysis</h3>
          <p>
            Measure vegetation health and density using
            satellite spectral data.
          </p>
          <span className="feature-status">Planned analysis</span>
        </div>

        <div className="feature-card">
          <span className="feature-icon">💧</span>
          <h3>NDWI Analysis</h3>
          <p>
            Analyse surface water distribution and
            changes in water bodies.
          </p>
          <span className="feature-status">Planned analysis</span>
        </div>

        <div className="feature-card">
          <span className="feature-icon">🏙️</span>
          <h3>NDBI Analysis</h3>
          <p>
            Examine built-up areas and patterns of
            urban expansion.
          </p>
          <span className="feature-status">Planned analysis</span>
        </div>

        <div className="feature-card">
          <span className="feature-icon">📍</span>
          <h3>Change Detection</h3>
          <p>
            Compare geographical features across
            different time periods.
          </p>
          <span className="feature-status">Planned analysis</span>
        </div>
      </div>
    </section>
  );
}

export default SpatialAnalytics;
