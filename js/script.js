const input = document.getElementById("ingresarTarea");
const boton = document.querySelector("button");
const listaDeTareas = document.getElementById("listaDeTareas");

function agregarTarea() {
  if (input.value) {
    let tareaNueva = document.createElement("div");
    tareaNueva.classList.add("tarea");

    //Texto ingresado por el usuario
    let texto = document.createElement("p");
    texto.innerText = input.value;
    tareaNueva.appendChild(texto);

    //  Crear y agregar contenedor de iconos
    let iconos = document.createElement("div");
    iconos.classList.add("iconos");
    tareaNueva.appendChild(iconos);

    //Iconos
    let completar = document.createElement("i");
    completar.classList.add("bi", "bi-check-circle-fill", "icono-completar");
    completar.addEventListener("click", completarTarea);

    let eliminar = document.createElement("i");
    eliminar.classList.add("bi", "bi-trash3-fill", "icono-eliminar");
    eliminar.addEventListener("click", eliminarTarea);

    let editar = document.createElement("i");
    editar.classList.add("bi", "bi-pen-fill", "icono-editar");
    editar.addEventListener("click", editarTarea);

    iconos.append(completar, eliminar, editar);

    // Agregar tarea a la lista
    listaDeTareas.appendChild(tareaNueva);

    // Limpiar el input después de agregar la tarea
    input.value = "";
  } else {
    alert("Por favor ingresa una tarea");
  }
}

function completarTarea(e) {
  let tarea = e.target.parentNode.parentNode;
  tarea.classList.toggle("completada");
}

function eliminarTarea(e) {
  let tarea = e.target.parentNode.parentNode;
  tarea.remove();
}

function editarTarea(e) {
  let tarea = e.target.parentNode.parentNode;
  let texto = tarea.querySelector("p");
  let iconoEditar = e.target;

  if (
    texto.contentEditable === "false" ||
    texto.contentEditable === "inherit"
  ) {
    // Activar modo edición
    texto.contentEditable = "true";
    texto.focus();
    iconoEditar.classList.remove("bi-pen-fill");
    iconoEditar.classList.add("bi-check2");

    // Seleccionar todo el texto para facilitar la edición
    let range = document.createRange();
    range.selectNodeContents(texto);
    let selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  } else {
    // Guardar cambios y salir del modo edición
    texto.contentEditable = "false";
    iconoEditar.classList.remove("bi-check2");
    iconoEditar.classList.add("bi-pen-fill");

    // Verificar que no esté vacío
    if (texto.innerText.trim() === "") {
      alert("La tarea no puede estar vacía");
      texto.innerText = "Tarea sin título";
    }
  }

  // También permitir guardar con Enter
  texto.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      texto.contentEditable = "false";
      iconoEditar.classList.remove("bi-check2");
      iconoEditar.classList.add("bi-pen-fill");

      if (texto.innerText.trim() === "") {
        alert("La tarea no puede estar vacía");
        texto.innerText = "Tarea sin título";
      }
    }
  });
}

boton.addEventListener("click", agregarTarea);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    agregarTarea();
  }
});
