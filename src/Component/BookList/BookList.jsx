import React from 'react';
import { Link } from 'react-router-dom';
import './BookList.css'; // ודא שאתה יוצר את הקובץ הזה



// דף שמציג קשימה של קישורים של כל הספרים

export default function BookList(props) {
  const { books } = props;

  return (
    <div className="book-list-container">
      <Link to={'/book/all'} className="all-books-link">All Books</Link>
      <ul className="book-list">
        {books.map((b, index) => (
          <li key={index} className="book-item">
            <Link to={`/book/${index}`} className="book-link">{b.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
























































//   return (
//     <div>
//        <ul>
//            {books.map((b,index)=><li key={index}>
//              {/* <Link to={`/surveys/${s.code}`}>{s.name}</Link><br /> */}
//             <Link to={`/${index}`}>{b.name}</Link>
//              {/* <Book {...b}  updateRating={(newRating) => updateRating(index, newRating)}/>
//              <button onClick={()=>removeBook(index)}>Remove</button> */}
//            </li>
//           )}
//           </ul>
//     </div>
//   )
// }
