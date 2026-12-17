const base = require("./datos");
function generarVentas(n) {
  const ventas = [],
    azar = (limite) => Math.floor(Math.random() * limite);
  for (let i = 0; i < n; i++) {
    const modelo = base[azar(base.length)];
    ventas.push({
      ...modelo,
      id: i + 1,
      cliente: "C" + (1 + azar(Math.max(1, Math.floor(n / 3)))),
      ciudad: base[azar(base.length)].ciudad,
      cantidad: 1 + azar(5),
    });
  }
  return ventas;
}
module.exports = { generarVentas };
