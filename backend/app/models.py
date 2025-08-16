"""
Modelos de datos para el optimizador de portafolio.
"""
from dataclasses import dataclass
from typing import List, Dict, Any


@dataclass
class ObjetoPortafolio:
    """Clase que representa un objeto del portafolio."""
    nombre: str
    peso: int
    ganancia: int
    
    def __post_init__(self):
        """Validaciones adicionales después de la inicialización."""
        if not self.nombre or not self.nombre.strip():
            raise ValueError("El nombre no puede estar vacío")
        if self.peso < 0:
            raise ValueError("El peso debe ser >= 0")
        if self.ganancia < 0:
            raise ValueError("La ganancia debe ser >= 0")
    
    def to_dict(self) -> Dict[str, Any]:
        """Convierte el objeto a diccionario."""
        return {
            "nombre": self.nombre,
            "peso": self.peso,
            "ganancia": self.ganancia
        }


@dataclass
class ResultadoOptimizacion:
    """Clase que representa el resultado de la optimización."""
    seleccionados: List[str]
    ganancia_total: int
    peso_total: int
    
    def to_dict(self) -> Dict[str, Any]:
        """Convierte el resultado a diccionario."""
        return {
            "seleccionados": self.seleccionados,
            "ganancia_total": self.ganancia_total,
            "peso_total": self.peso_total
        }
