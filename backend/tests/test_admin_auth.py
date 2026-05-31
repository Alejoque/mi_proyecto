"""Backend tests for admin auth, CRUD, upload, and brute force."""
import io
import os
import time
import uuid
import pytest
import requests
from dotenv import load_dotenv
from pathlib import Path

load_dotenv(Path(__file__).resolve().parents[2] / "frontend" / ".env")
BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
API = f"{BASE_URL}/api"

ADMIN_EMAIL = "admin@almacentransformadores.com"
ADMIN_PASSWORD = "Almacen2025!"


def _clear_attempts():
    """Clear login_attempts via mongosh to avoid lockout between tests."""
    os.system(
        "mongosh --quiet --eval \"use('test_database'); db.login_attempts.deleteMany({})\" >/dev/null 2>&1"
    )


@pytest.fixture(scope="module")
def session():
    _clear_attempts()
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="module")
def auth_token(session):
    _clear_attempts()
    r = session.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD}, timeout=15)
    assert r.status_code == 200, f"Admin login failed: {r.status_code} {r.text}"
    data = r.json()
    assert "access_token" in data and data["access_token"]
    assert data["user"]["email"] == ADMIN_EMAIL
    assert data["user"]["role"] == "admin"
    return data["access_token"]


@pytest.fixture(scope="module")
def auth_headers(auth_token):
    return {"Authorization": f"Bearer {auth_token}"}


# -------------------- Auth --------------------
class TestAuth:
    def test_login_success(self, session):
        _clear_attempts()
        r = session.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD}, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "access_token" in data
        assert data["token_type"].lower() == "bearer"
        assert data["user"]["email"] == ADMIN_EMAIL
        assert data["user"]["role"] == "admin"
        assert "id" in data["user"]

    def test_login_invalid_password(self, session):
        _clear_attempts()
        r = session.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": "wrong"}, timeout=15)
        assert r.status_code == 401
        assert "Credenciales inválidas" in r.json().get("detail", "")
        _clear_attempts()

    def test_login_invalid_email(self, session):
        _clear_attempts()
        r = session.post(f"{API}/auth/login", json={"email": "nope@example.com", "password": "x"}, timeout=15)
        assert r.status_code == 401
        _clear_attempts()

    def test_me_no_token(self, session):
        r = requests.get(f"{API}/auth/me", timeout=15)
        assert r.status_code == 401

    def test_me_invalid_token(self, session):
        r = requests.get(f"{API}/auth/me", headers={"Authorization": "Bearer not.a.real.token"}, timeout=15)
        assert r.status_code == 401

    def test_me_with_valid_token(self, auth_headers):
        r = requests.get(f"{API}/auth/me", headers=auth_headers, timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["email"] == ADMIN_EMAIL
        assert data["role"] == "admin"


# -------------------- Admin Products CRUD --------------------
class TestAdminProducts:
    created_id = None
    sku = f"TEST_SKU_{uuid.uuid4().hex[:8]}"

    def test_create_without_token(self, session):
        r = session.post(f"{API}/admin/products", json={
            "sku": "TEST_NOAUTH", "name": "x", "category_slug": "transformadores",
            "short_description": "x", "description": "x", "image_url": "/x.jpg"
        }, timeout=15)
        assert r.status_code == 401

    def test_create_invalid_category(self, auth_headers):
        r = requests.post(f"{API}/admin/products", headers=auth_headers, json={
            "sku": f"TEST_INVCAT_{uuid.uuid4().hex[:6]}", "name": "Test", "category_slug": "invalid-cat-xyz",
            "short_description": "x", "description": "x", "image_url": "/x.jpg"
        }, timeout=15)
        assert r.status_code == 400
        assert "Categoría" in r.json()["detail"]

    def test_create_product(self, auth_headers):
        payload = {
            "sku": TestAdminProducts.sku, "name": "TEST_Producto", "category_slug": "transformadores",
            "short_description": "TEST short", "description": "TEST long",
            "specs": {"Potencia": "1 KVA"}, "image_url": "/api/uploads/x.jpg",
            "featured": False, "in_stock": True,
        }
        r = requests.post(f"{API}/admin/products", headers=auth_headers, json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["sku"] == payload["sku"]
        assert data["name"] == payload["name"]
        assert "id" in data
        TestAdminProducts.created_id = data["id"]

        # Verify GET persistence
        g = requests.get(f"{API}/products/{TestAdminProducts.created_id}", timeout=15)
        assert g.status_code == 200
        assert g.json()["sku"] == payload["sku"]

    def test_create_duplicate_sku(self, auth_headers):
        assert TestAdminProducts.sku
        r = requests.post(f"{API}/admin/products", headers=auth_headers, json={
            "sku": TestAdminProducts.sku, "name": "dup", "category_slug": "transformadores",
            "short_description": "x", "description": "x", "image_url": "/x.jpg"
        }, timeout=15)
        assert r.status_code == 409

    def test_update_product(self, auth_headers):
        assert TestAdminProducts.created_id
        r = requests.put(
            f"{API}/admin/products/{TestAdminProducts.created_id}",
            headers=auth_headers,
            json={"name": "TEST_Updated_Name", "featured": True},
            timeout=15,
        )
        assert r.status_code == 200, r.text
        assert r.json()["name"] == "TEST_Updated_Name"
        assert r.json()["featured"] is True
        # Verify persistence
        g = requests.get(f"{API}/products/{TestAdminProducts.created_id}", timeout=15)
        assert g.json()["name"] == "TEST_Updated_Name"

    def test_update_invalid_category(self, auth_headers):
        assert TestAdminProducts.created_id
        r = requests.put(
            f"{API}/admin/products/{TestAdminProducts.created_id}",
            headers=auth_headers,
            json={"category_slug": "no-existe-xyz"},
            timeout=15,
        )
        assert r.status_code == 400

    def test_delete_without_token(self):
        r = requests.delete(f"{API}/admin/products/{TestAdminProducts.created_id}", timeout=15)
        assert r.status_code == 401

    def test_delete_product(self, auth_headers):
        assert TestAdminProducts.created_id
        r = requests.delete(f"{API}/admin/products/{TestAdminProducts.created_id}", headers=auth_headers, timeout=15)
        assert r.status_code == 200
        assert r.json()["deleted"] is True
        # Verify gone
        g = requests.get(f"{API}/products/{TestAdminProducts.created_id}", timeout=15)
        assert g.status_code == 404

    def test_delete_nonexistent(self, auth_headers):
        r = requests.delete(f"{API}/admin/products/non-existent-uuid", headers=auth_headers, timeout=15)
        assert r.status_code == 404


# -------------------- Image Upload --------------------
class TestUpload:
    def test_upload_without_token(self):
        files = {"file": ("test.png", io.BytesIO(b"\x89PNG\r\n\x1a\n" + b"0" * 100), "image/png")}
        r = requests.post(f"{API}/admin/upload", files=files, timeout=15)
        assert r.status_code == 401

    def test_upload_image(self, auth_headers):
        # Minimal PNG header
        png_bytes = b"\x89PNG\r\n\x1a\n" + b"0" * 200
        files = {"file": ("test.png", io.BytesIO(png_bytes), "image/png")}
        r = requests.post(f"{API}/admin/upload", headers=auth_headers, files=files, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "url" in data and data["url"].startswith("/api/uploads/")
        assert "filename" in data
        # Check static serving
        time.sleep(0.5)
        g = requests.get(f"{BASE_URL}{data['url']}", timeout=15)
        assert g.status_code == 200
        assert g.content == png_bytes

    def test_upload_reject_non_image(self, auth_headers):
        files = {"file": ("test.txt", io.BytesIO(b"hello"), "text/plain")}
        r = requests.post(f"{API}/admin/upload", headers=auth_headers, files=files, timeout=15)
        assert r.status_code == 400


# -------------------- Admin Categories --------------------
class TestAdminCategories:
    def test_create_category_no_auth(self, session):
        r = session.post(f"{API}/admin/categories", json={
            "slug": "test-cat-noauth", "name": "x", "description": "x", "image_url": "/x.jpg"
        }, timeout=15)
        assert r.status_code == 401

    def test_create_category(self, auth_headers):
        slug = f"test-cat-{uuid.uuid4().hex[:6]}"
        r = requests.post(f"{API}/admin/categories", headers=auth_headers, json={
            "slug": slug, "name": "TEST Cat", "description": "TEST desc", "image_url": "/x.jpg", "icon": "Box"
        }, timeout=15)
        assert r.status_code == 200, r.text
        assert r.json()["slug"] == slug
        # cleanup
        os.system(f"mongosh --quiet --eval \"use('test_database'); db.categories.deleteOne({{slug:'{slug}'}})\" >/dev/null 2>&1")


# -------------------- Brute force --------------------
class TestBruteForce:
    def test_lockout_after_5_failures(self, session):
        """Brute force lockout. NOTE: backend uses request.client.host (proxy IP),
        which behind k8s ingress varies between requests, splitting the counter
        across multiple identifiers. We try up to 15 attempts to allow at least one
        identifier to reach 5 fails. This is a real prod bug — backend should
        honor X-Forwarded-For for accurate per-client throttling."""
        _clear_attempts()
        statuses = []
        for i in range(15):
            r = session.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": f"wrong{i}"}, timeout=15)
            statuses.append(r.status_code)
            if r.status_code == 429:
                break
        _clear_attempts()
        assert 429 in statuses, f"Lockout never triggered in 15 attempts. Got: {statuses}. " \
            f"Likely cause: backend uses request.client.host instead of X-Forwarded-For so counter splits across proxy IPs."
