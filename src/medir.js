const { generarVentas } = require("./generador");
const valor = (v) => v.precio * v.cantidad;
function primeraVenta(a, c) {
  c.ops++;
  return a[0] ?? null;
}
function totalVendido(a, c) {
  let suma = 0;
  for (const v of a) {
    c.ops++;
    suma += valor(v);
  }
  return suma;
}
function ventaMayor(a, c) {
  let mayor = null;
  for (const v of a) {
    c.ops++;
    if (mayor) c.ops++;
    if (!mayor || valor(v) > valor(mayor)) mayor = v;
  }
  return mayor;
}
function totalPorCiudad(a, c) {
  const t = {};
  for (const v of a) {
    c.ops++;
    const k = v.ciudad.trim().toLowerCase();
    t[k] = (t[k] || 0) + valor(v);
  }
  return t;
}
const funciones = { primeraVenta, totalVendido, ventaMayor, totalPorCiudad };
if (require.main === module)
  console.table(
    [100, 1000, 10000, 100000].map((n) => {
      const a = generarVentas(n),
        fila = { n };
      for (const f of Object.values(funciones)) {
        const c = { ops: 0 };
        f(a, c);
        fila[f.name] = c.ops;
      }
      return fila;
    }),
  );
module.exports = funciones;
