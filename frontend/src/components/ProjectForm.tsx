/**
 * Componente de formulario para configurar el portafolio y ejecutar la optimización.
 */
import React, { useState } from 'react';
import { Objeto, OptimizarRequest } from '../lib/api';
import { CASOS_PRUEBA } from './SampleData';

interface ProjectFormProps {
  onOptimizar: (request: OptimizarRequest) => void;
  loading: boolean;
}

export const ProjectForm: React.FC<ProjectFormProps> = ({ onOptimizar, loading }) => {
  const [capacidad, setCapacidad] = useState<number>(10000);
  const [objetos, setObjetos] = useState<Objeto[]>([
    { nombre: '', peso: 0, ganancia: 0 }
  ]);

  const agregarObjeto = () => {
    setObjetos([...objetos, { nombre: '', peso: 0, ganancia: 0 }]);
  };

  const eliminarObjeto = (index: number) => {
    if (objetos.length > 1) {
      setObjetos(objetos.filter((_, i) => i !== index));
    }
  };

  const actualizarObjeto = (index: number, campo: keyof Objeto, valor: string | number) => {
    const nuevosObjetos = [...objetos];
    nuevosObjetos[index] = { ...nuevosObjetos[index], [campo]: valor };
    setObjetos(nuevosObjetos);
  };

  const cargarEjemplo = (casoIndex: number) => {
    const caso = CASOS_PRUEBA[casoIndex];
    if (caso) {
      setCapacidad(caso.capacidad);
      setObjetos([...caso.objetos]);
    }
  };

  const limpiarFormulario = () => {
    setCapacidad(0);
    setObjetos([{ nombre: '', peso: 0, ganancia: 0 }]);
  };

  const validarFormulario = (): string | null => {
    if (capacidad < 0) {
      return 'La capacidad debe ser mayor o igual a 0';
    }

    const objetosValidos = objetos.filter(obj => obj.nombre.trim() !== '');
    if (objetosValidos.length === 0) {
      return 'Debe agregar al menos un objeto con nombre válido';
    }

    for (const obj of objetosValidos) {
      if (obj.peso < 0) {
        return `El peso de "${obj.nombre}" debe ser mayor o igual a 0`;
      }
      if (obj.ganancia < 0) {
        return `La ganancia de "${obj.nombre}" debe ser mayor o igual a 0`;
      }
    }

    return null;
  };

  const manejarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const error = validarFormulario();
    if (error) {
      alert(error);
      return;
    }

    const objetosValidos = objetos.filter(obj => obj.nombre.trim() !== '');
    
    onOptimizar({
      capacidad,
      objetos: objetosValidos
    });
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Configuración del Portafolio</h2>
      
      {/* Botones de ejemplos */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Cargar Ejemplos:</h3>
        <div className="flex flex-wrap gap-2">
          {CASOS_PRUEBA.map((caso, index) => (
            <button
              key={index}
              type="button"
              onClick={() => cargarEjemplo(index)}
              className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
            >
              {caso.nombre}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={manejarSubmit} className="space-y-6">
        {/* Capacidad */}
        <div>
          <label htmlFor="capacidad" className="block text-sm font-medium text-gray-700 mb-2">
            Capacidad del Portafolio (Presupuesto)
          </label>
          <input
            type="number"
            id="capacidad"
            value={capacidad}
            onChange={(e) => setCapacidad(Math.max(0, parseInt(e.target.value) || 0))}
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Ej: 10000"
          />
        </div>

        {/* Lista de objetos */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="block text-sm font-medium text-gray-700">
              Proyectos de Inversión
            </label>
            <button
              type="button"
              onClick={agregarObjeto}
              className="px-3 py-1 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              + Agregar Proyecto
            </button>
          </div>

          <div className="space-y-3">
            {objetos.map((objeto, index) => (
              <div key={index} className="flex gap-3 items-center p-3 bg-gray-50 rounded-md">
                <div className="flex-1">
                  <input
                    type="text"
                    value={objeto.nombre}
                    onChange={(e) => actualizarObjeto(index, 'nombre', e.target.value)}
                    placeholder="Nombre del proyecto"
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div className="w-24">
                  <input
                    type="number"
                    value={objeto.peso}
                    onChange={(e) => actualizarObjeto(index, 'peso', Math.max(0, parseInt(e.target.value) || 0))}
                    placeholder="Costo"
                    min="0"
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div className="w-24">
                  <input
                    type="number"
                    value={objeto.ganancia}
                    onChange={(e) => actualizarObjeto(index, 'ganancia', Math.max(0, parseInt(e.target.value) || 0))}
                    placeholder="Ganancia"
                    min="0"
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                {objetos.length > 1 && (
                  <button
                    type="button"
                    onClick={() => eliminarObjeto(index)}
                    className="p-1 text-red-600 hover:text-red-800 transition-colors"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="text-xs text-gray-500 mt-2">
            <p><strong>Nombre:</strong> Identificador del proyecto (requerido)</p>
            <p><strong>Costo:</strong> Peso o costo del proyecto (≥ 0)</p>
            <p><strong>Ganancia:</strong> Beneficio esperado del proyecto (≥ 0)</p>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className={`flex-1 py-2 px-4 rounded-md text-white font-medium transition-colors ${
              loading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Optimizando...
              </span>
            ) : (
              'Calcular Optimización'
            )}
          </button>
          
          <button
            type="button"
            onClick={limpiarFormulario}
            disabled={loading}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
          >
            Limpiar
          </button>
        </div>
      </form>
    </div>
  );
};
