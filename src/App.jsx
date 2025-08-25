
import './App.css'
// import AddBook from './Component/AddBook/AddBook';
// import PopularBooks from './Component/PopularBook.jsx/PopularBooks';
// import BookList from './Component/BookList';
// import useBooks from './hooks/useBooks';
// import useTopRatedBooks from './hooks/useTopRatedBooks';
// import { Route } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes'

function App() {

  // const { books, updateRating, handleAddBook, removeBook } = useBooks();
  // const topRatedBooks = useTopRatedBooks(books);


  return (
    <>
    {/* <h1 style={{color:"white"}}> Welcom to library</h1> */}
    {/* <PopularBooks PopularBooks={topRatedBooks} ></PopularBooks>
    <BookList  books={books} updateRating={updateRating} removeBook={removeBook} />
    <AddBook onAddBook={handleAddBook}/> */}
    <AppRoutes/>
    </>
    
  )
}

export default App
