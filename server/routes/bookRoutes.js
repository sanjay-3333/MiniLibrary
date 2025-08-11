import express from "express";
import Book from "../models/Book.js";
import Log from "../models/Log.js"; 

const router = express.Router();


router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.post("/", async (req, res) => {
  try {
    const { title, available } = req.body;
    const newBook = new Book({ title, available });
    await newBook.save();

    
    await Log.create({
      action: "Added new book",
      bookTitle: title,
    });

    res.status(201).json(newBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    await Book.findByIdAndDelete(req.params.id);

    
    await Log.create({
      action: "Deleted book",
      bookTitle: book.title,
    });

    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.patch("/:id/issue", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (!book.available) return res.status(400).json({ message: "Book already issued" });

    book.available = false;
    book.issuedTo = null; 
    await book.save();

    
    await Log.create({
      action: "Issued book",
      bookTitle: book.title,
    });

    res.json({ message: "Book issued successfully", book });
  } catch (err) {
    console.error("Error issuing book:", err);
    res.status(500).json({ message: err.message });
  }
});


router.patch("/:id/return", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (book.available) return res.status(400).json({ message: "Book is not issued" });

    book.available = true;
    book.issuedTo = null;
    await book.save();

  
    await Log.create({
      action: "Returned book",
      bookTitle: book.title,
    });

    res.json({ message: "Book returned successfully", book });
  } catch (err) {
    console.error("Error returning book:", err);
    res.status(500).json({ message: err.message });
  }
});

export default router;
