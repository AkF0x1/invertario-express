const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../src/app');

function request(port, path) {
  return new Promise((resolve, reject) => {
    http.get({ hostname: '127.0.0.1', port, path }, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, body: JSON.parse(data) });
      });
    }).on('error', reject);
  });
}

test('GET /health responde con Sistema de inventario activo', async (t) => {
  const server = app.listen(0);
  const { port } = server.address();
  t.after(() => server.close());

  const res = await request(port, '/health');
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, {
    status: 'ok',
    message: 'Sistema de inventario activo'
  });
});

test('GET /products retorna los productos iniciales', async (t) => {
  const server = app.listen(0);
  const { port } = server.address();
  t.after(() => server.close());

  const res = await request(port, '/products');
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.length, 2);
  assert.equal(res.body[0].name, 'Arroz');
});