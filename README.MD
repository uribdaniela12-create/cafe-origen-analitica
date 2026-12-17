# Café Origen · Analítica v1.0

Desde la raíz, con Node.js 22 y sin dependencias, ejecuta `node src/reporte.js` para las 12 ventas o `node src/reporte.js 100000` para datos aleatorios.

El reporte muestra cuánto se vendió, qué ciudades y productos aportaron más, cuántos clientes volvieron (con hasta diez ejemplos), quién recibe el cupón y qué combo suma $87.000. La mejor semana usa la serie mensual de septiembre en miles de pesos.

- v0.1 · src/datos.js y analitica.js contienen los registros y cálculos básicos. Ejecuta `node src/pruebas.js`.
- v0.2 · Ejecuta desde src los archivos medir.js, recurrentes.js y ciudad.js con Node para estudiar operaciones y costos.
- v1.0 · indices.js, catalogo.js y tiempo.js prueban frecuencias, combos y ventanas. informe.js integra los resultados. Ejecuta `node src/comparar.js` desde la raíz para repetir la comparación.

Consulta [la bitácora](bitacora.md) y [las mediciones](RENDIMIENTO.md).
