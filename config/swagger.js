const swaggerSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Smart Lapor REST API',
    version: '1.0.0',
    description:
      'Dokumentasi REST API Backend untuk Aplikasi Pelaporan Masalah Lingkungan & Ekosistem Lokal (Smart Lapor).',
  },
  servers: [
    {
      url: 'https://0235-smart-lapor-pws.vercel.app/api',
      description: 'Production Server (Vercel)',
    },
    {
      url: 'http://localhost:3000/api',
      description: 'Local Development Server',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      ApiResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          message: { type: 'string', example: 'Berhasil.' },
          data: { type: 'object', nullable: true },
        },
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string', example: 'Terjadi kesalahan.' },
        },
      },
      RegisterRequest: {
        type: 'object',
        required: ['name', 'email', 'password'],
        properties: {
          name: { type: 'string', example: 'Budi Santoso' },
          email: { type: 'string', format: 'email', example: 'budi@example.com' },
          password: { type: 'string', example: 'Password123' },
          phone: { type: 'string', example: '081234567890' },
        },
      },
      LoginRequest: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email', example: 'budi@example.com' },
          password: { type: 'string', example: 'Password123' },
        },
      },
      RefreshTokenRequest: {
        type: 'object',
        required: ['refreshToken'],
        properties: {
          refreshToken: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIs...' },
        },
      },
      CategoryInput: {
        type: 'object',
        required: ['name'],
        properties: {
          name: { type: 'string', example: 'Sampah Liar' },
          description: { type: 'string', example: 'Penumpukan sampah di area umum' },
        },
      },
      ReportStatusInput: {
        type: 'object',
        required: ['status'],
        properties: {
          status: {
            type: 'string',
            enum: ['Terkirim', 'Diproses', 'Selesai'],
            example: 'Diproses',
          },
        },
      },
      ResponseInput: {
        type: 'object',
        required: ['report_id', 'content'],
        properties: {
          report_id: { type: 'integer', example: 1 },
          content: { type: 'string', example: 'Petugas sedang menuju lokasi untuk penanganan.' },
        },
      },
      ResponseUpdateInput: {
        type: 'object',
        required: ['content'],
        properties: {
          content: { type: 'string', example: 'Penanganan telah selesai dilakukan.' },
        },
      },
      ProfileUpdateInput: {
        type: 'object',
        required: ['name'],
        properties: {
          name: { type: 'string', example: 'Budi Santoso Updated' },
          phone: { type: 'string', example: '081299998888' },
        },
      },
      UserInput: {
        type: 'object',
        required: ['name', 'email', 'password'],
        properties: {
          name: { type: 'string', example: 'Petugas Lingkungan' },
          email: { type: 'string', format: 'email', example: 'admin@smartlapor.id' },
          password: { type: 'string', example: 'Admin1234' },
          phone: { type: 'string', example: '08123456789' },
          role: { type: 'string', enum: ['masyarakat', 'admin'], example: 'admin' },
        },
      },
      AnnouncementInput: {
        type: 'object',
        required: ['title', 'content'],
        properties: {
          title: { type: 'string', example: 'Jadwal Kerja Bakti Lingkungan' },
          content: { type: 'string', example: 'Kerja bakti akan dilaksanakan hari Minggu pukul 07.00 WIB.' },
          publish_date: { type: 'string', format: 'date', example: '2026-12-25' },
        },
      },
    },
  },
  paths: {
    // ==================== AUTH ====================
    '/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Registrasi akun masyarakat baru',
        security: [],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/RegisterRequest' } } },
        },
        responses: {
          201: { description: 'Registrasi berhasil', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
          400: { description: 'Validasi gagal / Email sudah terdaftar', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
    '/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Login masyarakat atau admin',
        security: [],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } } },
        },
        responses: {
          200: { description: 'Login berhasil', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
          400: { description: 'Input tidak lengkap', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          401: { description: 'Email atau kata sandi salah', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
    '/auth/refresh': {
      post: {
        tags: ['Auth'],
        summary: 'Perbarui Access Token menggunakan Refresh Token',
        security: [],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/RefreshTokenRequest' } } },
        },
        responses: {
          200: { description: 'Access token berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
          401: { description: 'Refresh token tidak valid/kedaluwarsa', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
    '/auth/logout': {
      post: {
        tags: ['Auth'],
        summary: 'Logout dan hapus Refresh Token',
        security: [],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/RefreshTokenRequest' } } },
        },
        responses: {
          200: { description: 'Logout berhasil', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },

    // ==================== CATEGORIES ====================
    '/categories': {
      get: {
        tags: ['Categories'],
        summary: 'Lihat & cari semua kategori masalah lingkungan',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Kata kunci nama kategori' },
        ],
        responses: {
          200: { description: 'Berhasil mengambil daftar kategori', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      post: {
        tags: ['Categories'],
        summary: 'Tambah kategori baru (Admin)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/CategoryInput' } } },
        },
        responses: {
          201: { description: 'Kategori berhasil ditambahkan', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },
    '/categories/{id}': {
      get: {
        tags: ['Categories'],
        summary: 'Lihat detail kategori berdasarkan ID',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Detail kategori', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
          404: { description: 'Kategori tidak ditemukan', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
      put: {
        tags: ['Categories'],
        summary: 'Ubah kategori (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/CategoryInput' } } },
        },
        responses: {
          200: { description: 'Kategori berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      delete: {
        tags: ['Categories'],
        summary: 'Hapus kategori (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Kategori berhasil dihapus', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },

    // ==================== REPORTS ====================
    '/reports': {
      get: {
        tags: ['Reports'],
        summary: 'Lihat, cari, dan filter laporan pengaduan',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Cari berdasarkan judul atau lokasi' },
          { name: 'status', in: 'query', schema: { type: 'string', enum: ['Terkirim', 'Diproses', 'Selesai'] } },
        ],
        responses: {
          200: { description: 'Daftar laporan', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      post: {
        tags: ['Reports'],
        summary: 'Buat laporan pengaduan baru beserta foto bukti (opsional)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'multipart/form-data': {
              schema: {
                type: 'object',
                required: ['category_id', 'title', 'description', 'location'],
                properties: {
                  category_id: { type: 'integer', example: 1 },
                  title: { type: 'string', example: 'Tumpukan Sampah di Jl. Kaliurang' },
                  description: { type: 'string', example: 'Sampah menumpuk sejak 3 hari lalu.' },
                  location: { type: 'string', example: 'Jl. Kaliurang KM 7, Sleman' },
                  evidence_photo: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Laporan berhasil dikirim', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },
    '/reports/{id}': {
      get: {
        tags: ['Reports'],
        summary: 'Lihat detail laporan berdasarkan ID',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Detail laporan', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      put: {
        tags: ['Reports'],
        summary: 'Ubah laporan (Masyarakat hanya saat status Terkirim)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          content: {
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  category_id: { type: 'integer' },
                  title: { type: 'string' },
                  description: { type: 'string' },
                  location: { type: 'string' },
                  evidence_photo: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Laporan berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      delete: {
        tags: ['Reports'],
        summary: 'Hapus laporan',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Laporan berhasil dihapus', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },
    '/reports/{id}/status': {
      patch: {
        tags: ['Reports'],
        summary: 'Ubah status penanganan laporan (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ReportStatusInput' } } },
        },
        responses: {
          200: { description: 'Status berhasil diubah', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },
    '/reports/{id}/responses': {
      get: {
        tags: ['Responses'],
        summary: 'Lihat tanggapan petugas untuk laporan tertentu',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Daftar tanggapan pada laporan', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },

    // ==================== RESPONSES ====================
    '/responses': {
      get: {
        tags: ['Responses'],
        summary: 'Lihat & cari semua tanggapan petugas (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'search', in: 'query', schema: { type: 'string' } }],
        responses: {
          200: { description: 'Daftar tanggapan', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      post: {
        tags: ['Responses'],
        summary: 'Tambah tanggapan petugas (Admin)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ResponseInput' } } },
        },
        responses: {
          201: { description: 'Tanggapan berhasil ditambahkan', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },
    '/responses/{id}': {
      get: {
        tags: ['Responses'],
        summary: 'Lihat detail tanggapan (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Detail tanggapan', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      put: {
        tags: ['Responses'],
        summary: 'Ubah tanggapan (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ResponseUpdateInput' } } },
        },
        responses: {
          200: { description: 'Tanggapan berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      delete: {
        tags: ['Responses'],
        summary: 'Hapus tanggapan (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Tanggapan berhasil dihapus', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },

    // ==================== USERS & PROFILE ====================
    '/users/profile': {
      get: {
        tags: ['Users'],
        summary: 'Lihat profil pribadi pengguna yang sedang login',
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: 'Profil pribadi', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      put: {
        tags: ['Users'],
        summary: 'Ubah profil pribadi (nama dan nomor telepon)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ProfileUpdateInput' } } },
        },
        responses: {
          200: { description: 'Profil berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },
    '/users': {
      get: {
        tags: ['Users'],
        summary: 'Lihat & cari semua pengguna (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'search', in: 'query', schema: { type: 'string' } }],
        responses: {
          200: { description: 'Daftar pengguna', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      post: {
        tags: ['Users'],
        summary: 'Tambah pengguna baru (Admin)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/UserInput' } } },
        },
        responses: {
          201: { description: 'Pengguna berhasil ditambahkan', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },
    '/users/{id}': {
      get: {
        tags: ['Users'],
        summary: 'Lihat detail pengguna berdasarkan ID (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Detail pengguna', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      put: {
        tags: ['Users'],
        summary: 'Ubah data pengguna (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/UserInput' } } },
        },
        responses: {
          200: { description: 'Pengguna berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      delete: {
        tags: ['Users'],
        summary: 'Hapus pengguna (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Pengguna berhasil dihapus', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },

    // ==================== ANNOUNCEMENTS ====================
    '/announcements': {
      get: {
        tags: ['Announcements'],
        summary: 'Lihat & cari semua pengumuman lingkungan',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'search', in: 'query', schema: { type: 'string' } }],
        responses: {
          200: { description: 'Daftar pengumuman', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      post: {
        tags: ['Announcements'],
        summary: 'Tambah pengumuman baru (Admin)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/AnnouncementInput' } } },
        },
        responses: {
          201: { description: 'Pengumuman berhasil ditambahkan', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },
    '/announcements/{id}': {
      get: {
        tags: ['Announcements'],
        summary: 'Lihat detail pengumuman berdasarkan ID',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Detail pengumuman', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      put: {
        tags: ['Announcements'],
        summary: 'Ubah pengumuman (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/AnnouncementInput' } } },
        },
        responses: {
          200: { description: 'Pengumuman berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
      delete: {
        tags: ['Announcements'],
        summary: 'Hapus pengumuman (Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Pengumuman berhasil dihapus', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } } },
        },
      },
    },
  },
};

module.exports = swaggerSpec;