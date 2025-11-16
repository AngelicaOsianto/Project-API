module.exports = function validateBook(req, res, next) {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({
            error: "Title dan Author wajib diisi"
        });
    }

    next();
};
