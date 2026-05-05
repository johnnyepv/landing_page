document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    nombre: document.getElementById("nombre").value,
    email: document.getElementById("email").value,
    mensaje: document.getElementById("mensaje").value
  };

  // Detecta si estás en localhost o en producción
  const isLocalhost = window.location.hostname === "localhost";
  const backendURL = isLocalhost
    ? "http://localhost:4000/api/contact" // desarrollo
    : "https://landing-page-dh6h.onrender.com/api/contact"; // producción en Render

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
