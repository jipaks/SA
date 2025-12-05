const express = require('express');
const pool = require('../db');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// Get all books for logged-in user
router.get('/', verifyToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [books] = await connection.query(
      'SELECT * FROM books WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    
    // Ensure status is correctly set based on return_date
    const booksWithCorrectStatus = books.map(book => ({
      ...book,
      status: book.return_date ? 'returned' : 'borrowed'
    }));
    
    connection.release();
    res.json(booksWithCorrectStatus);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Search/Filter books
router.get('/search', verifyToken, async (req, res) => {
  try {
    const { query, filterBy } = req.query;
    const connection = await pool.getConnection();
    let sql = 'SELECT * FROM books WHERE user_id = ?';
    let params = [req.user.id];

    if (query) {
      if (filterBy === 'borrower') {
        sql += ' AND borrower_name LIKE ?';
        params.push(`%${query}%`);
      } else if (filterBy === 'status') {
        sql += ' AND status LIKE ?';
        params.push(`%${query}%`);
      } else {
        // Default: search by title or author
        sql += ' AND (title LIKE ? OR author LIKE ?)';
        params.push(`%${query}%`, `%${query}%`);
      }
    }

    sql += ' ORDER BY created_at DESC';
    const [books] = await connection.query(sql, params);
    connection.release();
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add book
router.post('/', verifyToken, async (req, res) => {
  try {
    const { title, author, borrower_name, borrow_date, return_date, status } = req.body;

    if (!title || !author || !borrower_name || !borrow_date) {
      return res.status(400).json({ error: 'Title, author, borrower name, and borrow date are required' });
    }

    const connection = await pool.getConnection();
    // Use explicit status if provided, otherwise determine from return_date
    const bookStatus = status || (return_date ? 'returned' : 'borrowed');

    const [result] = await connection.query(
      'INSERT INTO books (user_id, title, author, borrower_name, borrow_date, return_date, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.user.id, title, author, borrower_name, borrow_date, return_date || null, bookStatus]
    );

    connection.release();
    res.status(201).json({ message: 'Book added successfully', id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update book
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, borrower_name, borrow_date, return_date, status } = req.body;

    const connection = await pool.getConnection();

    // Check if book belongs to user
    const [books] = await connection.query('SELECT * FROM books WHERE id = ? AND user_id = ?', [id, req.user.id]);

    if (books.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Book not found' });
    }

    // Use explicit status if provided, otherwise determine from return_date
    const bookStatus = status || (return_date ? 'returned' : 'borrowed');

    await connection.query(
      'UPDATE books SET title = ?, author = ?, borrower_name = ?, borrow_date = ?, return_date = ?, status = ? WHERE id = ?',
      [title || books[0].title, author || books[0].author, borrower_name || books[0].borrower_name, borrow_date || books[0].borrow_date, return_date || null, bookStatus, id]
    );

    connection.release();
    res.json({ message: 'Book updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete book
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    // Check if book belongs to user
    const [books] = await connection.query('SELECT * FROM books WHERE id = ? AND user_id = ?', [id, req.user.id]);

    if (books.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Book not found' });
    }

    await connection.query('DELETE FROM books WHERE id = ?', [id]);
    connection.release();
    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
