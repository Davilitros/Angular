const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ----- "Base de datos" en memoria -----
let favoritos = [];
let idActual = 1;

// GET TODOS
app.get('/api/favoritos', (req, res) => {
  res.json(favoritos);
});

// GET POR ID
app.get('/api/favoritos/:id', (req, res) => {
  const item = favoritos.find(f => f.id == req.params.id);
  if (!item) return res.status(404).json({ error: 'No encontrado' });
  res.json(item);
});

// POST
app.post('/api/favoritos', (req, res) => {
  const { marca, modelo, anyo, notas } = req.body;

  if (!marca || !modelo) {
    return res.status(400).json({ error: 'marca y modelo obligatorios' });
  }

  const nuevo = {
    id: idActual++,
    marca,
    modelo,
    anyo: anyo || null,
    notas: notas || null
  };

  favoritos.push(nuevo);
  res.status(201).json(nuevo);
});

// PUT
app.put('/api/favoritos/:id', (req, res) => {
  const index = favoritos.findIndex(f => f.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'No encontrado' });

  favoritos[index] = {
    ...favoritos[index],
    ...req.body
  };

  res.json(favoritos[index]);
});

// DELETE
app.delete('/api/favoritos/:id', (req, res) => {
  const index = favoritos.findIndex(f => f.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'No encontrado' });

  favoritos.splice(index, 1);
  res.status(204).send();
});

// START
app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});