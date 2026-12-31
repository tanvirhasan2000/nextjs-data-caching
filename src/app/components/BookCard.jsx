import React from 'react'

const BookCard = ({ book }) => {
  const { title, author, description, category, price, inStock, rating } = book;
  return (
    <div className="card bg-base-100 shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>Author: {author}</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Price: {price}</button>
        </div>
      </div>
    </div>
  )
}

export default BookCard