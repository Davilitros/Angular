/**
 * API REST - Gestión de coches favoritos
 * CRUD completo sobre tabla `favoritos`
 *
 * Endpoints:
 *   GET    /api/favoritos       -> Listar todos
 *   GET    /api/favoritos/:id   -> Recuperar uno
 *   POST   /api/favoritos       -> Crear
 *   PUT    /api/favoritos/:id   -> Actualizar
 *   DELETE /api/favoritos/:id   -> Eliminar
 */

const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ----- Middlewares -----
app.use(cors()); // Permite peticiones desde Angular (puerto 4200)
app.use(express.json()); // Parsea body JSON

// ----- Base de datos SQLite -----
const db = new Database(path.join(__dirname, 'favoritos.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS favoritos (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    marca       TEXT    NOT NULL,
    modelo      TEXT    NOT NULL,
    anyo        INTEGER,
    notas       TEXT,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// ----- Rutas CRUD -----

// LISTAR TODOS
app.get('/api/favoritos', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM favoritos ORDER BY id DESC').all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// RECUPERAR POR ID
app.get('/api/favoritos/:id', (req, res) => {
  try {
    const row = db.prepare('SELECT * FROM favoritos WHERE id = ?').get(req.params.id);
    if (!row) return res.status(404).json({ error: 'Favorito no encontrado' });
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ALTA
app.post('/api/favoritos', (req, res) => {
  try {
    const { marca, modelo, anyo, notas } = req.body;
    if (!marca || !modelo) {
      return res.status(400).json({ error: 'Los campos "marca" y "modelo" son obligatorios' });
    }
    const result = db
      .prepare('INSERT INTO favoritos (marca, modelo, anyo, notas) VALUES (?, ?, ?, ?)')
      .run(marca, modelo, anyo ?? null, notas ?? null);

    const nuevo = db.prepare('SELECT * FROM favoritos WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// MODIFICACIÓN
app.put('/api/favoritos/:id', (req, res) => {
  try {
    const existente = db.prepare('SELECT * FROM favoritos WHERE id = ?').get(req.params.id);
    if (!existente) return res.status(404).json({ error: 'Favorito no encontrado' });

    const { marca, modelo, anyo, notas } = req.body;
    db.prepare(
      'UPDATE favoritos SET marca = ?, modelo = ?, anyo = ?, notas = ? WHERE id = ?'
    ).run(
      marca   ?? existente.marca,
      modelo  ?? existente.modelo,
      anyo    ?? existente.anyo,
      notas   ?? existente.notas,
      req.params.id
    );

    const actualizado = db.prepare('SELECT * FROM favoritos WHERE id = ?').get(req.params.id);
    res.json(actualizado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ELIMINACIÓN
app.delete('/api/favoritos/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM favoritos WHERE id = ?').run(req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Favorito no encontrado' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ----- Arranque -----
app.listen(PORT, () => {
  console.log(`✅ API escuchando en http://localhost:${PORT}`);
  console.log(`   GET    /api/favoritos`);
  console.log(`   GET    /api/favoritos/:id`);
  console.log(`   POST   /api/favoritos`);
  console.log(`   PUT    /api/favoritos/:id`);
  console.log(`   DELETE /api/favoritos/:id`);
});
