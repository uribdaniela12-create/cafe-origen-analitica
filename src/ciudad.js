const normal = (s) => s.trim().toLowerCase();
function totalCiudadCadena(a, ciudad) {
  return a
    .map((v) => ({ ...v, ciudad: normal(v.ciudad) }))
    .filter((v) => v.ciudad === normal(ciudad))
    .map((v) => v.cantidad * v.precio)
    .reduce((x, y) => x + y, 0);
}
function totalCiudadUnaPasada(a, ciudad) {
  let t = 0;
  const k = normal(ciudad);
  for (const v of a) if (normal(v.ciudad) === k) t += v.precio * v.cantidad;
  return t;
}
if (require.main === module) {
  const a = require("./generador").generarVentas(10000);
  require("node:assert/strict").equal(
    totalCiudadCadena(a, "Cali"),
    totalCiudadUnaPasada(a, "Cali"),
  );
  console.log("OK 10000");
}
module.exports = { totalCiudadCadena, totalCiudadUnaPasada };
