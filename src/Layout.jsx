import React from 'react'
import Links from './routes/Links'
import { Outlet } from "react-router-dom";


//מסדר את המיבנה של האתר - מה יהיה בכל עמוד ומה משתנה
export default function Layout() {
  return (


    <div>
      <h1 style={{color: "white"}}>library</h1>
      <Links />
      <div className="page-content">
        <Outlet />
      </div>
    </div>
  )
}
