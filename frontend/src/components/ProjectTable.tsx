/**
 * Componente para mostrar la tabla de proyectos seleccionados.
 */
import React from 'react';
import { Objeto } from '../lib/api';

interface ProjectTableProps {
  objetos: Objeto[];
  seleccionados: string[];
}

export const ProjectTable: React.FC<ProjectTableProps> = ({ objetos, seleccionados }) => {
  // Filtrar solo los objetos seleccionados
  const objetosSeleccionados = objetos.filter(obj => seleccionados.includes(obj.nombre));

  if (objetosSeleccionados.length === 0) {
    return (
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Proyectos Seleccionados</h3>
        <p className="text-gray-500 text-center py-8">No hay proyectos seleccionados</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Proyectos Seleccionados</h3>
        <p className="text-sm text-gray-600 mt-1">
          {objetosSeleccionados.length} proyecto{objetosSeleccionados.length !== 1 ? 's' : ''} seleccionado{objetosSeleccionados.length !== 1 ? 's' : ''}
        </p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nombre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Costo (Peso)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ganancia
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ratio Ganancia/Costo
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {objetosSeleccionados.map((objeto, index) => {
              const ratio = objeto.peso > 0 ? (objeto.ganancia / objeto.peso).toFixed(2) : '∞';
              
              return (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8">
                        <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
                          <span className="text-sm font-medium text-indigo-800">
                            {objeto.nombre.charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {objeto.nombre}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {objeto.peso.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      ${objeto.ganancia.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      parseFloat(ratio) > 1 
                        ? 'bg-green-100 text-green-800' 
                        : parseFloat(ratio) > 0.5 
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {ratio}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <div className="flex justify-between text-sm">
          <span className="font-medium text-gray-900">
            Total Costo: {objetosSeleccionados.reduce((sum, obj) => sum + obj.peso, 0).toLocaleString()}
          </span>
          <span className="font-medium text-gray-900">
            Total Ganancia: ${objetosSeleccionados.reduce((sum, obj) => sum + obj.ganancia, 0).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
};
