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


POST /api/auth/register (Masyarakat )
 <img width="712" height="359" alt="image" src="https://github.com/user-attachments/assets/d90dc24b-1b4a-4e83-b8c8-989d65c2f4d2" />

POST /api/auth/register (admin )
 <img width="639" height="304" alt="image" src="https://github.com/user-attachments/assets/cfa6e05c-57b2-4599-9ab2-5ca7b26d8086" />

GET /api/users/profile
 <img width="719" height="359" alt="image" src="https://github.com/user-attachments/assets/88b45613-81ee-4baf-8b6a-c12afa020468" />

Login admin 
 <img width="822" height="413" alt="image" src="https://github.com/user-attachments/assets/a52a3ef2-23cf-4df8-82e6-f3df512cca9c" />

POST /api/categories
 <img width="975" height="476" alt="image" src="https://github.com/user-attachments/assets/f92d56b1-d429-48f6-a32e-45f99302a989" />



