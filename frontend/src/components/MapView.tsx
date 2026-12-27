
import { useEffect, useRef, useState } from "react";
import {
  Map as MapLibreMap,
  NavigationControl,
} from "maplibre-gl";
import type { StyleSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const satelliteStyle: StyleSpecification = {
  version: 8,
  sources: {
    imagery: {
      type: "raster",
      tiles: [
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      attribution:
        "Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics",
    },
  },
  layers: [
    {
      id: "satellite-imagery",
      type: "raster",
      source: "imagery",
    },
  ],
};

const terrainStyle: StyleSpecification = {
  version: 8,
  sources: {
    topographic: {
      type: "raster",
      tiles: [
        "https://tile.opentopomap.org/{z}/{x}/{y}.png",
      ],
      tileSize: 256,
      maxzoom: 17,
      attribution:
        "Map data: © OpenStreetMap contributors, SRTM | Map style: © OpenTopoMap",
    },
  },
  layers: [
    {
      id: "topographic-map",
      type: "raster",
      source: "topographic",
    },
  ],
};

const mapStyles = {
  street: "https://tiles.openfreemap.org/styles/liberty",
  satellite: satelliteStyle,
  terrain: terrainStyle,
};

type MapStyle = keyof typeof mapStyles;

function MapView() {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<MapLibreMap | null>(null);

  const [activeStyle, setActiveStyle] =
    useState<MapStyle>("street");

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new MapLibreMap({
      container: mapContainer.current,
      style: mapStyles.street,
      center: [73.8567, 18.5204],
      zoom: 10,
    });

    map.addControl(new NavigationControl(), "top-right");
    mapInstance.current = map;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  function changeMapStyle(style: MapStyle) {
    if (!mapInstance.current) return;

    mapInstance.current.setStyle(mapStyles[style]);
    setActiveStyle(style);
  }

  return (
    <div className="map-wrapper">
      <div className="map-toolbar">
        <span>MAP STYLE</span>

        <div className="map-style-buttons">
          <button
            className={activeStyle === "street" ? "selected" : ""}
            onClick={() => changeMapStyle("street")}
          >
            Street
          </button>

          <button
            className={activeStyle === "satellite" ? "selected" : ""}
            onClick={() => changeMapStyle("satellite")}
          >
            Satellite
          </button>

          <button
            className={activeStyle === "terrain" ? "selected" : ""}
            onClick={() => changeMapStyle("terrain")}
          >
            Terrain
          </button>
        </div>
      </div>

      <div ref={mapContainer} className="map-container" />
    </div>
  );
}

export default MapView;
