const express = require('express');
const path = require('path'); // <- Tambahkan ini untuk file statis
const app = express();
const PORT = 3000;

// Impor Rute
const bookRoutes = require('./routes/bookRoutes');

// --- MIDDLEWARE ---
// Urutan middleware sangat penting [cite: 186, 187]

// 1. Middleware Kustom Logger (Persyaratan Tugas) 
// Ini akan mencatat [Timestamp] METHOD URL
const logger = (req, res, next) => {
  console.log(`[${Date.now()}] ${req.method} ${req.originalUrl}`);
  next(); // Lanjut ke middleware berikutnya [cite: 159]
};
app.use(logger);

// 2. Built-in Middleware: JSON Parser [cite: 219, 220]
// (Hanya perlu satu kali, dan HARUS sebelum rute)
app.use(express.json());

// 3. Built-in Middleware: Static Files (Persyaratan Tugas) [cite: 224, 318]
// path.join() lebih aman daripada 'images' saja
app.use('/images', express.static(path.join(__dirname, 'images')));


// --- ROUTES ---
// (Middleware di atas harus sudah terpasang SEBELUM ini)
app.use('/books', bookRoutes);


// --- ERROR HANDLING MIDDLEWARE ---
// (Persyaratan Tugas) [cite: 317]
// HARUS diletakkan di PALING AKHIR, setelah semua rute [cite: 232, 241]
app.use((err, req, res, next) => {
  console.error("ERROR:", err.message); // Lebih baik log errornya
  res.status(500).json({
    message: "Terjadi kesalahan internal pada server"
  });
});


// --- START SERVER ---
// (Ini juga harus di bagian paling akhir)
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});