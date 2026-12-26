# GeoVision AI — Architecture

## Components

- **Frontend:** React and TypeScript dashboard. MapLibre will provide the interactive map.
- **API:** FastAPI handles requests and coordinates processing.
- **C++ engine:** CMake-based library/application for performance-sensitive geospatial operations.
- **ML workspace:** Python modules for preprocessing, training, evaluation, and inference.
- **Data layer:** Google Earth Engine for satellite data access and PostgreSQL/PostGIS for spatial storage.

## Development decisions

1. Keep the C++ engine independently buildable with CMake.
2. Keep API code separate from model-training code.
3. Keep datasets, credentials, and trained model weights out of Git.
4. Make training scripts portable across local and remote compute.
5. Add dependencies when a feature requires them, rather than installing the entire stack upfront.

## Planned capabilities

NDVI, NDWI and NDBI analytics; land-cover classification; change detection; anomaly detection;
time-series forecasting; reporting; and optional AGI STK satellite-orbit analysis.
