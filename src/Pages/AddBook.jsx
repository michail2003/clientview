import React from 'react'
import axios from 'axios';
import { useState } from 'react';

const AddBook = () => {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [year, setYear] = useState();
    const [genre, setGenre] = useState('');
    const [photoUrl, setPhotoUrl] = useState('');
    const [isbn, setIsbn] = useState();

    function cleanInputs() {
        setTitle('');
        setAuthor('');
        setYear('');
        setGenre('');
        setPhotoUrl('');
        setIsbn('');
    }

    function defaultphoto() {
        if (!photoUrl) {
            return "https://media.istockphoto.com/id/1222357475/vector/image-preview-icon-picture-placeholder-for-website-or-ui-ux-design-vector-illustration.jpg?s=612x612&w=0&k=20&c=KuCo-dRBYV7nz2gbk4J9w1WtTAgpTdznHu55W9FjimE="
        }
        return photoUrl
    }
    async function Add() {
        try {
            const res = await axios.post('http://localhost:5000/librat/postbook', {
                title: title,
                author: author,
                year: year,
                genre: genre,
                img: photoUrl,
                isbn: isbn
            })
            alert(res.data.message);
        } catch (error) {
            if (error.response) {
                alert(error.response.data.message);
            }
        }
    }
    return (
        <div className='flex mt-20 justify-around'>
            <div className='flex flex-col gap-4 p-4 border-2 border-black w-fit relative'>
                <h1 className='absolute -top-12 font-bold text-3xl'>Add a Book:</h1>
                <input type="text"
                    placeholder="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className='border-2 px-4 py-2 text-2xl'
                />
                <input type="text"
                    placeholder="author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className='border-2 px-4 py-2 text-2xl'
                />
                <input type="number"
                    placeholder="year of publication"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className='border-2 px-4 py-2 text-2xl'
                />
                <input type="text"
                    placeholder="genre"
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    className='border-2 px-4 py-2 text-2xl'
                />
                <input type="text"
                    placeholder="Enter photo URL"
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    className='border-2 px-4 py-2 text-2xl'
                />
                <input type="number"
                    placeholder="Enter book ISBN"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                    className='border-2 px-4 py-2 text-2xl'
                />
                <div className='flex justify-between mt-8'>
                    <button onClick={Add} className='border-2 rounded-xl px-2  text-2xl bg-green-600 text-white cursor-pointer'> Add Book</button>
                    <button onClick={cleanInputs} className='border-2 rounded-xl px-2  text-2xl bg-red-600 text-white cursor-pointer'> Clean Form</button>
                </div>
            </div>
            <div className="border-2 border-gray-300 bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-2xl p-6 w-2/5 flex flex-col items-center relative ">
                <h1 className='absolute -top-12 font-bold text-3xl'>Preview:</h1>
                <h1 className="text-2xl font-semibold text-gray-800 mb-1">{title||'Title'} ({year||'Year'})</h1>
                <h5 className="text-sm text-gray-500 mb-3">--{genre||'Genre'}--</h5>
                <img
                    src={defaultphoto()}
                    alt="book cover"
                    width={300}
                    height={400}
                    className="rounded-xl object-cover mb-3"
                />
                <h2 className="text-lg font-medium text-gray-700">{author||'Author'}</h2>
                <h3 className="absolute bottom-2 left-4 text-sm text-gray-500">ISBN: {isbn||'000000000'}</h3>
            </div>

        </div>
    )
}

export default AddBook