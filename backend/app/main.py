from fastapi import FastAPI

app = FastAPI(
    title="GeoVision AI API",
    description="API for geospatial analysis and satellite imagery workflows.",
    version="0.1.0",
)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "geovision-ai"}
