"""
API principal del microservicio de optimización de portafolio.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import ValidationError
import logging

from .schemas import OptimizarRequest, OptimizarResponse, ErrorResponse
from .services.optimizer import PortfolioOptimizer

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Crear instancia de FastAPI
app = FastAPI(
    title="Portfolio Optimizer API",
    description="Microservicio para optimización de portafolio usando algoritmo Knapsack 0/1 con programación dinámica",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configurar CORS para permitir conexiones desde el frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:4173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Instancia del optimizador
optimizer = PortfolioOptimizer()


@app.get("/")
async def root():
    """Endpoint raíz con información básica de la API."""
    return {
        "message": "Portfolio Optimizer API",
        "version": "1.0.0",
        "description": "Microservicio para optimización de portafolio usando Knapsack 0/1 con programación dinámica",
        "endpoints": {
            "optimize": "POST /optimizar",
            "docs": "GET /docs",
            "openapi": "GET /openapi.json"
        }
    }


@app.get("/health")
async def health_check():
    """Endpoint de verificación de salud del servicio."""
    return {"status": "healthy", "service": "portfolio-optimizer"}


@app.post(
    "/optimizar",
    response_model=OptimizarResponse,
    responses={
        200: {"model": OptimizarResponse, "description": "Optimización exitosa"},
        400: {"model": ErrorResponse, "description": "Datos de entrada inválidos"},
        422: {"model": ErrorResponse, "description": "Error de validación"}
    },
    summary="Optimizar portafolio",
    description="Optimiza un portafolio usando el algoritmo Knapsack 0/1 con programación dinámica"
)
async def optimizar_portafolio(request: OptimizarRequest):
    """
    Optimiza un portafolio de inversión usando programación dinámica.
    
    - **capacidad**: Capacidad máxima del portafolio (presupuesto)
    - **objetos**: Lista de objetos con nombre, peso (costo) y ganancia
    
    Retorna la combinación óptima de objetos que maximiza la ganancia
    sin exceder la capacidad.
    """
    try:
        logger.info(f"Optimizando portafolio con capacidad: {request.capacidad}")
        logger.info(f"Número de objetos: {len(request.objetos)}")
        
        # Convertir objetos Pydantic a diccionarios
        objetos_dict = [obj.dict() for obj in request.objetos]
        
        # Ejecutar optimización
        resultado = optimizer.optimize(request.capacidad, objetos_dict)
        
        logger.info(f"Optimización completada. Seleccionados: {resultado['seleccionados']}")
        
        return OptimizarResponse(**resultado)
        
    except ValidationError as e:
        logger.error(f"Error de validación: {e}")
        raise HTTPException(
            status_code=422,
            detail=f"Error de validación: {str(e)}"
        )
    except ValueError as e:
        logger.error(f"Error en los datos: {e}")
        raise HTTPException(
            status_code=400,
            detail=f"Datos inválidos: {str(e)}"
        )
    except Exception as e:
        logger.error(f"Error interno: {e}")
        raise HTTPException(
            status_code=500,
            detail="Error interno del servidor"
        )


@app.exception_handler(ValidationError)
async def validation_exception_handler(request, exc):
    """Manejador personalizado para errores de validación Pydantic."""
    return JSONResponse(
        status_code=422,
        content={"detail": f"Error de validación: {str(exc)}"}
    )


@app.exception_handler(ValueError)
async def value_error_handler(request, exc):
    """Manejador personalizado para errores de valor."""
    return JSONResponse(
        status_code=400,
        content={"detail": f"Datos inválidos: {str(exc)}"}
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
