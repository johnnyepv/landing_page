document.getElementById("contactForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const form = e.target;

  const data = {
    nombre: form.elements["nombre"].value,
    email: form.elements["email"].value,
    mensaje: form.elements["mensaje"].value
  };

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