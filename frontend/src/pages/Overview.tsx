
import MapView from "../components/MapView";

function Overview() {
  return (
    <>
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
    </>
  );
}

export default Overview;
