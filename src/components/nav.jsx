import React from 'react'
import { Link } from 'react-router-dom'
const Nav = () => {
    return (
        <div className='flex justify-between p-4 bg-amber-700'>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/add-book">Add Book</Link>
            <Link to="/">Home</Link>
        </div>
    )
}

export default Nav