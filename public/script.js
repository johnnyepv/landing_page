document.getElementById("contactForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const form = e.target;

  const data = {
    nombre: form.querySelector('[name="nombre"]').value,
    email: form.querySelector('[name="email"]').value,
    mensaje: form.querySelector('[name="mensaje"]').value
  };

  try {
    const response = await fetch("http://localhost:4000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await response.json();
    alert(result.mensaje);
    form.reset();
  } catch (error) {
    alert("Error al enviar el formulario");
  }
});

