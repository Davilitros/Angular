const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ----- Middlewares -----
app.use(cors());
app.use(express.json());

// ----- Base de datos -----
const db = new sqlite3.Database(path.join(__dirname, 'favoritos.db'), (err) => {
  if (err) console.error(err.message);
  console.log('Conectado a SQLite');
});

// Crear tabla
db.run(`
  CREATE TABLE IF NOT EXISTS favoritos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    marca TEXT NOT NULL,
    modelo TEXT NOT NULL,
    anyo INTEGER,
    notas TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// ----- RUTAS -----

// GET TODOS
app.get('/api/favoritos', (req, res) => {
  db.all('SELECT * FROM favoritos ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET POR ID
app.get('/api/favoritos/:id', (req, res) => {
  db.get('SELECT * FROM favoritos WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Favorito no encontrado' });
    res.json(row);
  });
});

// POST
app.post('/api/favoritos', (req, res) => {
  const { marca, modelo, anyo, notas } = req.body;

  if (!marca || !modelo) {
    return res.status(400).json({ error: 'marca y modelo son obligatorios' });
  }

  const sql = 'INSERT INTO favoritos (marca, modelo, anyo, notas) VALUES (?, ?, ?, ?)';

  db.run(sql, [marca, modelo, anyo ?? null, notas ?? null], function (err) {
    if (err) return res.status(500).json({ error: err.message });

    db.get('SELECT * FROM favoritos WHERE id = ?', [this.lastID], (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json(row);
    });
  });
});

// PUT
app.put('/api/favoritos/:id', (req, res) => {
  const { marca, modelo, anyo, notas } = req.body;

  db.get('SELECT * FROM favoritos WHERE id = ?', [req.params.id], (err, existente) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!existente) return res.status(404).json({ error: 'Favorito no encontrado' });

    const sql = `
      UPDATE favoritos 
      SET marca = ?, modelo = ?, anyo = ?, notas = ? 
      WHERE id = ?
    `;

    db.run(
      sql,
      [
        marca ?? existente.marca,
        modelo ?? existente.modelo,
        anyo ?? existente.anyo,
        notas ?? existente.notas,
        req.params.id
      ],
      function (err) {
        if (err) return res.status(500).json({ error: err.message });

        db.get('SELECT * FROM favoritos WHERE id = ?', [req.params.id], (err, row) => {
          if (err) return res.status(500).json({ error: err.message });
          res.json(row);
        });
      }
    );
  });
});

// DELETE
app.delete('/api/favoritos/:id', (req, res) => {
  db.run('DELETE FROM favoritos WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Favorito no encontrado' });
    }
    res.status(204).send();
  });
});

// ----- START -----
app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});