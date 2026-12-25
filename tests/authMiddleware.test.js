const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = 'test-secret-key';
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

// Helper untuk membuat mock req, res, next
const createMockRes = () => {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
};

test('authenticateToken menolak request tanpa Authorization header (401)', () => {
  const req = { headers: {} };
  const res = createMockRes();
  let nextCalled = false;

  authenticateToken(req, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 401);
  assert.equal(res.body.success, false);
});

test('authenticateToken menolak token yang tidak valid (401)', () => {
  const req = { headers: { authorization: 'Bearer token-palsu-123' } };
  const res = createMockRes();
  let nextCalled = false;

  authenticateToken(req, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 401);
  assert.equal(res.body.success, false);
});

test('authenticateToken meneruskan request dengan JWT yang valid', () => {
  const token = jwt.sign(
    { user_id: 1, email: 'budi@example.com', role: 'masyarakat' },
    process.env.JWT_SECRET
  );
  const req = { headers: { authorization: `Bearer ${token}` } };
  const res = createMockRes();
  let nextCalled = false;

  authenticateToken(req, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
  assert.equal(req.user.user_id, 1);
  assert.equal(req.user.role, 'masyarakat');
});

test('authorizeRole menolak role yang tidak diizinkan (403)', () => {
  const req = { user: { user_id: 1, role: 'masyarakat' } };
  const res = createMockRes();
  let nextCalled = false;

  authorizeRole('admin')(req, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 403);
  assert.equal(res.body.success, false);
});

test('authorizeRole mengizinkan role yang sesuai', () => {
  const req = { user: { user_id: 2, role: 'admin' } };
  const res = createMockRes();
  let nextCalled = false;

  authorizeRole('admin')(req, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
});