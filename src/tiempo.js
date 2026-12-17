const septiembre = [
  320, 410, 280, 390, 510, 620, 700, 300, 290, 450, 480, 530, 610, 680, 350,
  330, 420, 470, 560, 640, 710, 380, 360, 440, 500, 590, 650, 720, 400, 370,
];
function mejorSemanaBruta(a, k) {
  if (!Number.isInteger(k) || k < 1) return null;
  let mejor = null;
  for (let i = 0; i <= a.length - k; i++) {
    let total = 0;
    for (let j = i; j < i + k; j++) total += a[j];
    if (!mejor || total > mejor.total) mejor = { inicio: i + 1, total };
  }
  return mejor;
}
function mejorSemana(a, k) {
  if (!Number.isInteger(k) || k < 1 || k > a.length) return null;
  let total = 0,
    mejor = null;
  for (let i = 0; i < a.length; i++) {
    total += a[i];
    if (i >= k) total -= a[i - k];
    if (i >= k - 1 && (!mejor || total > mejor.total))
      mejor = { inicio: i - k + 2, total };
  }
  return mejor;
}
function parMasCercano(precios, presupuesto) {
  const a = [...precios].sort((x, y) => x.precio - y.precio);
  let i = 0,
    j = a.length - 1,
    par = null,
    max = -1;
  while (i < j) {
    const suma = a[i].precio + a[j].precio;
    if (suma > presupuesto) j--;
    else {
      if (suma > max) {
        max = suma;
        par = [a[i], a[j]];
      }
      i++;
    }
  }
  return par;
}
if (require.main === module) {
  const assert = require("node:assert/strict");
  for (const a of [
    septiembre,
    Array.from({ length: 100000 }, () => Math.floor(Math.random() * 900)),
  ]) {
    const resultados = [mejorSemanaBruta, mejorSemana].map((f) => {
      console.time(f.name);
      const r = f(a, 7);
      console.timeEnd(f.name);
      return r;
    });
    assert.deepEqual(...resultados);
  }
  for (const [v, t] of [
    [100, 97],
    [140, 140],
    [40, 0],
  ])
    assert.equal(
      parMasCercano(require("./catalogo").catalogo, v * 1000)?.reduce(
        (s, p) => s + p.precio,
        0,
      ) || 0,
      t * 1000,
    );
}
module.exports = { septiembre, mejorSemana, mejorSemanaBruta, parMasCercano };
