# Smart Lapor REST API

Backend REST API untuk aplikasi **Smart Lapor** (Sistem Pelaporan Masalah Lingkungan & Ekosistem Lokal) yang dibangun menggunakan **Node.js**, **Express.js**, **Sequelize ORM**, dan **PostgreSQL (Supabase)**.

## Live Demo & Dokumentasi API
- **Aplikasi Web (Frontend):** https://0235-smart-lapor-pws.vercel.app/
- **Dokumentasi API (Swagger UI):** https://0235-smart-lapor-pws.vercel.app/api-docs

## Fitur Utama (Role-Based Access Control)
- **Autentikasi & Sesi (JWT):** Registrasi, Login, Refresh Token otomatis, dan Logout dengan enkripsi password `bcryptjs`.
- **Peran Masyarakat (User):**
  - Mengelola profil pribadi (lihat & ubah profil).
  - Membuat laporan pengaduan lingkungan beserta unggah foto bukti (`multipart/form-data`).
  - Melihat, mencari, mengubah, dan menghapus laporan miliknya sendiri.
  - Memantau status penanganan (`Terkirim`, `Diproses`, `Selesai`) dan membaca tanggapan dari Admin.
  - Membaca pengumuman lingkungan terbaru.
- **Peran Admin (Petugas):**
  - Melihat dan mencari seluruh laporan masuk serta memeriksa foto bukti.
  - Memperbarui status laporan dan mengelola tanggapan tindak lanjut (CRUDS).
  - Mengelola data master Kategori Masalah Lingkungan (CRUDS).
  - Mengelola Informasi & Pengumuman Lingkungan (CRUDS).
  - Melihat dan mengelola daftar pengguna terdaftar.

## Tech Stack
- **Runtime & Framework**: Node.js, Express.js
- **Database & ORM**: PostgreSQL (Supabase), Sequelize
- **Authentication**: JSON Web Token (JWT Access & Refresh Token), bcryptjs
- **File Upload**: Multer
- **API Documentation**: OpenAPI 3.0 & Swagger UI (`/api-docs`)
- **Testing**: Node.js Built-in Test Runner (`node:test`)
- **Deployment**: Vercel

## Daftar Endpoint Utama
| Modul | Method | Endpoint | Akses | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Publik | Registrasi akun baru |
| | `POST` | `/api/auth/login` | Publik | Login dan dapatkan Access & Refresh Token |
| | `POST` | `/api/auth/refresh` | Publik | Perbarui Access Token menggunakan Refresh Token |
| | `POST` | `/api/auth/logout` | Auth | Keluar sesi & nonaktifkan token |
| **User** | `GET / PUT` | `/api/users/profile` | Auth | Lihat & perbarui profil pribadi |
| | `GET` | `/api/users` | Admin | Lihat daftar seluruh pengguna |
| **Category** | `GET` | `/api/categories` | Auth | Lihat & cari semua kategori |
| | `POST / PUT / DELETE` | `/api/categories/:id` | Admin | Tambah, ubah, dan hapus kategori |
| **Report** | `GET / POST` | `/api/reports` | Auth | Lihat daftar laporan & buat laporan baru (+ foto) |
| | `GET / PUT / DELETE` | `/api/reports/:id` | Auth | Lihat detail, edit, dan hapus laporan |
| | `PATCH` | `/api/reports/:id/status` | Admin | Ubah status laporan (`Terkirim` / `Diproses` / `Selesai`) |
| **Response** | `GET` | `/api/reports/:id/responses` | Auth | Lihat tanggapan petugas pada laporan |
| | `POST / PUT / DELETE` | `/api/responses` | Admin | Tambah, ubah, dan hapus tanggapan |
| **Announcement** | `GET` | `/api/announcements` | Auth | Lihat daftar pengumuman |
| | `POST / PUT / DELETE` | `/api/announcements/:id` | Admin | Tambah, ubah, dan hapus pengumuman |

*(Detail skema request/response lengkap tersedia di [Swagger UI](https://0235-smart-lapor-pws.vercel.app/api-docs).)*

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
```

## Dokumentasi Testing Endpoint

### Registrasi akun Masyarakat baru
<img width="712" height="359" alt="Register Masyarakat" src="https://github.com/user-attachments/assets/d90dc24b-1b4a-4e83-b8c8-989d65c2f4d2" />

### Registrasi akun admin baru
<img width="639" height="304" alt="Register Admin" src="https://github.com/user-attachments/assets/cfa6e05c-57b2-4599-9ab2-5ca7b26d8086" />

### Lihat profil role masyarakat yang sedang login
<img width="719" height="359" alt="Get User Profile" src="https://github.com/user-attachments/assets/88b45613-81ee-4baf-8b6a-c12afa020468" />

### Login Admin
<img width="822" height="413" alt="Login Admin" src="https://github.com/user-attachments/assets/a52a3ef2-23cf-4df8-82e6-f3df512cca9c" />

### Tambah kategori baru (admin)
<img width="975" height="476" alt="Post Categories" src="https://github.com/user-attachments/assets/f92d56b1-d429-48f6-a32e-45f99302a989" />

### Lihat & cari semua kategori masalah lingkungan
<img width="975" height="497" alt="image" src="https://github.com/user-attachments/assets/98aa3ef0-9242-4c57-9c5e-fd3e504139c1" />

### Ubah kategori (admin)
<img width="975" height="489" alt="image" src="https://github.com/user-attachments/assets/1403b053-4294-4c1e-906e-e49322f56b07" />

### Buat pengumuman
<img width="975" height="502" alt="image" src="https://github.com/user-attachments/assets/55184ee2-32af-4f42-8bd8-4ea6806f78a8" />

### Lihat pengumuman
<img width="975" height="488" alt="image" src="https://github.com/user-attachments/assets/19278cb5-0c58-4840-bfe2-ff3ed056ec76" />

### buat Laporan 
<img width="975" height="501" alt="image" src="https://github.com/user-attachments/assets/7aeb5d4f-5143-4956-9cb2-b7c85f52bbd6" />

### lihat & cari laporan 
<img width="975" height="522" alt="image" src="https://github.com/user-attachments/assets/d62791c1-97c2-4f42-8c8f-6a245388ff78" />

### Lihat detail laporan berdasarkan id 
<img width="975" height="485" alt="image" src="https://github.com/user-attachments/assets/a6f8a564-17f9-4551-8fed-9bf9f3fa1c16" />

### memperbarui profile Masyarakat 
<img width="975" height="484" alt="image" src="https://github.com/user-attachments/assets/c539d234-8bb9-4483-ac82-b7b3adf359e4" />

### lihat detail kategori berdasarkan id 
<img width="975" height="476" alt="image" src="https://github.com/user-attachments/assets/8063346d-c55b-479a-a720-ad3c87b9cf40" />

### Edit Laporan berdasarkan id 
<img width="975" height="500" alt="image" src="https://github.com/user-attachments/assets/372d800d-1b23-4bde-a132-cf6bbdc3d5ea" />

### memperbarui token Masyarakat 
<img width="975" height="482" alt="image" src="https://github.com/user-attachments/assets/33fb7821-2823-4ba8-91f2-9183e3f9d17d" />

### logout masyarakat 
<img width="975" height="479" alt="image" src="https://github.com/user-attachments/assets/f61f79bb-164c-4af1-bfa5-a5fced4393df" />

### login admin
<img width="975" height="490" alt="image" src="https://github.com/user-attachments/assets/981ecc37-10b3-4204-ac38-bb19839619ca" />

### Beri Tanggapan ke Laporan yang dilakukan admin
<img width="975" height="493" alt="image" src="https://github.com/user-attachments/assets/0deceba1-68b9-4584-a56c-a92e658c1399" />

### ubah status laporan 
<img width="975" height="472" alt="image" src="https://github.com/user-attachments/assets/a8f358dc-288a-4e3e-a635-2b88079aefc6" />

### ubah pengumuman 
<img width="975" height="481" alt="image" src="https://github.com/user-attachments/assets/3154d6fa-41f5-4cc1-a8fe-0b5fb9d6cb8e" />

### melihat tanggapan admin 
<img width="975" height="483" alt="image" src="https://github.com/user-attachments/assets/cce5f391-6f1c-4fa5-8676-24bc747a5177" />

### melihat daftar semua user
<img width="975" height="495" alt="image" src="https://github.com/user-attachments/assets/afa999c0-a510-4856-bc11-d4419e3afd67" />

