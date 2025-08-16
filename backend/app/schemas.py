"""
Esquemas Pydantic para validación de datos de entrada y salida.
"""
from typing import List
from pydantic import BaseModel, Field, validator


class Objeto(BaseModel):
    """Modelo para un objeto del portafolio."""
    nombre: str = Field(..., min_length=1, description="Nombre del objeto, no puede estar vacío")
    peso: int = Field(..., ge=0, description="Peso del objeto, debe ser >= 0")
    ganancia: int = Field(..., ge=0, description="Ganancia del objeto, debe ser >= 0")
    
    @validator('nombre')
    def nombre_no_vacio(cls, v):
        if not v or not v.strip():
            raise ValueError('El nombre no puede estar vacío')
        return v.strip()


class OptimizarRequest(BaseModel):
    """Modelo para la petición de optimización."""
    capacidad: int = Field(..., ge=0, description="Capacidad máxima del portafolio, debe ser >= 0")
    objetos: List[Objeto] = Field(..., min_items=1, description="Lista de objetos, no puede estar vacía")
    
    @validator('objetos')
    def objetos_no_vacio(cls, v):
        if not v:
            raise ValueError('La lista de objetos no puede estar vacía')
        return v


class OptimizarResponse(BaseModel):
    """Modelo para la respuesta de optimización."""
    seleccionados: List[str] = Field(..., description="Lista de nombres de objetos seleccionados")
    ganancia_total: int = Field(..., description="Ganancia total de los objetos seleccionados")
    peso_total: int = Field(..., description="Peso total de los objetos seleccionados")


class ErrorResponse(BaseModel):
    """Modelo para respuestas de error."""
    detail: str = Field(..., description="Descripción del error")
