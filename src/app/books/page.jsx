import React from 'react'
import BookCard from '../components/BookCard';

const getBooks = async () => {
  const res = await fetch('http://localhost:5000/books', {
    next:{
      revalidate:20
    }
  })
  return res.json();
}
const BooksPage = async () => {
  const books = await getBooks();
  return (
    <div>
      <h1>Total Books: {books.length}</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  )
}

export default BooksPage