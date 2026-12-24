# Smart Lapor REST API

Backend REST API untuk aplikasi **Smart Lapor** (Sistem Pelaporan Masalah Lingkungan & Ekosistem Lokal) yang dibangun menggunakan **Node.js**, **Express.js**, **Sequelize ORM**, dan **PostgreSQL (Supabase)**.

## Tech Stack
- **Runtime & Framework**: Node.js, Express.js
- **Database & ORM**: PostgreSQL (Supabase), Sequelize
- **Authentication**: JSON Web Token (JWT Access & Refresh Token), bcryptjs
- **File Upload**: Multer
- **API Documentation**: OpenAPI 3.0 & Swagger UI (`/api-docs`)
- **Testing**: Node.js Built-in Test Runner (`node:test`)
- **Deployment**: Vercel

## Struktur Folder
```text
├── config/
│   ├── db.js              # Konfigurasi koneksi PostgreSQL (Sequelize)
│   └── swagger.js         # Spesifikasi OpenAPI 3.0
├── controllers/           # Logika bisnis (Auth, Category, Report, Response, User, Announcement)
├── middleware/            # JWT auth, role authorization, Multer upload, global error handler
├── models/                # Definisi tabel & relasi Sequelize
├── routes/
│   └── api.js             # Registrasi seluruh endpoint REST API
├── tests/                 # Automated smoke test & unit test middleware
├── .env.example           # Template environment variable
├── index.js               # Entry point server Express & Swagger UI
├── package.json
└── vercel.json            # Konfigurasi deployment Vercel