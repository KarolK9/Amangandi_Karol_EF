# Frontend - Portfolio Optimizer

Aplicación web desarrollada con React + Vite + TypeScript + TailwindCSS para interactuar con el microservicio de optimización de portafolio.

## Características

- **Framework**: React 18 con TypeScript
- **Build Tool**: Vite para desarrollo rápido
- **Estilos**: TailwindCSS para UI moderna
- **Formulario Dinámico**: Agregar/eliminar proyectos
- **Validaciones**: Cliente-side para mejor UX
- **Ejemplos Precargados**: 3 casos de prueba del examen
- **Estado del Servidor**: Monitoreo de conexión con backend

## Estructura

```
frontend/
├── src/
│   ├── components/
│   │   ├── ProjectForm.tsx      # Formulario de configuración
│   │   ├── ProjectTable.tsx     # Tabla de proyectos seleccionados
│   │   ├── ResultsCard.tsx      # Card con resultados
│   │   ├── ErrorAlert.tsx       # Componente de alertas
│   │   └── SampleData.ts        # Datos de ejemplo
│   ├── lib/
│   │   └── api.ts              # Cliente API
│   ├── App.tsx                 # Componente principal
│   ├── main.tsx               # Punto de entrada
│   └── index.css              # Estilos base
├── package.json               # Dependencias
├── vite.config.ts            # Configuración Vite
├── tailwind.config.js        # Configuración TailwindCSS
├── tsconfig.json             # Configuración TypeScript
├── Dockerfile                # Imagen Docker
└── README_FRONTEND.md        # Esta documentación
```

## Instalación Local

1. **Instalar dependencias**:
```bash
npm install
```

2. **Ejecutar en desarrollo**:
```bash
npm run dev
```
La aplicación estará disponible en http://localhost:5173

3. **Construir para producción**:
```bash
npm run build
```

4. **Preview de producción**:
```bash
npm run preview
```
Disponible en http://localhost:4173

## Configuración

### Variables de Entorno

Crear archivo `.env` (opcional):
```
VITE_API_URL=http://localhost:8000
```

Por defecto usa `http://localhost:8000` para el backend.

## Componentes Principales

### ProjectForm
- Formulario dinámico para configurar portafolio
- Validaciones en tiempo real
- Botones para cargar ejemplos predefinidos
- Agregar/eliminar proyectos dinámicamente

### ResultsCard
- Muestra resultados de optimización
- Métricas principales: ganancia total, peso total, elementos seleccionados
- Placeholder para gráfico de barras

### ProjectTable
- Tabla de proyectos seleccionados
- Cálculo de ratios ganancia/costo
- Totales agregados

### ErrorAlert
- Manejo de errores con UI amigable
- Mensajes claros de validación y conexión

## Casos de Ejemplo

La aplicación incluye 3 casos precargados:

1. **Caso de Éxito 1**: Fondos de inversión (capacidad 10,000)
2. **Caso de Éxito 2**: Acciones y bonos (capacidad 8,000)  
3. **Caso de Éxito 3**: Criptos, ETFs y NFTs (capacidad 5,000)

## Validaciones

### Cliente-side
- Capacidad ≥ 0
- Nombres de proyecto no vacíos
- Pesos y ganancias ≥ 0
- Al menos un proyecto válido

### UX Features
- Indicador de estado del servidor
- Loading states durante optimización
- Mensajes de error claros
- Formulario responsivo

## API Integration

El frontend se comunica con el backend a través de:

- `POST /optimizar`: Envía configuración y recibe optimización
- `GET /health`: Verifica estado del servidor

Ver `src/lib/api.ts` para detalles de implementación.

## Docker

**Construir imagen**:
```bash
docker build -t portfolio-optimizer-frontend .
```

**Ejecutar contenedor**:
```bash
docker run -p 4173:4173 portfolio-optimizer-frontend
```

## Desarrollo

### Scripts Disponibles
- `npm run dev`: Servidor de desarrollo
- `npm run build`: Build de producción
- `npm run preview`: Preview del build
- `npm run lint`: Linter ESLint

### Tecnologías
- **React 18**: Hooks, componentes funcionales
- **TypeScript**: Tipado estático
- **Vite**: Build tool moderno
- **TailwindCSS**: Utility-first CSS
- **ESLint**: Linting de código

### Estructura de Estado
- Estado local con `useState`
- Comunicación padre-hijo via props
- Manejo de errores centralizado

## Responsive Design

La aplicación es completamente responsiva:
- **Desktop**: Layout de 2 columnas
- **Tablet**: Layout adaptativo
- **Mobile**: Stack vertical

## Próximas Mejoras

- [ ] Gráfico de barras con librería (Chart.js/Recharts)
- [ ] Persistencia local de configuraciones
- [ ] Exportar resultados a CSV/PDF
- [ ] Modo oscuro
- [ ] Animaciones de transición
