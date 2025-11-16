# Deskripsi Proyek
Project ini adalah REST API sederhana untuk mengelola data koleksi buku menggunakan **Express.js**.  
API ini memenuhi seluruh persyaratan tugas Minggu 10 termasuk:

- CRUD lengkap untuk `/books`
- Penggunaan **Express Router**
- Middleware logging custom
- Middleware validasi body
- Error handling middleware
- Penyajian file statis untuk gambar
- Testing lengkap menggunakan Postman

# Fitur dan Persyaratan Tugas
## 1. CRUD Lengkap untuk `/books`
API menyediakan operasi:
- **GET /books** → Ambil semua buku
- **GET /books/:id** → Ambil buku berdasarkan ID
- **POST /books** → Tambah buku
- **PUT /books/:id** → Update buku
- **DELETE /books/:id** → Hapus buku
Semua fitur telah diuji dan berhasil.

## 2. Express Router (routes/bookRoutes.js)
Semua endpoint `/books` dipisah ke dalam file:
