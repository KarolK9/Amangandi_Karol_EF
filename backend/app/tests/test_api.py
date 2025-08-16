"""
Tests para la API REST del microservicio de optimización de portafolio.
"""
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


class TestOptimizarAPI:
    """Tests para el endpoint /optimizar."""
    
    def test_endpoint_raiz(self):
        """Test del endpoint raíz."""
        response = client.get("/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert "Portfolio Optimizer API" in data["message"]
    
    def test_health_check(self):
        """Test del endpoint de health check."""
        response = client.get("/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert data["service"] == "portfolio-optimizer"
    
    def test_caso_exito_1_api(self):
        """Test del caso de éxito 1 a través de la API."""
        payload = {
            "capacidad": 10000,
            "objetos": [
                {"nombre": "Fondo_A", "peso": 2000, "ganancia": 1500},
                {"nombre": "Fondo_B", "peso": 4000, "ganancia": 3500},
                {"nombre": "Fondo_C", "peso": 5000, "ganancia": 4000},
                {"nombre": "Fondo_D", "peso": 3000, "ganancia": 2500},
                {"nombre": "Fondo_E", "peso": 1500, "ganancia": 1800}
            ]
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert data["seleccionados"] == ["Fondo_B", "Fondo_C", "Fondo_E"]
        assert data["ganancia_total"] == 9300
        assert data["peso_total"] == 10500
    
    def test_caso_exito_2_api(self):
        """Test del caso de éxito 2 a través de la API."""
        payload = {
            "capacidad": 8000,
            "objetos": [
                {"nombre": "Acción_X", "peso": 1000, "ganancia": 800},
                {"nombre": "Acción_Y", "peso": 2500, "ganancia": 2200},
                {"nombre": "Acción_Z", "peso": 3000, "ganancia": 2800},
                {"nombre": "Bono_P", "peso": 4000, "ganancia": 3000},
                {"nombre": "Bono_Q", "peso": 1500, "ganancia": 1200}
            ]
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert data["seleccionados"] == ["Acción_Y", "Acción_Z", "Bono_Q"]
        assert data["ganancia_total"] == 6200
        assert data["peso_total"] == 7000
    
    def test_caso_exito_3_api(self):
        """Test del caso de éxito 3 a través de la API."""
        payload = {
            "capacidad": 5000,
            "objetos": [
                {"nombre": "Cripto_1", "peso": 500, "ganancia": 700},
                {"nombre": "Cripto_2", "peso": 800, "ganancia": 1000},
                {"nombre": "ETF_1", "peso": 1500, "ganancia": 1300},
                {"nombre": "ETF_2", "peso": 2000, "ganancia": 1800},
                {"nombre": "NFT_Alpha", "peso": 3000, "ganancia": 2500}
            ]
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert data["ganancia_total"] == 4800
        assert data["peso_total"] == 4800
        
        expected_items = {"Cripto_1", "Cripto_2", "ETF_1", "ETF_2"}
        selected_items = set(data["seleccionados"])
        assert selected_items == expected_items
    
    def test_capacidad_negativa(self):
        """Test con capacidad negativa (debe fallar)."""
        payload = {
            "capacidad": -1000,
            "objetos": [
                {"nombre": "A", "peso": 1000, "ganancia": 500}
            ]
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 422
        assert "detail" in response.json()
    
    def test_peso_negativo(self):
        """Test con peso negativo (debe fallar)."""
        payload = {
            "capacidad": 1000,
            "objetos": [
                {"nombre": "A", "peso": -500, "ganancia": 300}
            ]
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 422
        assert "detail" in response.json()
    
    def test_ganancia_negativa(self):
        """Test con ganancia negativa (debe fallar)."""
        payload = {
            "capacidad": 1000,
            "objetos": [
                {"nombre": "A", "peso": 500, "ganancia": -300}
            ]
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 422
        assert "detail" in response.json()
    
    def test_nombre_vacio(self):
        """Test con nombre vacío (debe fallar)."""
        payload = {
            "capacidad": 1000,
            "objetos": [
                {"nombre": "", "peso": 500, "ganancia": 300}
            ]
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 422
        assert "detail" in response.json()
    
    def test_lista_objetos_vacia(self):
        """Test con lista de objetos vacía (debe fallar)."""
        payload = {
            "capacidad": 1000,
            "objetos": []
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 422
        assert "detail" in response.json()
    
    def test_tipos_invalidos_capacidad(self):
        """Test con tipo inválido para capacidad."""
        payload = {
            "capacidad": "invalid",
            "objetos": [
                {"nombre": "A", "peso": 500, "ganancia": 300}
            ]
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 422
        assert "detail" in response.json()
    
    def test_tipos_invalidos_peso(self):
        """Test con tipo inválido para peso."""
        payload = {
            "capacidad": 1000,
            "objetos": [
                {"nombre": "A", "peso": "invalid", "ganancia": 300}
            ]
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 422
        assert "detail" in response.json()
    
    def test_tipos_invalidos_ganancia(self):
        """Test con tipo inválido para ganancia."""
        payload = {
            "capacidad": 1000,
            "objetos": [
                {"nombre": "A", "peso": 500, "ganancia": "invalid"}
            ]
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 422
        assert "detail" in response.json()
    
    def test_campos_faltantes(self):
        """Test con campos faltantes."""
        payload = {
            "capacidad": 1000,
            "objetos": [
                {"nombre": "A", "peso": 500}  # Falta ganancia
            ]
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 422
        assert "detail" in response.json()
    
    def test_capacidad_cero_api(self):
        """Test con capacidad = 0 a través de la API."""
        payload = {
            "capacidad": 0,
            "objetos": [
                {"nombre": "A", "peso": 1000, "ganancia": 500}
            ]
        }
        
        response = client.post("/optimizar", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert data["seleccionados"] == []
        assert data["ganancia_total"] == 0
        assert data["peso_total"] == 0
