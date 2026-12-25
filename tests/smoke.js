const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

process.env.NODE_ENV = 'test';
const app = require('../index');

let server;
let baseUrl;

test.before(async () => {
  await new Promise((resolve) => {
    server = http.createServer(app).listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

test('GET / returns API running status', async () => {
  const res = await fetch(`${baseUrl}/`);
  assert.equal(res.status, 200);

  const body = await res.json();
  assert.equal(body.success, true);
  assert.equal(body.docs, '/api-docs');
  assert.equal(body.openapi, '/openapi.json');
});

test('GET /openapi.json returns valid OpenAPI 3.0 spec with all main paths', async () => {
  const res = await fetch(`${baseUrl}/openapi.json`);
  assert.equal(res.status, 200);

  const spec = await res.json();
  assert.equal(spec.openapi, '3.0.3');
  assert.equal(spec.info.title, 'Smart Lapor REST API');
  assert.ok(spec.paths['/auth/login']);
  assert.ok(spec.paths['/categories']);
  assert.ok(spec.paths['/reports']);
  assert.ok(spec.paths['/responses']);
  assert.ok(spec.paths['/users/profile']);
  assert.ok(spec.paths['/announcements']);
});

test('GET /api-docs returns Swagger UI HTML', async () => {
  const res = await fetch(`${baseUrl}/api-docs`);
  assert.equal(res.status, 200);

  const html = await res.text();
  assert.match(html, /SwaggerUIBundle/);
  assert.match(html, /\/openapi\.json/);
});

test('GET /unknown-route returns 404 JSON', async () => {
  const res = await fetch(`${baseUrl}/unknown-route`);
  assert.equal(res.status, 404);

  const body = await res.json();
  assert.equal(body.success, false);
});