
import express from 'express';
import IssuedBook from '../models/IssuedBook.js';
import Book from '../models/Book.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { bookId, userId, issueDate, returnDate } = req.body;
    console.log('Received issue request:', { bookId, userId, issueDate, returnDate });

    if (!bookId || !userId || !issueDate || !returnDate) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const book = await Book.findById(bookId);
    if (!book) {
      console.log('Book not found for ID:', bookId);
      return res.status(404).json({ error: "Book not found" });
    }

    


    const issuedBook = new IssuedBook({
      bookId,
      userId,
      issueDate,
      returnDate
    });

    await issuedBook.save();

    book.status = "issued";
    await book.save();

    res.status(201).json({ message: "Book issued successfully", issuedBook });
  } catch (error) {
    console.error("Error issuing book:", error);
    res.status(500).json({ error: "Failed to issue book" });
  }
});

export default router;
