// inicio de sesión

const userF = "alumno";
const passF = "1234";
let attempts = 0;
const limit = 3;
let approved = false;

while (attempts < limit && !approved) {
  let userI = prompt("Ingrese su nombre de usuario: ");
  let passI = prompt("Ingrese su contraseña: ");

  attempts++;

  if (userI == userF && passI == passF) {
    approved = true;
    document.write("Benvenido a la plataforma. Acceso concedido!");
  } else {
    alert("Acceso denegado. Datos incorrectos.");
    alert("Te quedan " + (limit - attempts) + " intentos.");
  }
}

if (!approved) {
  document.write(
    "<br>Has superado el número máximo de intentos. Cuenta bloqueada.",
  );
}
