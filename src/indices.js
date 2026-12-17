function clientesRecurrentesSet(a) {
  const vistos = new Set(),
    r = new Set();
  for (const { cliente } of a) {
    if (vistos.has(cliente)) r.add(cliente);
    vistos.add(cliente);
  }
  return [...r];
}
function comprasPorCliente(a) {
  const m = new Map();
  for (const { cliente } of a) m.set(cliente, (m.get(cliente) || 0) + 1);
  return m;
}
function recurrentesMap(a) {
  return [...comprasPorCliente(a)].filter(([, n]) => n > 1).map(([k]) => k);
}
module.exports = { clientesRecurrentesSet, comprasPorCliente, recurrentesMap };
if (require.main === module) {
  const { clientesRecurrentes } = require("./recurrentes"),
    { generarVentas } = require("./generador");
  for (const a of [require("./datos"), generarVentas(5000)])
    for (const f of [clientesRecurrentesSet, recurrentesMap])
      require("node:assert/strict").deepEqual(
        f(a).sort(),
        clientesRecurrentes(a).sort(),
      );
  for (const n of [1000, 10000, 100000]) {
    const a = generarVentas(n);
    for (const f of [
      clientesRecurrentes,
      clientesRecurrentesSet,
      recurrentesMap,
    ]) {
      if (n > 10000 && f === clientesRecurrentes) continue;
      const k = n + " " + f.name;
      console.time(k);
      f(a);
      console.timeEnd(k);
    }
  }
}
