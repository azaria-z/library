import { BrowserRouter as Router, Routes, Route,Link } from "react-router-dom";
import AddBook from '../Component/AddBook/AddBook';
import PopularBooks from '../Component/PopularBook/PopularBooks';
import BookList from '../Component/BookList/BookList';
import Home from '../Component/Home';
import useBooks  from '../Hooks/UseBooks'
import Layout from "../Layout";
import ShowBook from "../Component/ShowBooks";
import AllBooks from "../AllBooks";



// דף זה מכיל את כל הניתובים

export default function AppRoutes() {

  const { books, updateRating, removeBook,setBooks } = useBooks()
  
  return (
    <div>
      <Router>
        <Layout/>
        <Routes>
          {/* דף הבית */}
          <Route index element={<Home/>} />

          <Route path="/book">

              {/* דף שמציג את כל הספרים */}
              <Route index element={ <BookList  books={books} /> } />

              {/*הצגת כל ספר בנפרד */}
              <Route path=":id" element={<ShowBook books={books} updateRating={updateRating} removeBook={removeBook} /> } />

              {/*הצגת כל ספרים*/}
              <Route path="all" element={<AllBooks books={books} updateRating={updateRating} removeBook={removeBook}/> } />

          </Route>
          
          {/* הוספת ספרים */}
          <Route path="/add" element={<AddBook />}/>

          {/*הצגת הספרים הכי פופולארים*/}
          <Route path="/popular" element={<PopularBooks books={books}/>}/>

          <Route  path="*" element={<h1 style={{color:"white"}}>PAGE NOT FOUND</h1>}/>
        </Routes>
      </Router>

    </div>
    
  );
}
