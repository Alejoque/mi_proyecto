"""Backend API tests for Almacen Transformadores."""
import os
import pytest
import requests
from dotenv import load_dotenv
from pathlib import Path

# Load frontend .env to get the public BACKEND URL
load_dotenv(Path(__file__).resolve().parents[2] / "frontend" / ".env")
BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# -------------------- Categories --------------------
class TestCategories:
    def test_list_categories(self, session):
        r = session.get(f"{API}/categories", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 8, f"Expected 8 categories, got {len(data)}"
        slugs = {c["slug"] for c in data}
        expected = {"transformadores", "protecciones", "tuberia-electrica", "cables",
                    "maniobra-control", "cajas", "equipo-mando", "tableros"}
        assert expected.issubset(slugs)
        for c in data:
            assert "_id" not in c
            for key in ["id", "slug", "name", "description", "image_url", "icon"]:
                assert key in c and c[key]

    def test_get_category_by_slug(self, session):
        r = session.get(f"{API}/categories/transformadores", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["slug"] == "transformadores"
        assert data["name"] == "Transformadores"
        assert "_id" not in data

    def test_get_category_404(self, session):
        r = session.get(f"{API}/categories/no-existe", timeout=15)
        assert r.status_code == 404


# -------------------- Products --------------------
class TestProducts:
    def test_list_all_products(self, session):
        r = session.get(f"{API}/products", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) >= 18, f"Expected >=18 products, got {len(data)}"
        for p in data:
            assert "_id" not in p
            for key in ["id", "sku", "name", "category_slug", "image_url"]:
                assert key in p

    def test_filter_by_category(self, session):
        r = session.get(f"{API}/products", params={"category": "transformadores"}, timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert len(data) >= 1
        for p in data:
            assert p["category_slug"] == "transformadores"

    def test_filter_featured(self, session):
        r = session.get(f"{API}/products", params={"featured": "true"}, timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert len(data) >= 1
        for p in data:
            assert p["featured"] is True

    def test_search_query(self, session):
        r = session.get(f"{API}/products", params={"q": "breaker"}, timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert len(data) >= 1
        for p in data:
            haystack = (p["name"] + p["sku"] + p.get("short_description", "")).lower()
            assert "breaker" in haystack

    def test_get_product_by_id(self, session):
        list_resp = session.get(f"{API}/products", params={"category": "transformadores"}, timeout=15)
        pid = list_resp.json()[0]["id"]
        r = session.get(f"{API}/products/{pid}", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["id"] == pid
        assert "specs" in data and isinstance(data["specs"], dict)
        assert "_id" not in data

    def test_get_product_404(self, session):
        r = session.get(f"{API}/products/not-a-real-id", timeout=15)
        assert r.status_code == 404


# -------------------- Contact --------------------
class TestContact:
    def test_create_contact_message(self, session):
        payload = {
            "name": "TEST_Tester",
            "email": "test@example.com",
            "phone": "+573000000000",
            "subject": "TEST_subject",
            "message": "TEST_Solicito cotizacion",
        }
        r = session.post(f"{API}/contact", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["message"] == payload["message"]
        assert "id" in data
        assert "_id" not in data

    def test_contact_validation_missing_fields(self, session):
        r = session.post(f"{API}/contact", json={"name": "x"}, timeout=15)
        assert r.status_code == 422
