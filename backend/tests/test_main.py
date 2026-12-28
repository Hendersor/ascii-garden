from fastapi.testclient import TestClient

from ascii_garden.main import app


def test_health_reports_the_api_is_running() -> None:
    response = TestClient(app).get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
