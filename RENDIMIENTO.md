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


## v1.0 · Integrar reporte de ventas

    10000 base 3.101 ms
    10000 informe 7.932 ms
    100000 base 30.866 ms
    100000 informe 82.207 ms

La comparación usa la mediana de cinco ejecuciones tras calentar el motor, con los mismos datos y sin impresión. Base calcula los indicadores de v0.1 e informe añade análisis. El beneficio de los índices se mide por separado frente al doble ciclo. Para un millón, la estimación lineal en ms corresponde a diez veces cada tiempo de 100000, con catálogo fijo.

Función | Tiempo esperado | Espacio | Estrategia
---|---|---|---
clientesRecurrentesSet, comprasPorCliente, recurrentesMap, primerClienteUnico | O(n) | O(n) | indexar clientes
comboBruto / comboRegalo | O(p²) / O(p) | O(1) / O(p) | pares o complementos
productoEstrellaPorCiudad | O(n) | O(n) | contar combinaciones observadas
mejorSemanaBruta / mejorSemana | O(nk) / O(n) | O(1) | recalcular k días o actualizar la suma
parMasCercano | O(p log p) | O(p) | ordenar copia y recorrer con dos punteros
generarVentas, base e informe | O(n) para catálogo fijo | O(n) como cota superior | generación, filtros y agrupaciones


## Lectura de los resultados

En una ejecución adicional con 100.000 ventas aleatorias, el doble ciclo tomó 74,567 s. La muestra con Set tardó 81,832 ms en otra ejecución del mismo tamaño. Las muestras no son idénticas. Para 10.000 ventas sobre los mismos registros, el costo bajó de 411,829 a 1,823 ms con Set. El informe completo incorpora más cálculos que el básico. La proyección para un millón de ventas es 309 ms para base y 822 ms para informe si se mantiene el crecimiento lineal.

| Ventas | Pares | Set | Map |
|---|---:|---:|---:|
| 1000 | 3,985 ms | 0,204 ms | 0,247 ms |
| 10000 | 411,829 ms | 1,823 ms | 4,046 ms |
| 100000 | 74567 ms | 81,832 ms | 66,073 ms |
