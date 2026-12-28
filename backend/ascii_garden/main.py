from fastapi import FastAPI

app = FastAPI(title="ASCII Garden API")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
