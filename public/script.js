document.getElementById("contactForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const form = e.target;

  const data = {
    nombre: form.elements["nombre"].value,
    email: form.elements["email"].value,
    mensaje: form.elements["mensaje"].value
  };

  try {
    const response = await fetch("https://landing-page-dh6h.onrender.com/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await response.json();
    alert(result.mensaje);
    form.reset();
  } catch (error) {
    alert("Error al enviar el formulario");
    console.error(error);
  }
});
