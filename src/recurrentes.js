const { generarVentas } = require("./generador");
function clientesRecurrentes(a) {
  const r = [];
  for (let i = 0; i < a.length; i++)
    for (let j = i + 1; j < a.length; j++)
      if (a[i].cliente === a[j].cliente && !r.includes(a[i].cliente))
        r.push(a[i].cliente);
  return r;
}
if (require.main === module) {
  require("node:assert/strict").deepEqual(
    clientesRecurrentes(require("./datos")).sort(),
    ["C01", "C02", "C03"],
  );
  for (const n of [1000, 2000, 4000, 8000, 16000]) {
    const a = generarVentas(n);
    console.time(String(n));
    clientesRecurrentes(a);
    console.timeEnd(String(n));
  }
}
module.exports = { clientesRecurrentes };
