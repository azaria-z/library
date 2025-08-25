import { useState, useEffect } from 'react';
import Axios from 'axios';
import axios from 'axios';


// דך זה מכיל את כל הפונקציות של עידכון נתוני הספרים

export default function useBooks() {

  // המערך של הספרים
  const [books, setBooks] = useState([]);

   //קבלת כל הנתונים מהשרת
   // בפעם הראשונה שהשרת עולה
     useEffect(() => {
        Axios.get("http://localhost:3000/api/books").then((res)=>{
            setBooks(res.data)})// מביא לי את המידע מומר ל-JSON
            //.FACT- ממיר לי לאוביקט
      }, [])




    function updateRating(index, newRating) {
        setBooks((b)=>{
          const newBooks=[...b];
          const book= newBooks[index];
          const newUsers=book.users+1;
          const newFinalRating =(book.finalRating*book.users+newRating)/newUsers;
          newBooks[index]={
            ...book,
            finalRating:Math.round(newFinalRating * 100) / 100,//מעגלים את המיספר הזה
            users: newUsers
          };
          Updata("http://localhost:3000/api/books/setRating",{rating:newRating,bookName:newBooks[index].name})
          .then((res)=>{console.log(res); })
          .catch((error)=>{console.log(error);})
          return newBooks;
        });
    }

    // שליחת בקשה לעידכון 
  function Updata(url,bady){
   return axios.post(url,bady)   
  }

  function handleAddBook(newBook) {
    axios.post("http://localhost:3000/api/books/AddBook",{"newBook":newBook})
    .then((res)=>{
        console.log(res);
        setBooks(res.data.books);
      })
    .catch((error)=>{
      console.log(error);
    })
    
  }


  // לעשות  את זה גם בשרת
  function removeBook(index){
  axios.delete("http://localhost:3000/api/books/remove", {
    data: { index: index },
    headers: {
      "Content-Type": "application/json"
    }
  })
  .then((res) => {
    console.log(res.data);
    setBooks(res.data.books);
  })
  .catch((error) => {
    console.log(error);
  });
  }




  return { books, updateRating, handleAddBook, removeBook };
}