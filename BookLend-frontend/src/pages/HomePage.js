import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { booksAPI } from '../utils/api';
import BookList from '../components/BookList';
import AddBookModal from '../components/AddBookModal';
import './HomePage.css';

function HomePage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterBy, setFilterBy] = useState('title');
  const navigate = useNavigate();

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await booksAPI.getAll();
      setBooks(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch books');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchBooks();
      return;
    }

    try {
      setLoading(true);
      const response = await booksAPI.search(searchQuery, filterBy);
      setBooks(response.data);
      setError('');
    } catch (err) {
      setError('Failed to search books');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (bookData) => {
    try {
      if (editingBook) {
        await booksAPI.update(editingBook.id, bookData);
      } else {
        await booksAPI.create(bookData);
      }
      setShowAddModal(false);
      setEditingBook(null);
      fetchBooks();
    } catch (err) {
      setError(editingBook ? 'Failed to update book' : 'Failed to add book');
      console.error(err);
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setShowAddModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await booksAPI.delete(id);
        fetchBooks();
      } catch (err) {
        setError('Failed to delete book');
        console.error(err);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    navigate('/auth');
  };

  return (
    <div className="home-page">
      <header className="header">
        <div className="header-content">
          <h1>BookLend</h1>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="search-container">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search books..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSearch();
              }
            }}
          />
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
          >
            <option value="title">Title/Author</option>
            <option value="borrower">Borrower</option>
            <option value="status">Status</option>
          </select>
          <button className="search-btn" onClick={handleSearch}>
            Search
          </button>
          <button
            className="clear-btn"
            onClick={() => {
              setSearchQuery('');
              setFilterBy('title');
              fetchBooks();
            }}
          >
            Clear
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <main className="main-content">
        {loading ? (
          <div className="loading">Loading books...</div>
        ) : books.length === 0 ? (
          <div className="no-books">
            <p>No books found. Click the + button to add your first book!</p>
          </div>
        ) : (
          <BookList
            books={books}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>

      <button
        className="add-book-btn"
        onClick={() => {
          setEditingBook(null);
          setShowAddModal(true);
        }}
      >
        +
      </button>

      {showAddModal && (
        <AddBookModal
          book={editingBook}
          onClose={() => {
            setShowAddModal(false);
            setEditingBook(null);
          }}
          onSubmit={handleAddBook}
        />
      )}
    </div>
  );
}

export default HomePage;
