const express = require('express');
const app = express();
const PORT = 3000;

// GENERAR UN MIDDLEWARE PARA TODAS LAS RUTAS QUE IMPRIMA EN CONSOLA “SE HA REALIZADO UNA SOLICITUD”
app.use((req, res, next) => {
    console.log('SE HA REALIZADO UNA SOLICITUD');
    next();
});

// PRIMERA FUNCION: Devuelva un arreglo de 5 estados de la republica
app.get('/estados', (req, res) => {
    const estados = [
        "Jalisco",
        "Nuevo León",
        "Yucatán",
        "Veracruz",
        "Chiapas"
    ];
    res.json(estados);
});

// SEGUNDA FUNCION: Devuelva un arreglo de los primeros 10 números pares (for)
app.get('/numeros-pares', (req, res) => {
    const numerosPares = [];
    for (let i = 1; i <= 20; i++) {
        if (i % 2 === 0) {
            numerosPares.push(i);
        }
    }
    res.json(numerosPares);
});

// TERCERA FUNCION: Que devuelva un booleano de si dos números son iguales (pasarlos por parametro)
app.get('/comparar/:num1/:num2', (req, res) => {
    const num1 = req.params.num1;
    const num2 = req.params.num2;
    const sonIguales = num1 === num2;
    res.json({ sonIguales: sonIguales });
});

// GENERAR EN UNA RUTA UN ERROR Y QUE LA RESPUESTA ME MANDE UN CODIGO DE ESTADO 503 Y EL MENSAJE “SERVIDOR EN MANTENIMIENTO”
app.get('/error', (req, res) => {
    res.status(503).json({ mensaje: 'SERVIDOR EN MANTENIMIENTO' });
});

app.listen(PORT, () => {
    console.log('Servidor escuchando en el puerto ' + PORT);
});