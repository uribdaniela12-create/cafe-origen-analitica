# Café Origen · rendimiento v0.2

## Operaciones observadas con node src/medir.js

n | primeraVenta | totalVendido | ventaMayor | totalPorCiudad
---|---|---|---|---
100|1|100|199|100
1000|1|1000|1999|1000
10000|1|10000|19999|10000
100000|1|100000|199999|100000

## Costo del motor

n son ventas, m coincidencias, p productos y c ciudades. Las columnas finales cuentan visitas o pares para diez mil ventas y su proyección para un millón. Se supone un catálogo fijo.

Función y propósito | Tiempo | Espacio auxiliar y salida | Motivo | 10 mil | 1 millón
---|---|---|---|---|---
valorVenta / primeraVenta | O(1) | O(1) | multiplicación o acceso | 1 | 1
totalVendido, unidadesVendidas y variantes M | O(n) | O(1) | acumular valores | 10000 | 1000000
ventaMayor | O(n) | O(1) | visitar y comparar | 19999 | 1999999
ticketPromedio | O(n) | O(1) | contar ventas positivas | 10000 | 1000000
ventasPorCiudad y totalCiudadUnaPasada | O(n) | O(1) | sumar coincidencias | 10000 | 1000000
ventasPorCiudadM | O(n) | O(m) | filtrar y reducir | 10000+m | 1000000+m
totalCiudadCadena | O(n) | O(n) | transformar, filtrar y sumar | ≤40000 | ≤4000000
totalPorCiudad / unidadesPorProducto | O(n) | O(c) / O(p) | agrupar por clave | 10000 | 1000000
ventasDelDia | O(n) | O(m) | guardar coincidencias | 10000 | 1000000
topProductosPorValor | O(n+p log p) | O(p) | sumar y ordenar productos | 10000 + orden | 1000000 + orden
clientesRecurrentes | O(n²) pares | O(n) | includes añade búsquedas | 49995000 | 499999500000

## Riesgos y plan

Primero, los pares crecen cuadráticamente y cada coincidencia puede exigir una búsqueda lineal adicional. Sustituirlos por claves de cliente. Después, vigilar el ordenamiento si crece el catálogo y los arreglos intermedios por su consumo de memoria. Las sumas simples solo mantienen acumuladores. Con datos comparables, multiplicar por 100 los tiempos lineales de diez mil ventas y por 10000 el de pares da una estimación para un millón. Las mediciones de pares y su proyección están en la bitácora.


## Indexar clientes con Set y Map

    1000 clientesRecurrentes: 3.985ms
    1000 clientesRecurrentesSet: 0.204ms
    1000 recurrentesMap: 0.247ms
    10000 clientesRecurrentes: 411.829ms
    10000 clientesRecurrentesSet: 1.823ms
    10000 recurrentesMap: 4.046ms
    100000 clientesRecurrentesSet: 81.832ms
    100000 recurrentesMap: 66.073ms


## Deslizar ventanas y acercar punteros

    mejorSemanaBruta: 0.116ms
    mejorSemana: 0.066ms
    mejorSemanaBruta: 3.644ms
    mejorSemana: 2.734ms
