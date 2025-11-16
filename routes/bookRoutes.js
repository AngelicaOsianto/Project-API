const express = require('express');
const router = express.Router();

const logger = require('../middleware/logger');
const validateBook = require('../middleware/validateBook');
const controller = require('../controllers/bookController');

// Router-level middleware
router.use(logger);

router.get('/', controller.getAllBooks);
router.get('/:id', controller.getBookById);
router.post('/', validateBook, controller.createBook);
router.put('/:id', controller.updateBook);
router.delete('/:id', controller.deleteBook);

module.exports = router;
