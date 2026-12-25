const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { connectDB } = require('./config/db');
const { sequelize } = require('./models');
const swaggerSpec = require('./config/swagger');
const apiRoutes = require('./routes/api');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware dasar
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder untuk tampilan frontend (public)
app.use(express.static(path.join(__dirname, 'public')));

// Static folder untuk akses foto bukti laporan
const uploadDir = process.env.VERCEL
  ? path.join('/tmp', 'uploads')
  : path.join(__dirname, 'uploads');
app.use('/uploads', express.static(uploadDir));

// Root endpoint -> tampilkan halaman web frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Endpoint cek status server (JSON)
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Smart Lapor REST API is running.',
    docs: '/api-docs',
    openapi: '/openapi.json',
  });
});

// Endpoint spesifikasi OpenAPI JSON (tidak memicu koneksi DB)
app.get('/openapi.json', (req, res) => {
  res.status(200).json(swaggerSpec);
});

// Endpoint Swagger UI (CDN agar stabil di Vercel & lokal)
app.get('/api-docs', (req, res) => {
  res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Smart Lapor API Docs</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
  <script>
    window.onload = () => {
      SwaggerUIBundle({
        url: '/openapi.json',
        dom_id: '#swagger-ui',
      });
    };
  </script>
</body>
</html>`);
});

// Pastikan koneksi DB siap sebelum masuk ke route /api
let isDbInitialized = false;
app.use('/api', async (req, res, next) => {
  try {
    if (!isDbInitialized) {
      await connectDB();
      if (process.env.NODE_ENV !== 'test') {
        await sequelize.sync();
      }
      isDbInitialized = true;
    }
    next();
  } catch (error) {
    next(error);
  }
});

// Register seluruh API routes
app.use('/api', apiRoutes);

// Handler 404 untuk endpoint yang tidak terdaftar
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`,
  });
});

// Global error handler
app.use(errorHandler);

// Jalankan server hanya jika dijalankan langsung (bukan saat di-import test/Vercel)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
    console.log(`Swagger UI tersedia di http://localhost:${PORT}/api-docs`);
  });
}

module.exports = app;