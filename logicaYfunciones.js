// PARTE 2 — Ejercicios de Lógica y Funciones (35 minutos)
// 2.1 – Funciones y condicionales

// Escribe una función esMayorDeEdad(edad) que:

// Reciba un número

// Devuelva "Mayor de edad" si es ≥ 18

// Sino devuelva "Menor de edad"

function EntradasBar(num) {
  if (num >= 18 && num <= 40) {
    console.log(
      "eres bienvenido en nuestras instalaciones\nestas en el rango de edad(18-40)"
    );
  } else {
    console.log("Lo sentimos\nNo estas en el rango de edad(18-40)");
  }
}
EntradasBar(43);
