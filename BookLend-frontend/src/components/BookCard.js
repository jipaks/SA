import React from 'react';
import './BookCard.css';

function BookCard({ book, onEdit, onDelete }) {
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const normalizeStatus = (status) => {
    if (!status && status !== '') return 'borrowed';
    try {
      return String(status).trim().toLowerCase();
    } catch (e) {
      return 'borrowed';
    }
  };

  const getStatusColor = (status) => {
    const s = normalizeStatus(status);
    return s === 'returned' ? '#28a745' : '#ffc107';
  };

  const displayStatus = (status) => {
    const s = normalizeStatus(status);
    return s.charAt(0).toUpperCase() + s.slice(1);
  };

  return (
    <div className="book-card">
      <div className="book-card-header">
        <h3>{book.title}</h3>
        <span
          className="status-badge"
          style={{ backgroundColor: getStatusColor(book.status) }}
        >
          {displayStatus(book.status)}
        </span>
      </div>

      <div className="book-card-body">
        <p>
          <strong>Author:</strong> {book.author}
        </p>
        <p>
          <strong>Borrower:</strong> {book.borrower_name}
        </p>
        <p>
          <strong>Borrow Date:</strong> {formatDate(book.borrow_date)}
        </p>
        <p>
          <strong>Return Date:</strong> {formatDate(book.return_date)}
        </p>
      </div>

      <div className="book-card-footer">
        <button className="edit-btn" onClick={onEdit}>
          Edit
        </button>
        <button className="delete-btn" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default BookCard;
