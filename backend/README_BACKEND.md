# Backend - Portfolio Optimizer API

Microservicio desarrollado con FastAPI que resuelve el problema de optimización de portafolio usando el algoritmo Knapsack 0/1 con programación dinámica.

## Características

- **Algoritmo**: Knapsack 0/1 con programación dinámica (no fuerza bruta)
- **Framework**: FastAPI con Pydantic para validación
- **Validaciones**: Capacidad ≥ 0, pesos/ganancias ≥ 0, nombres no vacíos
- **Tests**: Cobertura completa con pytest
- **Documentación**: OpenAPI automática en `/docs`

## Estructura

```
backend/
├── app/
│   ├── main.py              # API principal
│   ├── models.py            # Modelos de datos
│   ├── schemas.py           # Esquemas Pydantic
│   ├── services/
│   │   └── optimizer.py     # Algoritmo de optimización
│   └── tests/
│       ├── test_optimizer.py # Tests del optimizador
│       └── test_api.py      # Tests de la API
├── requirements.txt         # Dependencias
├── Dockerfile              # Imagen Docker
└── README_BACKEND.md       # Esta documentación
```

## Instalación Local

1. **Crear entorno virtual**:
```bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
# o
venv\Scripts\activate     # Windows
```

2. **Instalar dependencias**:
```bash
pip install -r requirements.txt
```

3. **Ejecutar servidor**:
```bash
uvicorn app.main:app --reload --port 8000
```

4. **Acceder a la documentación**:
- OpenAPI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## API Endpoints

### POST /optimizar

Optimiza un portafolio usando programación dinámica.

**Request**:
```json
{
  "capacidad": 10000,
  "objetos": [
    {"nombre": "Fondo_A", "peso": 2000, "ganancia": 1500},
    {"nombre": "Fondo_B", "peso": 4000, "ganancia": 3500}
  ]
}
```

**Response**:
```json
{
  "seleccionados": ["Fondo_B"],
  "ganancia_total": 3500,
  "peso_total": 4000
}
```

### GET /health

Verificación de salud del servicio.

**Response**:
```json
{
  "status": "healthy",
  "service": "portfolio-optimizer"
}
```

## Validaciones

- `capacidad`: Entero ≥ 0
- `objetos`: Lista no vacía
- `nombre`: String no vacío
- `peso`: Entero ≥ 0
- `ganancia`: Entero ≥ 0

## Códigos de Error

- **200**: Optimización exitosa
- **400**: Datos inválidos
- **422**: Error de validación Pydantic
- **500**: Error interno del servidor

## Tests

Ejecutar todos los tests:
```bash
pytest -q
```

Ejecutar con cobertura:
```bash
pytest --cov=app tests/
```

### Casos de Prueba

Los tests incluyen:
- 3 casos de éxito del examen
- Capacidad = 0
- Objetos con peso = 0
- Proyectos duplicados por nombre
- Validaciones de entrada
- Casos límite

## Docker

**Construir imagen**:
```bash
docker build -t portfolio-optimizer-backend .
```

**Ejecutar contenedor**:
```bash
docker run -p 8000:8000 portfolio-optimizer-backend
```

## Algoritmo

El optimizador utiliza programación dinámica para resolver el problema Knapsack 0/1:

1. **Tabla DP**: `dp[i][w]` = máxima ganancia con primeros `i` objetos y capacidad `w`
2. **Recurrencia**: `dp[i][w] = max(dp[i-1][w], dp[i-1][w-peso[i]] + ganancia[i])`
3. **Reconstrucción**: Backtracking para obtener objetos seleccionados

**Complejidad**: O(n × capacidad) tiempo, O(n × capacidad) espacio

## Desarrollo

**Estructura del código**:
- `main.py`: Endpoints FastAPI y manejo de errores
- `schemas.py`: Validación con Pydantic
- `services/optimizer.py`: Algoritmo de programación dinámica
- `models.py`: Modelos de datos auxiliares

**Logging**: Configurado para desarrollo y producción
