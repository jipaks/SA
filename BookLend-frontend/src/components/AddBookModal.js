import React, { useState, useEffect } from 'react';
import './AddBookModal.css';

function AddBookModal({ book, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    borrower_name: '',
    borrow_date: '',
    return_date: '',
    status: 'borrowed',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author,
        borrower_name: book.borrower_name,
        borrow_date: book.borrow_date,
        return_date: book.return_date || '',
        status: book.status || 'borrowed',
      });
    } else {
      setFormData({
        title: '',
        author: '',
        borrower_name: '',
        borrow_date: '',
        return_date: '',
        status: 'borrowed',
      });
    }
  }, [book]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title.trim()) {
      setError('Please enter book title');
      return;
    }

    if (!formData.author.trim()) {
      setError('Please enter author name');
      return;
    }

    if (!formData.borrower_name.trim()) {
      setError('Please enter borrower name');
      return;
    }

    if (!formData.borrow_date) {
      setError('Please select borrow date');
      return;
    }

    if (formData.return_date && formData.borrow_date > formData.return_date) {
      setError('Return date must be after borrow date');
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{book ? 'Edit Book' : 'Add New Book'}</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Book Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter book title"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Enter author name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="borrower_name">Borrower Name *</label>
            <input
              type="text"
              id="borrower_name"
              name="borrower_name"
              value={formData.borrower_name}
              onChange={handleChange}
              placeholder="Enter borrower name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="borrow_date">Borrow Date *</label>
            <input
              type="date"
              id="borrow_date"
              name="borrow_date"
              value={formData.borrow_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="return_date">Return Date (Optional)</label>
            <input
              type="date"
              id="return_date"
              name="return_date"
              value={formData.return_date}
              onChange={handleChange}
              placeholder="Leave empty if not returned yet"
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Status *</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="borrowed">Borrowed</option>
              <option value="returned">Returned</option>
            </select>
          </div>

          <div className="modal-footer">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              {book ? 'Update Book' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBookModal;
