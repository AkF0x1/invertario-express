const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const products = [
  { id: 1, name: 'Arroz', stock: 25 },
  { id: 2, name: 'Aceite', stock: 10 }
];

app.get('/', (req, res) => {
  res.type('html').send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Inventario Express</title>
    </head>
    <body>
      <h1>Inventario Express</h1>
      <p>Sistema de inventario activo</p>
      <ul>
        ${products.map((p) => `<li>${p.name} (Stock: ${p.stock})</li>`).join('')}
      </ul>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Sistema de inventario activo'
  });
});

app.get('/products', (req, res) => {
  res.status(200).json(products);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Inventario Express escuchando en http://localhost:${PORT}`);
  });
}

module.exports = app;