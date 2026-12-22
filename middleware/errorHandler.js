const multer = require('multer');

const errorHandler = (err, req, res, next) => {
  console.error('[ERROR]:', err.message);

  // Error dari Multer (misal ukuran file > 5 MB)
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'Ukuran file terlalu besar. Maksimal 5 MB.',
      });
    }
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // Error validasi Sequelize
  if (err.name === 'SequelizeValidationError') {
    const messages = err.errors.map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: 'Validasi data gagal.',
      errors: messages,
    });
  }

  // Error data duplikat (UNIQUE constraint)
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({
      success: false,
      message: 'Data sudah terdaftar (duplikat).',
    });
  }

  // Error relasi Foreign Key (misal menghapus data yang masih dipakai tabel lain)
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({
      success: false,
      message: 'Data tidak dapat diproses karena masih terhubung dengan data lain.',
    });
  }

  // Custom error atau fallback 500
  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    success: false,
    message: err.message || 'Terjadi kesalahan pada server.',
  });
};

module.exports = errorHandler;