import Link from 'next/link';
import React from 'react'

const BookCard = ({ book }) => {
  const { title, author, description, category, price, inStock, rating } = book;
  return (
    <div className="card bg-base-100 shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>Author: {author}</p>
        <h2>Price: {price}</h2>
        <div className="card-actions justify-end">
      <Link href={`/books/${book.id}`} >
          <button className="btn btn-primary">Details</button>
        </Link>
        </div>
      </div>
    </div>
  )
}

export default BookCard