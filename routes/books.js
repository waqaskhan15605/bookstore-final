const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// GET /api/books - get all books, with optional search and pagination
router.get("/", async (req, res, next) => {
  try {
    const { author, genre, page = 1, limit = 5 } = req.query;

    let filter = {};
    if (author) filter.author = { $regex: author, $options: "i" };
    if (genre) filter.genre = { $regex: genre, $options: "i" };

    const books = await Book.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Book.countDocuments(filter);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      limit: Number(limit),
      books
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/books/:id - get a single book by id
router.get("/:id", async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }
    res.status(200).json({ success: true, book });
  } catch (err) {
    next(err);
  }
});

// POST /api/books - add a new book
router.post("/", async (req, res, next) => {
  try {
    const { title, author, price } = req.body;

    if (!title || !author || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "Title, author and price are required"
      });
    }

    const newBook = new Book(req.body);
    await newBook.save();

    res.status(201).json({ success: true, book: newBook });
  } catch (err) {
    next(err);
  }
});

// PUT /api/books/:id - update an existing book
router.put("/:id", async (req, res, next) => {
  try {
    const { title, author, price } = req.body;

    if (!title || !author || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "Title, author and price are required"
      });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    res.status(200).json({ success: true, book: updatedBook });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/books/:id - delete a book
router.delete("/:id", async (req, res, next) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    res.status(200).json({ success: true, message: "Book deleted successfully" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
