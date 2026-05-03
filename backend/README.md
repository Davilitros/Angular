# Backend - API Favoritos de Coches

API REST en Node.js + Express + SQLite.

## Arranque rápido

```bash
npm install
npm start
```

La API queda escuchando en `http://localhost:3000`.

## Endpoints

| Método | URL                    | Descripción           |
|--------|------------------------|-----------------------|
| GET    | /api/favoritos         | Listar todos          |
| GET    | /api/favoritos/:id     | Recuperar por id      |
| POST   | /api/favoritos         | Alta                  |
| PUT    | /api/favoritos/:id     | Modificación          |
| DELETE | /api/favoritos/:id     | Eliminación           |

### Ejemplo de POST

```json
{
  "marca": "Ford",
  "modelo": "Mustang",
  "anyo": 2024,
  "notas": "Mi favorito de siempre"
}
```

## Pruebas rápidas con curl

```bash
# Listar
curl http://localhost:3000/api/favoritos

# Crear
curl -X POST http://localhost:3000/api/favoritos \
  -H "Content-Type: application/json" \
  -d '{"marca":"Ford","modelo":"Mustang","anyo":2024,"notas":"Mola"}'

# Actualizar
curl -X PUT http://localhost:3000/api/favoritos/1 \
  -H "Content-Type: application/json" \
  -d '{"notas":"Actualizado"}'

# Eliminar
curl -X DELETE http://localhost:3000/api/favoritos/1
```
