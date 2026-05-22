const Book = require("../models/Book");

// Post a Book
const createBook = async (req, res) => {
  try {
    const { title, author, price, isbn, publishedDate } = req.body;

    const newBook = new Book({
      title,
      author,
      price,
      isbn,
      publishedDate,
    });

    const savedBook = await newBook.save();

    res.status(201).json(savedBook);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Get all Books
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Get Book By ID
const getBookByID = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Update a Book
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedBook = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedBook) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.status(200).json(updatedBook);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Delete a Book
const deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.status(200).json({
      message: "Book successfully deleted",
      deletedBook,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  createBook,
  getAllBooks,
  getBookByID,
  updateBook,
  deleteBook,
};
