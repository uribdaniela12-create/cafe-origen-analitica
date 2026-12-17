const a = require("./analitica"),
  c = require("./catalogo"),
  t = require("./tiempo");
function base(v) {
  const dia = a.ventasDelDia(v, "2026-09-01");
  return {
    total: a.totalVendido(v),
    unidades: a.unidadesVendidas(v),
    mayor: a.ventaMayor(v),
    ticket: a.ticketPromedio(v),
    ciudades: a.totalPorCiudad(v),
    productos: a.unidadesPorProducto(v),
    ranking: a.topProductosPorValor(v, 3),
    primeroSeptiembre: a.totalVendido(dia),
    ticketDia: a.ticketPromedio(dia),
    diezSeptiembre: a.totalVendido(a.ventasDelDia(v, "2026-09-10")),
  };
}
function informe(v) {
  const clientes = require("./indices").clientesRecurrentesSet(v);
  return {
    ...base(v),
    recurrentes: clientes.length,
    muestra: clientes.slice(0, 10),
    estrellas: c.productoEstrellaPorCiudad(v),
    combo: c.comboRegalo(c.catalogo, 87000),
    cupon: c.primerClienteUnico(v),
    septiembreEnMiles: t.mejorSemana(t.septiembre, 7),
  };
}
module.exports = { base, informe };
