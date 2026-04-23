const path = require('path');
const express = require('express');

const app = express();
app.use(express.json());

const cors = require('cors');
app.use(cors());

// Servir archivos estáticos ANTES de las rutas protegidas
app.use(express.static(path.join(__dirname, 'public')));

// Luego las rutas de API
const authRoutes = require('./routes/auth.routes');
const productosRoutes = require('./routes/productos.routes');

app.use(authRoutes);
app.use(productosRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});