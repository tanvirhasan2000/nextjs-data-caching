import React from 'react'

export const generateStaticParams =async()=>{
  const res = await fetch(`http://localhost:5000/books`);
  const books = await res.json();
  return books.map(book=>({bookId: book.id})
  )
}

const bookDetailPage = async ({ params }) => {
  const { bookId } = await params;
  const res = await fetch(`http://localhost:5000/books/${bookId}`);

  if (!res.ok) {
    return <div>Book not found</div>;
  }

  const book = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{book.title}</h1>
      <p>Author: {book.author}</p>
      <p>Category: {book.category}</p>
      <p>Price: ${book.price}</p>
      <p>{book.description}</p>
    </div>
  );
};

export default bookDetailPage;