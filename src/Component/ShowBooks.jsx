import React from 'react';
import { useParams } from 'react-router-dom';
import Book from './Book/Book';


// דואג לתצוגה נפרדת של כל ספר

export default function ShowBook({ books, updateRating,removeBook }) {
  const { id } = useParams();
  const index = parseInt(id);
  const book = books[index];

  if (!book) return <p style={{color:"GrayText"}}>book not found</p>;

  return <div>
            <Book {...book} updateRating={(newRating) => updateRating(index, newRating)} />;
            <button onClick={()=>removeBook(index)}>Remove</button>


  </div>
}
