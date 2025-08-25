
import React from 'react'
import './PopularBooks.css'; 
// import useBooks from '../../Hooks/UseBooks'
// import { useBooksContext } from '../../Hooks/UseBooks';
import useTopRatedBooks from '../../Hooks/UseTopRatedBooks'





// דף שמציג את 3 הספרים הכי פופולארים

export default function PopularBooks({books}) {


  
  // const {books} = useBooksContext();

  console.log(books)
  const topRatedBooks = useTopRatedBooks(books); // בהנחה שזה מקבל מערך תקין של ספרים


  if (!books || books.length == 0||!topRatedBooks || topRatedBooks.length < 3) {
  return <p className="popular-loading">Loading top books...</p>;
}


  return (
    <div className="popular-books-container">
        <h1  className="popular-book first">🥇 {topRatedBooks[0].name} -Rating: {topRatedBooks[0].finalRating} </h1>
        <h2 className="popular-book second">🥈 {topRatedBooks[1].name} -Rating: {topRatedBooks[1].finalRating} </h2>
        <h3 className="popular-book third">🥉 {topRatedBooks[2].name} -Rating: {topRatedBooks[2].finalRating} </h3>
      
    </div>
  )
}
