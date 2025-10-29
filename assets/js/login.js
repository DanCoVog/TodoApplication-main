// Simulación de base de datos local de usuarios
const usuarios = [
  {
    correo: "usuario@focusu.local",
    contrasena: "123456",
    nombre: "Usuario de Prueba"
  }
];

// Simular inicio de sesión
function login(correo, contrasena) {
  const user = usuarios.find(u => u.correo === correo && u.contrasena === contrasena);
  if (user) {
    alert(`Bienvenido, ${user.nombre}`);
    localStorage.setItem("usuarioActivo", JSON.stringify(user));
  } else {
    alert("Correo o contraseña incorrectos");
  }
}

// Ejemplo de uso:
login("usuario@focusu.local", "123456");
