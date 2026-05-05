// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public'))); // sirve index.html y demás

// Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB conectado'))
.catch(err => console.error('❌ Error de conexión:', err));

// Modelo de Contacto
const ContactSchema = new mongoose.Schema({
  nombre: String,
  email: String,
  mensaje: String,
  fecha: { type: Date, default: Date.now }
});
const Contact = mongoose.model('Contact', ContactSchema);

// Ruta para guardar formulario
app.post('/api/contact', async (req, res) => {
  console.log("📩 Datos recibidos:", req.body); // depuración
  try {
    const nuevoContacto = new Contact(req.body);
    await nuevoContacto.save();
    res.status(201).json({ mensaje: 'Contacto guardado con éxito' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar contacto' });
  }
});

// Servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));
