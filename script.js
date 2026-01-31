function mostrarAlerta() {
  alert("¡Hola! Esta es una alerta unica 😄");
}

document.getElementById("formulario").addEventListener("submit", function (e) {
  e.preventDefault();

  let valido = true;

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  document.getElementById("errorNombre").textContent = "";
  document.getElementById("errorCorreo").textContent = "";
  document.getElementById("errorMensaje").textContent = "";

  if (nombre === "") {
    document.getElementById("errorNombre").textContent = "El nombre es obligatorio";
    valido = false;
  }

  if (correo === "") {
    document.getElementById("errorCorreo").textContent = "El correo es obligatorio";
    valido = false;
  }

  if (mensaje === "") {
    document.getElementById("errorMensaje").textContent = "El mensaje es obligatorio";
    valido = false;
  }

  if (valido) {
    alert("Formulario enviado correctamente ✅");
    this.reset();
  }
});
