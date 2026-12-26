import type { ReactElement } from "react";

function App(): ReactElement {
  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">GEOSPATIAL INTELLIGENCE PLATFORM</p>
        <h1>GeoVision AI</h1>
        <p className="intro">
          A workspace for satellite imagery, environmental analytics, and
          geospatial machine learning.
        </p>
      </header>

      <section className="status-card" aria-labelledby="status-title">
        <span className="status-dot" aria-hidden="true" />
        <div>
          <h2 id="status-title">Project workspace initialized</h2>
          <p>
            The dashboard foundation is ready. Interactive maps and satellite
            imagery tools will be added in the next development phase.
          </p>
        </div>
      </section>
    </main>
  );
}

export default App;
