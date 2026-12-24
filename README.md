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


### Registrasi akun Masyarakat baru 
<img width="712" height="359" alt="Register Masyarakat" src="[https://github.com/user-attachments/assets/d90dc24b-1b4a-4e83-b8c8-989d65c2f4d2](https://github.com/user-attachments/assets/d90dc24b-1b4a-4e83-b8c8-989d65c2f4d2)" />

### registrasi akun admin baru 
<img width="639" height="304" alt="Register Admin" src="[https://github.com/user-attachments/assets/cfa6e05c-57b2-4599-9ab2-5ca7b26d8086](https://github.com/user-attachments/assets/cfa6e05c-57b2-4599-9ab2-5ca7b26d8086)" />

### lihat profil role masyarakat yang sedang login 
<img width="719" height="359" alt="Get User Profile" src="[https://github.com/user-attachments/assets/88b45613-81ee-4baf-8b6a-c12afa020468](https://github.com/user-attachments/assets/88b45613-81ee-4baf-8b6a-c12afa020468)" />

### Login Admin
<img width="822" height="413" alt="Login Admin" src="[https://github.com/user-attachments/assets/a52a3ef2-23cf-4df8-82e6-f3df512cca9c](https://github.com/user-attachments/assets/a52a3ef2-23cf-4df8-82e6-f3df512cca9c)" />

### Tambah kategori baru (admin)
<img width="975" height="476" alt="Post Categories" src="[https://github.com/user-attachments/assets/f92d56b1-d429-48f6-a32e-45f99302a989](https://github.com/user-attachments/assets/f92d56b1-d429-48f6-a32e-45f99302a989)" />

### Lihat & cari semua kategori masalah lingkungan 
<img width="975" height="497" alt="image" src="https://github.com/user-attachments/assets/98aa3ef0-9242-4c57-9c5e-fd3e504139c1" />

### Ubah kategori (admin)
<img width="975" height="489" alt="image" src="https://github.com/user-attachments/assets/1403b053-4294-4c1e-906e-e49322f56b07" />

### Buat pengumuman 
<img width="975" height="502" alt="image" src="https://github.com/user-attachments/assets/55184ee2-32af-4f42-8bd8-4ea6806f78a8" />

### Lihat pengumuman 
<img width="975" height="488" alt="image" src="https://github.com/user-attachments/assets/19278cb5-0c58-4840-bfe2-ff3ed056ec76" />


