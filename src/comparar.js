const { base, informe } = require("./informe");
for (const n of [10000, 100000]) {
  const v = require("./generador").generarVentas(n);
  for (const f of [base, informe]) {
    f(v);
    const ms = [];
    for (let i = 0; i < 5; i++) {
      const inicio = performance.now();
      f(v);
      ms.push(performance.now() - inicio);
    }
    console.log(n, f.name, ms.sort((a, b) => a - b)[2].toFixed(3), "ms");
  }
}
