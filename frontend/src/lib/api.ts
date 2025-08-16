/**
 * Cliente API para comunicación con el backend del optimizador de portafolio.
 */

export interface Objeto {
  nombre: string;
  peso: number;
  ganancia: number;
}

export interface OptimizarRequest {
  capacidad: number;
  objetos: Objeto[];
}

export interface OptimizarResponse {
  seleccionados: string[];
  ganancia_total: number;
  peso_total: number;
}

export interface ErrorResponse {
  detail: string;
}

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8000';

/**
 * Optimiza un portafolio enviando la petición al backend.
 */
export async function optimizar(payload: OptimizarRequest): Promise<OptimizarResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/optimizar`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData: ErrorResponse = await response.json();
      throw new Error(errorData.detail || `Error ${response.status}: ${response.statusText}`);
    }

    const data: OptimizarResponse = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Error de conexión con el servidor');
  }
}

/**
 * Verifica el estado de salud del backend.
 */
export async function healthCheck(): Promise<{ status: string; service: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error('No se puede conectar con el servidor');
  }
}
