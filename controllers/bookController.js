// Database tiruan (in-memory array)
let books = [
    {
        id: 1,
        title: "Funiculi Funicula",
        author: "Toshikazu Kawaguchi",
        image: "/images/funiculi-funicula.jpg"
    },
    {
        id: 2,
        title: "Keajaiban Toko Kelontong Namiya",
        author: "Keigo Higashino",
        image: "/images/keajaiban-toko-kelontong.jpg"
    },
    {
        id: 3,
        title: "Laut Bercerita",
        author: "Leila S. Chudori",
        image: "/images/laut-bercerita.jpg"
    },
    {
        id: 4,
        title: "Le Petit Prince",
        author: "Antoine de Saint-Exupéry",
        image: "/images/le-petit-prince.jpg"
    }
];

// Counter ID terpisah untuk mencegah ID duplikat
// Dimulai dari 5 karena data awal Anda memiliki ID 4 sebagai yang tertinggi
let nextId = 5;

// --- FUNGSI CONTROLLER ---

// GET /books
exports.getAllBooks = (req, res) => {
    res.status(200).json(books);
};

// GET /books/:id
exports.getBookById = (req, res) => {
    // Ubah id dari string (parameter URL) menjadi angka
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ message: "Buku tidak ditemukan" });
    }
    res.status(200).json(book);
};

// POST /books
exports.createBook = (req, res) => {
    const { title, author, image } = req.body;

    // (Ini adalah middleware validasi dari persyaratan tugas,
    //  sebaiknya dipindah ke file middleware/validateBook.js,
    //  tapi untuk sementara kita taruh di sini agar aman)
    if (!title || !author) {
        return res.status(400).json({ message: "Title dan Author tidak boleh kosong" });
    }

    const newBook = {
        id: nextId++, // Gunakan counter 'nextId' lalu increment
        title: title,
        author: author,
        image: image || "" // Beri nilai default jika image tidak ada
    };

    books.push(newBook);
    res.status(201).json({
        message: "Buku berhasil ditambahkan",
        data: newBook
    });
};

// PUT /books/:id
exports.updateBook = (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ message: "Buku tidak ditemukan" });
    }

    // Ambil data baru dari body
    const { title, author, image } = req.body;

    // Update field buku HANYA jika data baru disediakan
    book.title = title || book.title;
    book.author = author || book.author;
    book.image = image || book.image;

    res.status(200).json({
        message: "Buku berhasil diperbarui",
        data: book
    });
};

// DELETE /books/:id
exports.deleteBook = (req, res) => {
    const bookId = parseInt(req.params.id);
    // Temukan index buku di dalam array
    const bookIndex = books.findIndex(b => b.id === bookId);

    // Jika index tidak ditemukan (-1), berarti buku tidak ada
    if (bookIndex === -1) {
        return res.status(404).json({ message: "Buku tidak ditemukan" });
    }
    
    // Hapus 1 elemen dari array pada index yang ditemukan
    const deletedBook = books.splice(bookIndex, 1);
    
    res.status(200).json({ 
        message: "Buku berhasil dihapus",
        data: deletedBook[0] // Kirim data buku yang baru dihapus
    });
};