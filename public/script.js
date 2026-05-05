document.getElementById("contactForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const form = e.target;

  const nombre = form.elements["nombre"].value.trim();
  const email = form.elements["email"].value.trim();
  const mensaje = form.elements["mensaje"].value.trim();

  // Validaciones
  if (nombre.length < 3) {
    alert("El nombre debe tener al menos 3 caracteres.");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Por favor ingresa un correo válido.");
    return;
  }

  if (mensaje.length < 10) {
    alert("El mensaje debe tener al menos 10 caracteres.");
    return;
  }

  const data = { nombre, email, mensaje };

  const isLocalhost = window.location.hostname === "localhost";
  const backendURL = isLocalhost
    ? "http://localhost:4000/api/contact"
    : "https://landing-page-dh6h.onrender.com/api/contact";

  try {
    const response = await fetch(backendURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await response.json();
    alert(result.mensaje || "Error al enviar el contacto");
  } catch (error) {
    console.error("❌ Error:", error);
    alert("No se pudo enviar el formulario");
  }
});
