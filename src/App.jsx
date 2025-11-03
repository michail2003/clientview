import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Login from './Pages/Login.jsx'
import Register from './Pages/Register.jsx'
import Nav from './components/nav.jsx'
import Home from './Pages/Home.jsx'
import AddBook from './Pages/AddBook.jsx'



function App() {
  

  return (
    <>
      <Nav />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />
          <Route path="/add-book" element={<AddBook />} />
        </Routes>
    </>
  )
}

export default App
