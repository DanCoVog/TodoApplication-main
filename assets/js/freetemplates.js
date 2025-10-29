// Selección de flechas para menú desplegable
const flechas = document.querySelectorAll(".arrow");
flechas.forEach(flecha => {
  flecha.addEventListener("click", (e) => {
    // Seleccionamos el contenedor padre principal para mostrar/ocultar menú
    const contenedorPadre = e.target.parentElement.parentElement;
    contenedorPadre.classList.toggle("showMenu");
  });
});

// Botón para abrir/cerrar la barra lateral (sidebar)
const barraLateral = document.querySelector(".sidebar");
const botonMenu = document.querySelector(".bx-menu");

botonMenu?.addEventListener("click", () => {
  barraLateral.classList.toggle("close");
});

// Cargar datos de usuario (foto y nombre) desde localStorage
const usuariosRegistrados = JSON.parse(localStorage.getItem("todoRegister")) || [];
const emailUsuarioLogueado = localStorage.getItem("todoLogin") || "";

if (usuariosRegistrados.length > 0 && emailUsuarioLogueado) {
  const usuarioActual = usuariosRegistrados.find(usuario => usuario.email === emailUsuarioLogueado);
  if (usuarioActual) {
    // Si existe foto de perfil, la mostramos, si no, ponemos imagen por defecto
    const imgPerfil = document.getElementById("profile_pic");
    const nombrePerfil = document.getElementById("profile_name");

    if (imgPerfil) imgPerfil.src = usuarioActual.profile_pic || "default-pic.png";
    if (nombrePerfil) nombrePerfil.innerText = usuarioActual.name || "Usuario";
  }
}

// Mostrar ventana para añadir tarea
const botonAgregarTarea = document.getElementById("addtask");
botonAgregarTarea?.addEventListener("click", (evento) => {
  evento.preventDefault();
  const popup = document.getElementById("popupOverlay");
  if (popup) popup.style.display = "block";
});

// Cerrar ventana emergente de añadir tarea
const botonCerrarPopup = document.getElementById("closePopup");
botonCerrarPopup?.addEventListener("click", (evento) => {
  evento.preventDefault();
  const popup = document.getElementById("popupOverlay");
  if (popup) popup.style.display = "none";
});

// Función para crear objeto tarea desde formulario
function obtenerDatosFormulario() {
  return {
    taskname: document.getElementById("taskname")?.value.trim() || "",
    taskdetails: document.getElementById("taskdetails")?.value.trim() || "",
    taskcategory: document.getElementById("taskcategory")?.value.trim() || "",
    taskdue: document.getElementById("taskdue")?.value || "",
    taskassignee: document.getElementById("taskassignee")?.value.trim() || "",
    taskstatus: document.getElementById("taskstatus")?.value.trim() || "",
    projectname: document.getElementById("projectname")?.value.trim() || "",
    taskpriority: document.getElementById("taskpriority")?.value.trim() || "",
    tasktags: document.getElementById("tasktags")?.value.trim() || "",
    todoID: Date.now(),
    dateposted: moment().format('MMMM Do YYYY, h:mm:ss a'),
  };
}

// Evento para añadir una tarea nueva al formulario
const formularioTarea = document.getElementById("form");
formularioTarea?.addEventListener("submit", (evento) => {
  evento.preventDefault();

  // Leer las tareas guardadas o iniciar vacío
  let tareasGuardadas = JSON.parse(localStorage.getItem("freetemplates")) || [];

  const nuevaTarea = obtenerDatosFormulario();

  // Validar que la fecha de vencimiento no sea anterior a hoy
  const fechaVencimiento = new Date(nuevaTarea.taskdue);
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0); // Ajustar a inicio del día

  if (nuevaTarea.taskdue === "") {
    alert("Por favor, ingresa una fecha de vencimiento.");
    return;
  }

  if (fechaVencimiento >= hoy) {
    tareasGuardadas.push(nuevaTarea);

    try {
      localStorage.setItem("freetemplates", JSON.stringify(tareasGuardadas));
      alert("Tarea agregada correctamente.");

      // Cerrar popup y limpiar formulario
      const popup = document.getElementById("popupOverlay");
      if (popup) popup.style.display = "none";

      formularioTarea.reset();

      // Opcional: recargar página o actualizar lista de tareas dinámicamente
      // location.reload();

    } catch (error) {
      alert("Error al guardar la tarea. Intenta nuevamente.");
      console.error(error);
    }
  } else {
    alert("La fecha de vencimiento debe ser hoy o una fecha futura.");
  }
});

// Botón de cerrar sesión (logout)
const botonCerrarSesion = document.getElementById("logoutbtn");
botonCerrarSesion?.addEventListener("click", (evento) => {
  evento.preventDefault();

  if (confirm("¿Seguro que deseas cerrar sesión?")) {
    localStorage.removeItem("todoLogin");
    window.location.href = "../index.html";
  }
});

// Filtro de búsqueda para tareas
const barraBusqueda = document.getElementById("search");
barraBusqueda?.addEventListener("input", (evento) => {
  evento.preventDefault();
  const tareas = document.getElementsByClassName("tododiv");
  const textoBusqueda = barraBusqueda.value.toLowerCase();

  Array.from(tareas).forEach(tarea => {
    tarea.style.display = tarea.innerText.toLowerCase().includes(textoBusqueda) ? "block" : "none";
  });
});

// Función opcional para agregar colores según prioridad de tarea
function asignarColorPrioridad(indice, prioridad) {
  const circulo = document.getElementById(`bx-circle-${indice}`);
  const tareaDiv = document.getElementById(`tododiv-${indice}`);

  if (!circulo || !tareaDiv) return;

  tareaDiv.classList.remove("lightred", "lightyellow", "lightgreen");
  circulo.classList.remove("red", "yellow", "green");

  switch (prioridad.toLowerCase()) {
    case "high":
      circulo.classList.add("red");
      tareaDiv.classList.add("lightred");
      break;
    case "medium":
      circulo.classList.add("yellow");
      tareaDiv.classList.add("lightyellow");
      break;
    case "low":
      circulo.classList.add("green");
      tareaDiv.classList.add("lightgreen");
      break;
  }
}
