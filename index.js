// Importar Express - framework para crear servidores web en Node.js
const express = require('express');

// Crear una instancia de la aplicación Express
const app = express();

// Definir el puerto donde el servidor escuchará las peticiones
const port = 3127;

// Middleware: permite que Express pueda leer datos en formato JSON del cuerpo de las peticiones
// Esto es necesario para recibir datos cuando haces POST o PUT
app.use(express.json());

// Base de datos temporal en memoria (se pierde al reiniciar el servidor)
// Array que almacena los videojuegos con sus propiedades: id, titulo y precio
let videojuegos = [
    { id: 1, titulo: 'The Legend of Zelda: Breath of the Wild', precio : 59 },
    { id: 2, titulo: 'Super Mario Odyssey', precio : 49 },
    { id: 3, titulo: 'Minecraft', precio : 26 },
    { id: 4, titulo: 'God of War', precio : 39 },
    { id: 5, titulo: 'Red Dead Redemption 2', precio : 69 }
];

// ============================================
// ENDPOINTS (Rutas de la API)
// ============================================

// GET / - Obtener todos los videojuegos
// req = request (petición del cliente)
// res = response (respuesta que enviamos)
app.get("/", (req, res) => {
    // Devolver todos los videojuegos en formato JSON
    return res.json(videojuegos);
})

// GET /mis-videojuegos - Obtener algunos videojuegos específicos
app.get("/mis-videojuegos", (req, res) => {
    // Devolver solo los videojuegos en las posiciones 1 y 2 del array
    // (índices 1 y 2, que son el segundo y tercer elemento)
    return res.json([
        videojuegos[1],
        videojuegos[2]
    ]);
});

// GET /videojuego/:id - Obtener un videojuego específico por su ID
// :id es un parámetro dinámico que viene en la URL
app.get("/videojuego/:id", (req, res) => {
    // Obtener el ID de los parámetros de la URL y convertirlo a número
    const id = parseInt(req.params.id);
    
    // Buscar el juego en el array usando find
    // find() devuelve el objeto si lo encuentra, o undefined si no existe
    const juego = videojuegos.find(juego => juego.id === id);
    
    // Si no se encuentra el juego, devolver error 404
    if (!juego) {
        return res.status(404).json({
            mensaje: "Juego no encontrado"
        });
    }
    
    // Responder con el juego encontrado
    return res.status(200).json(juego);
});

// POST /guardar-juego - Crear un nuevo videojuego
// Los datos vienen en el cuerpo (body) de la petición
app.post("/guardar-juego", (req, res) => {
    // Crear un nuevo objeto juego con los datos recibidos
    let nuevoJuego = {
        id: videojuegos.length + 1,  // Generar un ID automático (cantidad actual + 1)
        titulo: req.body.titulo,      // Obtener el título del body de la petición
        precio: req.body.precio       // Obtener el precio del body de la petición
    }

    // Agregar el nuevo juego al final del array
    videojuegos.push(nuevoJuego);

    // Responder con el juego creado y código de estado 200 (éxito)
    return res.status(200).json(nuevoJuego);
});

// PUT /actualizar-juego/:id - Actualizar un videojuego existente por su ID
// :id es un parámetro dinámico que viene en la URL
// Los datos actualizados vienen en el cuerpo (body) de la petición
app.put("/actualizar-juego/:id", (req, res) => {
    // Obtener el ID de los parámetros de la URL y convertirlo a número
    const id = parseInt(req.params.id);
    
    // Buscar el índice del juego en el array usando findIndex
    const indice = videojuegos.findIndex(juego => juego.id === id);
    
    // Si no se encuentra el juego, devolver error 404
    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Juego no encontrado"
        });
    }
    
    // Actualizar el juego con los nuevos datos del body
    // Si no se envía un campo, mantener el valor anterior
    if (req.body.titulo) {
        videojuegos[indice].titulo = req.body.titulo;
    }
    if (req.body.precio !== undefined) {
        videojuegos[indice].precio = req.body.precio;
    }
    
    // Responder con el juego actualizado
    return res.status(200).json(videojuegos[indice]);
});

// DELETE /eliminar-juego/:id - Eliminar un videojuego por su ID
// :id es un parámetro dinámico que viene en la URL
app.delete("/eliminar-juego/:id", (req, res) => {
    // Obtener el ID de los parámetros de la URL y convertirlo a número
    // Ejemplo: /eliminar-juego/3 -> req.params.id = "3" -> parseInt = 3
    const id = parseInt(req.params.id);

    // Buscar el índice del juego en el array usando findIndex
    // findIndex devuelve -1 si no encuentra el elemento
    const indice = videojuegos.findIndex(juego => juego.id === id);

    // Si no se encuentra el juego (indice === -1), devolver error 404
    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Juego no encontrado"
        });
    }

    // Eliminar el juego del array usando splice
    // splice(indice, 1) elimina 1 elemento empezando desde el índice encontrado
    videojuegos.splice(indice, 1);

    // Responder con éxito y código de estado 200
    return res.status(200).json({
        mensaje: "Juego eliminado correctamente"
    });
});

// Iniciar el servidor y hacer que escuche en el puerto definido
app.listen(port, () => {
    console.log("Servidor de node escuchando en http://localhost:"+ port);
});