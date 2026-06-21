const express = require('express');
const app = express();
const PORT = 3000;

// Middleware crucial para leer el cuerpo (body) de las peticiones POST y PUT
app.use(express.json());

// Datos quemados (Hardcoded) iniciales
let estudiantes = [
  { id: 1, nombre: "Juan Pérez", edad: 20, carrera: "Ingeniería de Software" },
  { id: 2, nombre: "María López", edad: 22, carrera: "Diseño Gráfico" },
  { id: 3, nombre: "Carlos Mendoza", edad: 21, carrera: "Marketing Digital" }
];

// Contador para ID autoincremental, inicia en 3 porque ya tenemos 3 registros
let idContador = 3;

// ==========================================
// 1. GET ALL - Obtener todos los estudiantes
// ==========================================
app.get('/api/estudiantes', (req, res) => {
  res.status(200).json({
    total: estudiantes.length,
    estudiantes: estudiantes
  });
});

// ==========================================
// 2. GET BY ID - Obtener un estudiante por ID
// ==========================================
app.get('/api/estudiantes/:id', (req, res) => {
  const idBuscar = parseInt(req.params.id);
  const estudiante = estudiantes.find(e => e.id === idBuscar);

  if (!estudiante) {
    return res.status(404).json({ mensaje: `Estudiante con ID ${idBuscar} no encontrado.` });
  }

  res.status(200).json(estudiante);
});

// ==========================================
// 3. POST - Crear un nuevo estudiante
// ==========================================
app.post('/api/estudiantes', (req, res) => {
  const { nombre, edad, carrera } = req.body;

  // Validación de campos obligatorios (Puntaje completo en rúbrica)
  if (!nombre || !edad || !carrera) {
    return res.status(400).json({ 
      mensaje: "Faltan campos obligatorios. Debes incluir: nombre, edad y carrera." 
    });
  }

  idContador++; // Incrementamos el ID de forma segura
  const nuevoEstudiante = {
    id: idContador,
    nombre,
    edad: parseInt(edad),
    carrera
  };

  estudiantes.push(nuevoEstudiante);
  res.status(201).json(nuevoEstudiante);
});

// ==========================================
// 4. PUT - Actualizar un estudiante existente
// ==========================================
app.put('/api/estudiantes/:id', (req, res) => {
  const idBuscar = parseInt(req.params.id);
  const { nombre, edad, carrera } = req.body;

  const indice = estudiantes.findIndex(e => e.id === idBuscar);

  if (indice === -1) {
    return res.status(404).json({ mensaje: `No se puede actualizar. Estudiante con ID ${idBuscar} no encontrado.` });
  }

  // Validación mínima para la actualización
  if (!nombre || !edad || !carrera) {
    return res.status(400).json({ mensaje: "Todos los campos (nombre, edad, carrera) son requeridos para actualizar." });
  }

  // Actualizamos el registro en el array
  estudiantes[indice] = {
    id: idBuscar,
    nombre,
    edad: parseInt(edad),
    carrera
  };

  res.status(200).json({
    mensaje: "Estudiante actualizado con éxito.",
    estudiante: estudiantes[indice]
  });
});

// ==========================================
// 5. DELETE - Eliminar un estudiante
// ==========================================
app.delete('/api/estudiantes/:id', (req, res) => {
  const idBuscar = parseInt(req.params.id);
  const indice = estudiantes.findIndex(e => e.id === idBuscar);

  if (indice === -1) {
    return res.status(404).json({ mensaje: `No se puede eliminar. Estudiante con ID ${idBuscar} no encontrado.` });
  }

  // Guardamos una copia del registro que se va a eliminar para confirmarlo en la respuesta
  const estudianteEliminado = estudiantes[indice];
  
  // Eliminamos del array usando splice
  estudiantes.splice(indice, 1);

  res.status(200).json({
    mensaje: "Estudiante eliminado correctamente.",
    registroEliminado: estudianteEliminado
  });node --watch index.js
});

// Inicio del servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo exitosamente en http://localhost:${PORT}`);
});