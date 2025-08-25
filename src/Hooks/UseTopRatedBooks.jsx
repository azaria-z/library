

import { useEffect, useState } from 'react';



export default function useTopRatedBooks(books) {

  //מערך של הספרים הכי מדורגים
  const [topRatedBooks, setTopRatedBooks] = useState([]);

  useEffect(() => {
    if (Array.isArray(books)) {

      const top = [...books]
        .sort((a, b) => b.finalRating - a.finalRating)
        .slice(0, 3);
      setTopRatedBooks(top);
      console.log("Top books:", top);
    }
    else{
      console.log(books)
    }
  }, [books]); // מריץ את זה כל פעם ש-books משתנה

    return topRatedBooks;

}