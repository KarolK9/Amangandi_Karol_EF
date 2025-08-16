"""
Tests para el servicio de optimización de portafolio.
"""
import pytest
from app.services.optimizer import PortfolioOptimizer


class TestPortfolioOptimizer:
    """Tests para la clase PortfolioOptimizer."""
    
    def setup_method(self):
        """Configuración antes de cada test."""
        self.optimizer = PortfolioOptimizer()
    
    def test_caso_exito_1(self):
        """Test del caso de éxito 1 del examen."""
        capacidad = 10000
        objetos = [
            {"nombre": "Fondo_A", "peso": 2000, "ganancia": 1500},
            {"nombre": "Fondo_B", "peso": 4000, "ganancia": 3500},
            {"nombre": "Fondo_C", "peso": 5000, "ganancia": 4000},
            {"nombre": "Fondo_D", "peso": 3000, "ganancia": 2500},
            {"nombre": "Fondo_E", "peso": 1500, "ganancia": 1800}
        ]
        
        resultado = self.optimizer.optimize(capacidad, objetos)
        
        assert resultado["seleccionados"] == ["Fondo_B", "Fondo_C", "Fondo_E"]
        assert resultado["ganancia_total"] == 9300
        assert resultado["peso_total"] == 10500
    
    def test_caso_exito_2(self):
        """Test del caso de éxito 2 del examen."""
        capacidad = 8000
        objetos = [
            {"nombre": "Acción_X", "peso": 1000, "ganancia": 800},
            {"nombre": "Acción_Y", "peso": 2500, "ganancia": 2200},
            {"nombre": "Acción_Z", "peso": 3000, "ganancia": 2800},
            {"nombre": "Bono_P", "peso": 4000, "ganancia": 3000},
            {"nombre": "Bono_Q", "peso": 1500, "ganancia": 1200}
        ]
        
        resultado = self.optimizer.optimize(capacidad, objetos)
        
        assert resultado["seleccionados"] == ["Acción_Y", "Acción_Z", "Bono_Q"]
        assert resultado["ganancia_total"] == 6200
        assert resultado["peso_total"] == 7000
    
    def test_caso_exito_3(self):
        """Test del caso de éxito 3 del examen."""
        capacidad = 5000
        objetos = [
            {"nombre": "Cripto_1", "peso": 500, "ganancia": 700},
            {"nombre": "Cripto_2", "peso": 800, "ganancia": 1000},
            {"nombre": "ETF_1", "peso": 1500, "ganancia": 1300},
            {"nombre": "ETF_2", "peso": 2000, "ganancia": 1800},
            {"nombre": "NFT_Alpha", "peso": 3000, "ganancia": 2500}
        ]
        
        resultado = self.optimizer.optimize(capacidad, objetos)
        
        # Verificar que la ganancia total es correcta
        assert resultado["ganancia_total"] == 4800
        assert resultado["peso_total"] == 4800
        
        # Verificar que los elementos seleccionados son correctos
        expected_items = {"Cripto_1", "Cripto_2", "ETF_1", "ETF_2"}
        selected_items = set(resultado["seleccionados"])
        assert selected_items == expected_items
    
    def test_capacidad_cero(self):
        """Test con capacidad = 0."""
        capacidad = 0
        objetos = [
            {"nombre": "A", "peso": 1000, "ganancia": 500},
            {"nombre": "B", "peso": 2000, "ganancia": 1000}
        ]
        
        resultado = self.optimizer.optimize(capacidad, objetos)
        
        assert resultado["seleccionados"] == []
        assert resultado["ganancia_total"] == 0
        assert resultado["peso_total"] == 0
    
    def test_objetos_peso_cero(self):
        """Test con objetos de peso 0 y ganancias positivas."""
        capacidad = 1000
        objetos = [
            {"nombre": "A", "peso": 0, "ganancia": 500},
            {"nombre": "B", "peso": 0, "ganancia": 300},
            {"nombre": "C", "peso": 500, "ganancia": 200}
        ]
        
        resultado = self.optimizer.optimize(capacidad, objetos)
        
        # Debe incluir todos los objetos de peso 0 y el de peso 500
        assert "A" in resultado["seleccionados"]
        assert "B" in resultado["seleccionados"]
        assert "C" in resultado["seleccionados"]
        assert resultado["ganancia_total"] == 1000
        assert resultado["peso_total"] == 500
    
    def test_objetos_duplicados_por_nombre(self):
        """Test con objetos duplicados por nombre (permitidos)."""
        capacidad = 5000
        objetos = [
            {"nombre": "A", "peso": 1000, "ganancia": 800},
            {"nombre": "A", "peso": 2000, "ganancia": 1500},  # Mismo nombre, diferentes valores
            {"nombre": "B", "peso": 1500, "ganancia": 1200}
        ]
        
        resultado = self.optimizer.optimize(capacidad, objetos)
        
        # Debe tratar como objetos distintos
        assert len(resultado["seleccionados"]) >= 1
        assert resultado["ganancia_total"] > 0
        assert resultado["peso_total"] <= capacidad
    
    def test_lista_objetos_vacia(self):
        """Test con lista de objetos vacía."""
        capacidad = 1000
        objetos = []
        
        resultado = self.optimizer.optimize(capacidad, objetos)
        
        assert resultado["seleccionados"] == []
        assert resultado["ganancia_total"] == 0
        assert resultado["peso_total"] == 0
    
    def test_un_solo_objeto_que_cabe(self):
        """Test con un solo objeto que cabe en la capacidad."""
        capacidad = 1000
        objetos = [{"nombre": "A", "peso": 500, "ganancia": 300}]
        
        resultado = self.optimizer.optimize(capacidad, objetos)
        
        assert resultado["seleccionados"] == ["A"]
        assert resultado["ganancia_total"] == 300
        assert resultado["peso_total"] == 500
    
    def test_un_solo_objeto_que_no_cabe(self):
        """Test con un solo objeto que no cabe en la capacidad."""
        capacidad = 500
        objetos = [{"nombre": "A", "peso": 1000, "ganancia": 300}]
        
        resultado = self.optimizer.optimize(capacidad, objetos)
        
        assert resultado["seleccionados"] == []
        assert resultado["ganancia_total"] == 0
        assert resultado["peso_total"] == 0
    
    def test_todos_objetos_no_caben(self):
        """Test donde ningún objeto individual cabe en la capacidad."""
        capacidad = 500
        objetos = [
            {"nombre": "A", "peso": 1000, "ganancia": 800},
            {"nombre": "B", "peso": 2000, "ganancia": 1500},
            {"nombre": "C", "peso": 1500, "ganancia": 1200}
        ]
        
        resultado = self.optimizer.optimize(capacidad, objetos)
        
        assert resultado["seleccionados"] == []
        assert resultado["ganancia_total"] == 0
        assert resultado["peso_total"] == 0
