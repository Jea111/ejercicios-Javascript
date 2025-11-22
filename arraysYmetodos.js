// 2.2 – Arrays y métodos

// Dado el array:

// const numeros = [1, 5, 12, 8, 130, 44];

// Crea una función filtrarMayoresA10(arr) que devuelva un NUEVO array solo con los números mayores a 10.
// (No modificar el array original).

function filtrarMayoresA10() {
  const numbers = [12, 5, 45, 89, 10, 4, 6, 8, 3, 2];

  const numbersMayoresA10 = numbers.filter((n) => n >= 10);
  console.log(numbersMayoresA10);
}

filtrarMayoresA10();

// Objetos

// Dado este objeto:

// const usuario = {
//   nombre: "Ana",
//   edad: 20,
//   carrera: "Ingeniería"
// };

// Crea una función infoUsuario(obj) que devuelva un string así:
// "Ana tiene 20 años y estudia Ingeniería"

function infoUsuario() {
  const datosUsuario = {
    nombre: "anita lorena",
    edad: 25,
    carrera: "Ingeniería de software",
  };

  const mensaje =
    "Soy " +
    datosUsuario.nombre +
    ` tengo ${datosUsuario.edad} años ` +
    "y estudio " +
    datosUsuario.carrera;

  console.log(mensaje);
}
infoUsuario();
