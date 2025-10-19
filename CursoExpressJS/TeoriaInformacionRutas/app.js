const express = require('express');
const userRoutes = require('./routes/UserRoutes');

const app = express();
const PORT = 3000;

// Middleware para poder recibir y procesar información en formato JSON
app.use(express.json());

// Se define que las rutas de usuario se van a manejar bajo el prefijo /api
app.use('/api', userRoutes);

app.listen(PORT, () => {
  console.log(`Servidor iniciado en el puerto ${PORT}`);
  console.log(`API de usuarios disponible en http://localhost:${PORT}/api/usuarios`);
});
