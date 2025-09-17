function formatearPrecio(numero, moneda) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: moneda,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(numero);
}

// Ejemplo:
console.log(formatearPrecio(1234567.89, "USD")); // 1.234.567,89 US$
console.log(formatearPrecio(1234567.89, "EUR")); // 1.234.567,89 €


function analizarNumeros(parrafo) {
  // Extraer todos los números (enteros y decimales)
  let numeros = parrafo.match(/\d+(\.\d+)?/g);

  if (!numeros) {
    console.log("No se encontraron números.");
    return;
  }

  // Convertir a números reales
  numeros = numeros.map(Number);

  // Calcular promedio
  let suma = numeros.reduce((acc, n) => acc + n, 0);
  let promedio = suma / numeros.length;

  // Contar cuántos son mayores que el promedio
  let mayores = numeros.filter(n => n > promedio).length;

  console.log("Números encontrados:", numeros);
  console.log("Promedio:", promedio);
  console.log("Mayores al promedio:", mayores);
}

// Ejemplo:
let texto = "En la clase hay 10 estudiantes, 3 aprobaron con 9, 2 sacaron 7.5 y 5 obtuvieron 8.";
analizarNumeros(texto);



function validarYConvertirFecha(fechaStr) {
  // Verificar formato con regex
  let regex = /^(\d{4})-(\d{2})-(\d{2})$/;
  let match = fechaStr.match(regex);

  if (!match) {
    console.log("Formato inválido. Use YYYY-MM-DD.");
    return;
  }

  let anio = parseInt(match[1], 10);
  let mes = parseInt(match[2], 10);
  let dia = parseInt(match[3], 10);

  // Validar mes y día
  if (mes < 1 || mes > 12) {
    console.log("Mes inválido.");
    return;
  }

  let diasEnMes = new Date(anio, mes, 0).getDate(); // último día del mes
  if (dia < 1 || dia > diasEnMes) {
    console.log("Día inválido para el mes indicado.");
    return;
  }

  // Convertir a timestamp
  let timestamp = Date.parse(fechaStr);
  console.log("Fecha válida. Timestamp:", timestamp);
}

// Ejemplo:
validarYConvertirFecha("2025-02-28"); // ✅
validarYConvertirFecha("2025-02-30"); // ❌


