import React from 'react'
import Book from './Component/Book/Book'


// דך שדואג לתצוגה של כל הספרים

export default function AllBooks({ books, updateRating, removeBook }) {
  return (
    <div>
        <h2 style={{color:'white'}}>All Books</h2>
        <ul>
            {books.map((b,index)=>
            <li key={index}>
              <Book {...b}  updateRating={(newRating) => updateRating(index, newRating)}/>

              <button onClick={()=>removeBook(index)}>Remove</button>
            </li>
           )}
           </ul>
  
    </div>
  )
}
