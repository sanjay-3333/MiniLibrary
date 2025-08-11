import Book from '../models/Book.js';
import Log from '../models/Log.js';

export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
export const issueBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { available: false },
      { new: true }
    );
    if (!book) return res.status(404).json({ message: 'Book not found' });

    await Log.create({ action: 'Issued', bookTitle: book.title });

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const returnBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { available: true },
      { new: true }
    );
    if (!book) return res.status(404).json({ message: 'Book not found' });

    await Log.create({ action: 'Returned', bookTitle: book.title });

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const addBook = async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ message: 'Title is required' });

  try {
    const newBook = new Book({ title, available: true });
    await newBook.save();

    await Log.create({ action: 'Added', bookTitle: title });

    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Book.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Book not found' });

    await Log.create({ action: 'Deleted', bookTitle: deleted.title });

    res.json({ success: true, deleted });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};


export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, available } = req.body;

    const book = await Book.findByIdAndUpdate(id, { title, available }, { new: true });

    if (!book) return res.status(404).json({ message: 'Book not found' });

    await Log.create({ action: 'Updated', bookTitle: title });

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
