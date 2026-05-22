const express = require("express");

const router = express.Router();

const { createBook, getAllBooks, getBookByID, updateBook, deleteBook } = require("../controllers/bookController");

router.post('/books', createBook);

router.get("/books", getAllBooks);

router.get("/books/:id", getBookByID);

router.put('/books/:id', updateBook);

router.delete('/books/:id', deleteBook);

module.exports = router;