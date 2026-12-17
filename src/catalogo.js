const catalogo = [
  "Origen Nariño 250 g",
  "Origen Huila 500 g",
  "Origen Sierra 500 g",
  "Filtros de papel x100",
  "Taza de cerámica",
  "Origen Huila 1 kg",
  "Prensa francesa",
  "Molino manual",
].map((nombre, i) => ({
  nombre,
  precio: [26, 42, 45, 18, 35, 79, 95, 120][i] * 1000,
}));
function comboBruto(a, v) {
  for (let i = 0; i < a.length; i++)
    for (let j = i + 1; j < a.length; j++)
      if (a[i].precio + a[j].precio === v) return [a[i], a[j]];
  return null;
}
function comboRegalo(a, v) {
  const m = new Map();
  for (const p of a) {
    const otro = m.get(v - p.precio);
    if (otro) return [otro, p];
    m.set(p.precio, p);
  }
  return null;
}
function productoEstrellaPorCiudad(a) {
  const grupos = new Map(),
    r = {};
  for (const v of a) {
    const k = v.ciudad.trim().toLowerCase();
    if (!grupos.has(k)) grupos.set(k, new Map());
    const m = grupos.get(k);
    m.set(v.producto, (m.get(v.producto) || 0) + 1);
  }
  for (const [k, m] of grupos)
    for (const [p, n] of m) if (!r[k] || n > m.get(r[k])) r[k] = p;
  return r;
}
function primerClienteUnico(a) {
  const m = require("./indices").comprasPorCliente(a);
  for (const { cliente } of a) if (m.get(cliente) === 1) return cliente;
  return null;
}
if (require.main === module)
  for (const v of [87000, 61000, 1])
    require("node:assert/strict").deepEqual(
      comboRegalo(catalogo, v),
      comboBruto(catalogo, v),
    );
module.exports = {
  catalogo,
  comboRegalo,
  comboBruto,
  productoEstrellaPorCiudad,
  primerClienteUnico,
};
