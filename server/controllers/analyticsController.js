
import Book from '../models/Book.js';

export const getAnalytics = async (req, res) => {
  try {
    const total = await Book.countDocuments();
    const available = await Book.countDocuments({ available: true });
    const issued = total - available;

    res.json({ total, available, issued });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch analytics' });
  }
};
