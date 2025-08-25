import React from "react";
import { NavLink,Outlet } from "react-router-dom";
import { Home, BookOpen, PlusCircle, Star } from "lucide-react";
import "./Links.css";  // ייבוא קובץ העיצוב



// הצגת כל הלימקים בראש האתר

export default function Links() {



  return (
    <nav className="nav-bar">
      <ul className="nav-list">
        <li>
          {/*NavLink- מאפשר להכניס בו עיצוב */}
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <Home size={20} />
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/book" className={({ isActive }) =>   isActive ? "nav-link active" : "nav-link" }>  
            <BookOpen size={20} />
            BookList
          </NavLink>
        </li>
        <li>
          <NavLink  to="/add"  className={({ isActive }) =>    isActive ? "nav-link active" : "nav-link"  }>
            <PlusCircle size={20} />
            AddBook
          </NavLink>
        </li>
        <li>
          <NavLink  to="/popular"  className={({ isActive }) =>    isActive ? "nav-link active" : "nav-link"  }>
            <Star size={20} />
            PopularBooks
          </NavLink>
        </li>
      </ul>
      {/* <Outlet/> */}
    </nav>
  );
}
