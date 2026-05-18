from fastapi import FastAPI
from apps.api.routes import publish, install, search

app = FastAPI(title="Claude Skills Hub API")

app.include_router(publish.router, prefix="/v1", tags=["Publish"])
app.include_router(install.router, prefix="/v1", tags=["Install"])
# app.include_router(search.router, prefix="/v1", tags=["Search"])

@app.get("/health")
def health_check():
    return {"status": "ok"}
