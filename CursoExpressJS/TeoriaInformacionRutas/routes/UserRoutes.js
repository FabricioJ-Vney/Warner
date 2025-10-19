const express = require('express');
const router = express.Router();

// Array de usuarios en memoria
let usuarios = [
    { id: 1, nombre: "Math Jhon", edad: 25 },
    { id: 2, nombre: "Jane Doe", edad: 30 },
    { id: 3, nombre: "Peter Jones", edad: 22 },
    { id: 4, nombre: "Bruce Wayne", edad: 40 },
    { id: 5, nombre: "Clark Kent", edad: 35 }
];

// Ruta para obtener todos los registros pero que permita hacer un filtrado de consulta
router.get('/usuarios', (req, res) => {
    const { nombre } = req.query;
    if (nombre) {
        const usuariosFiltrados = usuarios.filter(u => u.nombre.toLowerCase().includes(nombre.toLowerCase()));
        return res.json(usuariosFiltrados);
    }
    res.json(usuarios);
});

// Ruta para obtener un usuario del arreglo a través de su id
router.get('/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === id);
    if (!usuario) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(usuario);
});

// Ruta para agregar un nuevo usuario al arreglo
router.post('/usuarios', (req, res) => {
    const nuevoUsuario = req.body;
    if (!nuevoUsuario.nombre || !nuevoUsuario.edad) {
        return res.status(400).json({ error: 'El nombre y la edad son requeridos' });
    }
    
    const newId = usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;
    
    const usuarioConId = { 
        id: newId, 
        nombre: nuevoUsuario.nombre, 
        edad: nuevoUsuario.edad 
    };
    
    usuarios.push(usuarioConId);
    res.status(201).json(usuarioConId);
});

// Ruta para eliminar un usuario del arreglo a través de su id
router.delete('/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const usuarioIndex = usuarios.findIndex(u => u.id === id);
    
    if (usuarioIndex === -1) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    
    const usuarioEliminado = usuarios.splice(usuarioIndex, 1);
    res.json({ mensaje: 'Usuario eliminado correctamente', usuario: usuarioEliminado[0] });
});

module.exports = router;
