/**
 * Componente principal de la aplicación Portfolio Optimizer.
 */
import { useState, useEffect } from 'react';
import { ProjectForm } from './components/ProjectForm';
import { ProjectTable } from './components/ProjectTable';
import { ResultsCard } from './components/ResultsCard';
import { ErrorAlert } from './components/ErrorAlert';
import { optimizar, healthCheck, OptimizarRequest, OptimizarResponse } from './lib/api';

function App() {
  const [resultado, setResultado] = useState<OptimizarResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ultimaRequest, setUltimaRequest] = useState<OptimizarRequest | null>(null);
  const [serverStatus, setServerStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  // Verificar estado del servidor al cargar
  useEffect(() => {
    const checkServer = async () => {
      try {
        await healthCheck();
        setServerStatus('online');
      } catch (error) {
        setServerStatus('offline');
      }
    };

    checkServer();
    // Verificar cada 30 segundos
    const interval = setInterval(checkServer, 30000);
    return () => clearInterval(interval);
  }, []);

  const manejarOptimizacion = async (request: OptimizarRequest) => {
    setLoading(true);
    setError(null);
    setResultado(null);

    try {
      const response = await optimizar(request);
      setResultado(response);
      setUltimaRequest(request);
      setServerStatus('online');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      setError(errorMessage);
      
      // Si es error de conexión, actualizar estado del servidor
      if (errorMessage.includes('conexión') || errorMessage.includes('conectar')) {
        setServerStatus('offline');
      }
    } finally {
      setLoading(false);
    }
  };

  const cerrarError = () => {
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Portfolio Optimizer</h1>
              <span className="ml-3 text-sm text-gray-500">
                Optimización con Programación Dinámica
              </span>
            </div>
            
            {/* Estado del servidor */}
            <div className="flex items-center space-x-2">
              <div className={`h-2 w-2 rounded-full ${
                serverStatus === 'online' ? 'bg-green-500' : 
                serverStatus === 'offline' ? 'bg-red-500' : 'bg-yellow-500'
              }`}></div>
              <span className="text-sm text-gray-600">
                {serverStatus === 'online' ? 'Servidor Online' : 
                 serverStatus === 'offline' ? 'Servidor Offline' : 'Verificando...'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Alerta de servidor offline */}
        {serverStatus === 'offline' && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-md p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">
                  Servidor Backend No Disponible
                </h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>No se puede conectar con el servidor backend. Asegúrate de que esté ejecutándose en http://localhost:8000</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Alerta de error */}
        {error && (
          <ErrorAlert message={error} onClose={cerrarError} />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulario */}
          <div className="space-y-6">
            <ProjectForm onOptimizar={manejarOptimizacion} loading={loading} />
            
            {/* Información del algoritmo */}
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <h3 className="text-sm font-medium text-blue-800 mb-2">
                Algoritmo: Knapsack 0/1 con Programación Dinámica
              </h3>
              <p className="text-sm text-blue-700">
                Este optimizador utiliza programación dinámica para encontrar la combinación óptima 
                de proyectos que maximiza la ganancia sin exceder la capacidad del portafolio.
              </p>
              <p className="text-xs text-blue-600 mt-2">
                Complejidad: O(n × capacidad) - Garantiza la solución óptima
              </p>
            </div>
          </div>

          {/* Resultados */}
          <div className="space-y-6">
            {resultado && (
              <>
                <ResultsCard resultado={resultado} />
                {ultimaRequest && (
                  <ProjectTable 
                    objetos={ultimaRequest.objetos} 
                    seleccionados={resultado.seleccionados} 
                  />
                )}
              </>
            )}

            {!resultado && !loading && (
              <div className="bg-white shadow rounded-lg p-8 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Optimización de Portafolio
                </h3>
                <p className="text-gray-600 mb-4">
                  Configura tu portafolio y ejecuta la optimización para ver los resultados
                </p>
                <div className="text-sm text-gray-500">
                  <p>• Ingresa la capacidad de tu portafolio</p>
                  <p>• Agrega proyectos con sus costos y ganancias</p>
                  <p>• Haz clic en "Calcular Optimización"</p>
                </div>
              </div>
            )}

            {loading && (
              <div className="bg-white shadow rounded-lg p-8 text-center">
                <div className="animate-spin mx-auto h-8 w-8 text-indigo-600 mb-4">
                  <svg fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Optimizando Portafolio...
                </h3>
                <p className="text-gray-600">
                  Ejecutando algoritmo de programación dinámica
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>Portfolio Optimizer - Microservicio de optimización con Knapsack 0/1</p>
            <p className="mt-1">
              Desarrollado con FastAPI + React + TypeScript + TailwindCSS
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
