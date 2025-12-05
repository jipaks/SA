import React from 'react';
import BookCard from './BookCard';
import './BookList.css';

function BookList({ books, onEdit, onDelete }) {
  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onEdit={() => onEdit(book)}
          onDelete={() => onDelete(book.id)}
        />
      ))}
    </div>
  );
}

export default BookList;
