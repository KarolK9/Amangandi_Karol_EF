


- **Entrada**: Capacidad del portafolio (presupuesto) y lista de proyectos con costo y ganancia
- **Objetivo**: Maximizar la ganancia total sin exceder la capacidad
- **Algoritmo**: Programación dinámica O(n × capacidad) - garantiza solución óptima

##  Arquitectura

```
┌─────────────────┐    HTTP/JSON    ┌─────────────────┐
│   Frontend      │ ◄──────────────► │    Backend      │
│   React + TS    │                 │   FastAPI       │
│   Port: 5173    │                 │   Port: 8000    │
└─────────────────┘                 └─────────────────┘
```

- **Backend**: Microservicio FastAPI con algoritmo de programación dinámica
- **Frontend**: SPA React con formulario dinámico y visualización de resultados
- **API**: RESTful con validaciones Pydantic y documentación OpenAPI
- **Docker**: Contenedores para backend y frontend con docker-compose

## Instalación y Ejecución

### Opción 1: Docker Compose 

```bash
# Clonar y navegar al proyecto
cd portfolio-optimizer

# Levantar todos los servicios
docker-compose up --build

# Acceder a las aplicaciones
# Frontend: http://localhost:5173
# Backend API: http://localhost:8000
# Documentación: http://localhost:8000/docs
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### POST /optimizar

Optimiza un portafolio usando programación dinámica.

**Request:**
```json
{
  "capacidad": 10000,
  "objetos": [
    {"nombre": "Fondo_A", "peso": 2000, "ganancia": 1500},
    {"nombre": "Fondo_B", "peso": 4000, "ganancia": 3500}
  ]
}
```

**Response:**
```json
{
  "seleccionados": ["Fondo_B"],
  "ganancia_total": 3500,
  "peso_total": 4000
}
```

### Otros Endpoints
- `GET /` - Información de la API
- `GET /health` - Estado del servicio
- `GET /docs` - Documentación OpenAPI interactiva

## Casos de Prueba

### Caso de Éxito 1: Fondos de Inversión
```json
{
  "capacidad": 10000,
  "objetos": [
    {"nombre": "Fondo_A", "peso": 2000, "ganancia": 1500},
    {"nombre": "Fondo_B", "peso": 4000, "ganancia": 3500},
    {"nombre": "Fondo_C", "peso": 5000, "ganancia": 4000},
    {"nombre": "Fondo_D", "peso": 3000, "ganancia": 2500},
    {"nombre": "Fondo_E", "peso": 1500, "ganancia": 1800}
  ]
}
```
**Resultado esperado:** `["Fondo_B", "Fondo_C", "Fondo_E"]` - Ganancia: 9,300

### Caso de Éxito 2: Acciones y Bonos
```json
{
  "capacidad": 8000,
  "objetos": [
    {"nombre": "Acción_X", "peso": 1000, "ganancia": 800},
    {"nombre": "Acción_Y", "peso": 2500, "ganancia": 2200},
    {"nombre": "Acción_Z", "peso": 3000, "ganancia": 2800},
    {"nombre": "Bono_P", "peso": 4000, "ganancia": 3000},
    {"nombre": "Bono_Q", "peso": 1500, "ganancia": 1200}
  ]
}
```
**Resultado esperado:** `["Acción_Y", "Acción_Z", "Bono_Q"]` - Ganancia: 6,200

### Caso de Éxito 3: Criptos, ETFs y NFTs
```json
{
  "capacidad": 5000,
  "objetos": [
    {"nombre": "Cripto_1", "peso": 500, "ganancia": 700},
    {"nombre": "Cripto_2", "peso": 800, "ganancia": 1000},
    {"nombre": "ETF_1", "peso": 1500, "ganancia": 1300},
    {"nombre": "ETF_2", "peso": 2000, "ganancia": 1800},
    {"nombre": "NFT_Alpha", "peso": 3000, "ganancia": 2500}
  ]
}
```
**Resultado esperado:** `["Cripto_1", "Cripto_2", "ETF_1", "ETF_2"]` - Ganancia: 4,800

## ✅ Validaciones

### Datos de Entrada
- **Capacidad**: Entero ≥ 0
- **Objetos**: Lista no vacía
- **Nombre**: String no vacío
- **Peso**: Entero ≥ 0  
- **Ganancia**: Entero ≥ 0

### Códigos de Error
- **200**: Optimización exitosa
- **400**: Datos inválidos
- **422**: Error de validación Pydantic
- **500**: Error interno del servidor

## Tests

### Backend
```bash
cd backend
pytest -q                    # Ejecutar tests
pytest --cov=app tests/     # Con cobertura
```

**Tests incluidos:**
- 3 casos de éxito del examen
- Casos límite (capacidad=0, pesos=0)
- Validaciones de entrada
- Proyectos duplicados por nombre
- Tests de API completos

### Frontend
Los componentes incluyen validaciones client-side y manejo de errores.

## Documentación

### API
- **OpenAPI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **Postman**: `postman/portfolio_optimizer.postman_collection.json`

### Código
- `backend/README_BACKEND.md` - Documentación del backend
- `frontend/README_FRONTEND.md` - Documentación del frontend

## 🔧 Estructura del Proyecto

```
portfolio-optimizer/
├── backend/                 # Microservicio FastAPI
│   ├── app/
│   │   ├── main.py         # API principal
│   │   ├── schemas.py      # Validaciones Pydantic
│   │   ├── models.py       # Modelos de datos
│   │   ├── services/
│   │   │   └── optimizer.py # Algoritmo DP
│   │   └── tests/          # Tests completos
│   ├── requirements.txt    # Dependencias Python
│   └── Dockerfile         # Imagen Docker
├── frontend/               # Aplicación React
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   ├── lib/api.ts     # Cliente API
│   │   └── App.tsx        # Componente principal
│   ├── package.json       # Dependencias Node
│   └── Dockerfile        # Imagen Docker
├── postman/               # Colección Postman
├── docker-compose.yml     # Orquestación
└── README.md             # Esta documentación
```

##  Características del Frontend

- **Formulario Dinámico**: Agregar/eliminar proyectos
- **Ejemplos Precargados**: 3 casos de prueba
- **Validaciones Client-side**: UX mejorada
- **Estado del Servidor**: Monitoreo de conexión
- **Responsive Design**: Mobile-friendly
- **UI Moderna**: TailwindCSS

## Docker

### Servicios
- **Backend**: Puerto 8000
- **Frontend**: Puerto 5173 (mapeado desde 4173)

### Comandos Útiles
```bash
# Construir y ejecutar
docker-compose up --build

# Solo backend
docker-compose up backend

# Logs
docker-compose logs -f backend

# Limpiar
docker-compose down -v
```

---

**Desarrollado con:** Karol Amangandi
