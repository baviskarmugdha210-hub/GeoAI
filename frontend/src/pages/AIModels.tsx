
function AIModels() {
  return (
    <section className="workspace-page">
      <div className="page-heading">
        <p className="eyebrow">MACHINE LEARNING WORKSPACE</p>
        <h2>AI Models</h2>
        <p>
          Apply machine learning and deep learning
          to satellite and geospatial datasets.
        </p>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <span className="feature-icon">🌍</span>
          <h3>Land Cover Classification</h3>
          <p>
            Classify geographical regions into land
            cover categories using machine learning.
          </p>
          <span className="feature-status">Planned model</span>
        </div>

        <div className="feature-card">
          <span className="feature-icon">🔍</span>
          <h3>Anomaly Detection</h3>
          <p>
            Detect unusual geographical patterns
            and environmental changes.
          </p>
          <span className="feature-status">Planned model</span>
        </div>

        <div className="feature-card">
          <span className="feature-icon">📈</span>
          <h3>Predictive Modelling</h3>
          <p>
            Forecast geographical and environmental
            trends using historical data.
          </p>
          <span className="feature-status">Planned model</span>
        </div>

        <div className="feature-card">
          <span className="feature-icon">🧠</span>
          <h3>Deep Learning</h3>
          <p>
            Explore CNN-based satellite image
            classification and feature extraction.
          </p>
          <span className="feature-status">Planned model</span>
        </div>
      </div>
    </section>
  );
}

export default AIModels;
