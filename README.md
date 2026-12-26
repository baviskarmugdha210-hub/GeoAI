# GeoVision AI

GeoVision AI is a geospatial intelligence project for satellite imagery analysis,
environmental monitoring, land-cover classification, and satellite-orbit experiments.

## Repository structure

```text
GeoAI/
├── backend/                 # FastAPI application
│   └── app/
├── data/                    # Local datasets (not committed)
├── docs/                    # Project documentation
├── engine/
│   └── cpp/                 # C++ geospatial engine
│       └── src/
├── frontend/                # React + TypeScript dashboard
│   └── src/
├── ml/                      # ML training and inference code
└── tests/                   # Automated tests
```

## Requirements

- Git
- CMake
- Visual Studio Build Tools with the MSVC C++ workload
- Python 3.12 recommended for broad geospatial/ML package compatibility
- Node.js LTS (for the frontend)

## Build the C++ engine

Open a **Visual Studio Developer Command Prompt** in the repository root:

```cmd
cmake -S engine/cpp -B build
cmake --build build --config Release
```

Run it:

```cmd
build\Release\geovision_engine.exe
```

## Run the API

From the repository root, create and activate a virtual environment:

```powershell
py -3.12 -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r backend\requirements.txt
uvicorn backend.app.main:app --reload
```

The health endpoint is `http://127.0.0.1:8000/health`.

## Run the frontend

```powershell
cd frontend
npm install
npm run dev
```

The production build and TypeScript check can be run with:

```powershell
npm run build
```

## Development guidelines

- Keep source code, configuration, tests, and documentation in Git.
- Do not commit credentials, large satellite datasets, generated outputs, or model weights.
- Keep training scripts independent of any one notebook or cloud provider.
- Add libraries only when a feature needs them.
