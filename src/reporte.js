const { informe } = require("./informe");
const n = Number(process.argv[2]);
if (process.argv.length > 2 && (!Number.isSafeInteger(n) || n < 0))
  throw Error("Usa un entero no negativo");
console.log(
  "Café Origen v1.0",
  informe(
    process.argv.length > 2
      ? require("./generador").generarVentas(n)
      : require("./datos"),
  ),
);
