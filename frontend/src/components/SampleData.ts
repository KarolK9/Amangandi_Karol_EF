/**
 * Datos de ejemplo para los casos de prueba del examen.
 */
import { Objeto } from '../lib/api';

export interface CasoPrueba {
  nombre: string;
  descripcion: string;
  capacidad: number;
  objetos: Objeto[];
  resultadoEsperado: {
    seleccionados: string[];
    ganancia_total: number;
    peso_total: number;
  };
}

export const CASOS_PRUEBA: CasoPrueba[] = [
  {
    nombre: "Caso de Éxito 1",
    descripcion: "Fondos de inversión con capacidad 10,000",
    capacidad: 10000,
    objetos: [
      { nombre: "Fondo_A", peso: 2000, ganancia: 1500 },
      { nombre: "Fondo_B", peso: 4000, ganancia: 3500 },
      { nombre: "Fondo_C", peso: 5000, ganancia: 4000 },
      { nombre: "Fondo_D", peso: 3000, ganancia: 2500 },
      { nombre: "Fondo_E", peso: 1500, ganancia: 1800 }
    ],
    resultadoEsperado: {
      seleccionados: ["Fondo_B", "Fondo_C", "Fondo_E"],
      ganancia_total: 9300,
      peso_total: 10500
    }
  },
  {
    nombre: "Caso de Éxito 2",
    descripcion: "Acciones y bonos con capacidad 8,000",
    capacidad: 8000,
    objetos: [
      { nombre: "Acción_X", peso: 1000, ganancia: 800 },
      { nombre: "Acción_Y", peso: 2500, ganancia: 2200 },
      { nombre: "Acción_Z", peso: 3000, ganancia: 2800 },
      { nombre: "Bono_P", peso: 4000, ganancia: 3000 },
      { nombre: "Bono_Q", peso: 1500, ganancia: 1200 }
    ],
    resultadoEsperado: {
      seleccionados: ["Acción_Y", "Acción_Z", "Bono_Q"],
      ganancia_total: 6200,
      peso_total: 7000
    }
  },
  {
    nombre: "Caso de Éxito 3",
    descripcion: "Criptomonedas, ETFs y NFTs con capacidad 5,000",
    capacidad: 5000,
    objetos: [
      { nombre: "Cripto_1", peso: 500, ganancia: 700 },
      { nombre: "Cripto_2", peso: 800, ganancia: 1000 },
      { nombre: "ETF_1", peso: 1500, ganancia: 1300 },
      { nombre: "ETF_2", peso: 2000, ganancia: 1800 },
      { nombre: "NFT_Alpha", peso: 3000, ganancia: 2500 }
    ],
    resultadoEsperado: {
      seleccionados: ["Cripto_1", "Cripto_2", "ETF_2", "ETF_1"],
      ganancia_total: 4800,
      peso_total: 4800
    }
  }
];

/**
 * Obtiene un caso de prueba por índice.
 */
export function getCasoPrueba(indice: number): CasoPrueba | null {
  return CASOS_PRUEBA[indice] || null;
}

/**
 * Obtiene todos los casos de prueba.
 */
export function getTodosCasos(): CasoPrueba[] {
  return CASOS_PRUEBA;
}
