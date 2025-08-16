"""
Servicio de optimización de portafolio usando algoritmo Knapsack 0/1 con programación dinámica.
"""
from typing import List, Tuple, Dict, Any


class PortfolioOptimizer:
    """
    Optimizador de portafolio que resuelve el problema de knapsack 0/1
    usando programación dinámica para encontrar la combinación óptima de objetos.
    """
    
    def __init__(self):
        pass
    
    def optimize(self, capacidad: int, objetos: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Optimiza el portafolio usando programación dinámica (knapsack 0/1).
        
        Args:
            capacidad: Capacidad máxima del portafolio
            objetos: Lista de objetos con nombre, peso y ganancia
            
        Returns:
            Diccionario con seleccionados, ganancia_total y peso_total
        """
        if not objetos:
            return {
                "seleccionados": [],
                "ganancia_total": 0,
                "peso_total": 0
            }
        
        n = len(objetos)
        
        # Crear tabla DP: dp[i][w] = máxima ganancia con primeros i objetos y capacidad w
        dp = [[0 for _ in range(capacidad + 1)] for _ in range(n + 1)]
        
        # Llenar la tabla DP
        for i in range(1, n + 1):
            peso_actual = objetos[i-1]["peso"]
            ganancia_actual = objetos[i-1]["ganancia"]
            
            for w in range(capacidad + 1):
                # No incluir el objeto actual
                dp[i][w] = dp[i-1][w]
                
                # Incluir el objeto actual si cabe
                if peso_actual <= w:
                    ganancia_con_objeto = dp[i-1][w - peso_actual] + ganancia_actual
                    dp[i][w] = max(dp[i][w], ganancia_con_objeto)
        
        # Reconstruir la solución (backtracking)
        seleccionados = []
        peso_total = 0
        ganancia_total = dp[n][capacidad]
        
        w = capacidad
        for i in range(n, 0, -1):
            # Si el valor cambió, significa que incluimos este objeto
            if dp[i][w] != dp[i-1][w]:
                objeto_seleccionado = objetos[i-1]
                seleccionados.append(objeto_seleccionado["nombre"])
                peso_total += objeto_seleccionado["peso"]
                w -= objeto_seleccionado["peso"]
        
        # Invertir la lista para mantener el orden original
        seleccionados.reverse()
        
        return {
            "seleccionados": seleccionados,
            "ganancia_total": ganancia_total,
            "peso_total": peso_total
        }
