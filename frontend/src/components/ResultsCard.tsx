/**
 * Componente para mostrar los resultados de la optimización.
 */
import React from 'react';
import { OptimizarResponse } from '../lib/api';

interface ResultsCardProps {
  resultado: OptimizarResponse;
}

export const ResultsCard: React.FC<ResultsCardProps> = ({ resultado }) => {
  const { seleccionados, ganancia_total, peso_total } = resultado;

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <svg className="h-5 w-5 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Resultado de la Optimización
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-sm font-medium text-green-800">Ganancia Total</div>
          <div className="text-2xl font-bold text-green-900">
            ${ganancia_total.toLocaleString()}
          </div>
        </div>
        
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-sm font-medium text-blue-800">Peso Total</div>
          <div className="text-2xl font-bold text-blue-900">
            {peso_total.toLocaleString()}
          </div>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="text-sm font-medium text-purple-800">Elementos Seleccionados</div>
          <div className="text-2xl font-bold text-purple-900">
            {seleccionados.length}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h4 className="text-md font-medium text-gray-900 mb-2">Elementos Seleccionados:</h4>
        {seleccionados.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {seleccionados.map((nombre, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800"
              >
                {nombre}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 italic">No se seleccionaron elementos</p>
        )}
      </div>

      {/* Gráfico simple de barras (placeholder) */}
      <div className="mt-6">
        <h4 className="text-md font-medium text-gray-900 mb-3">Visualización (Placeholder)</h4>
        <div className="bg-gray-100 p-4 rounded-lg text-center text-gray-600">
          <svg className="mx-auto h-12 w-12 text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <p className="text-sm">Gráfico de barras comparando ganancia vs costo</p>
          <p className="text-xs text-gray-500 mt-1">(Implementar con librería de gráficos)</p>
        </div>
      </div>
    </div>
  );
};
