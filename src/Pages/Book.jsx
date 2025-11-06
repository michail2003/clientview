import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Book = () => {
    const { id } = useParams();
    const [book, setBook] = useState();
    const [edit, setEdit] = useState('hidden');
    const [title, setTitle] = useState('');
    const [year, setYear] = useState('');
    const [genre, setGenre] = useState('');


    async function fetchBook() {
        try {
            console.log("Fetching book with id:", id);
            const response = await axios.get(`http://localhost:5000/librat/book/${id}`);
            setBook(response.data);
            setTitle(response.data.title);
            setYear(response.data.year);
            setGenre(response.data.genre);
        } catch (error) {
            if (error.response) {
                console.log(error.response.data.message);
            } else {
                console.log(error.message);
            }
        }
    }

    useEffect(() => {
        fetchBook();
    }, [id]);

    return (
        <div>
            {book ? (
                <div className="border-2 border-gray-300 bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-2xl p-6 w-2/5 flex flex-col items-center relative  m-10">
                    <button onClick={() => {
                        if (edit == 'hidden') { setEdit('block') }
                        else {
                            setEdit('hidden')
                        }
                    }} className='absolute top-0 right-0 m-5 flex items-center cursor-pointer'><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width='3em' height='3em'><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83l3.75 3.75z" /></svg></button>
                    <div className='relative flex gap-2'>
                        <h1 className="text-2xl font-semibold text-gray-800 mb-1">{book.title} </h1>
                        <h1 className="text-2xl font-semibold text-gray-800 mb-1">({book.year})</h1>
                        <div className={`flex  ${edit} justify-between height-full w-full absolute top-0 -left-40`}>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className={`text-center text-2xl font-semibold text-gray-800  bg-amber-400`}
                                required
                            />
                            <input
                                type="text"
                                value={year}
                                onChange={(e) => setYear(e.target.value)}
                                className={`text-center text-2xl font-semibold text-gray-800  bg-blue-600`}
                                required
                            />
                        </div>

                    </div>
                    <div className='relative text-center'>
                        <h5 className="text-sm text-gray-500 mb-3">--{book.genre}--</h5>
                        <input
                            type="text"
                            value={genre}
                            onChange={(e) => setGenre(e.target.value)}
                            className={`absolute top-0 -left-18 text-center text-2xl font-semibold text-gray-800  bg-blue-600 ${edit}`}
                            required
                        />
                    </div>

                    <img
                        src={book.img}
                        alt="book cover"
                        width={300}
                        height={400}
                        className="rounded-xl object-cover mb-3"
                    />
                    <h2 className="text-lg font-medium text-gray-700">{book.author}</h2>
                    <h3 className="absolute bottom-2 left-4 text-sm text-gray-500">ISBN: {book.isbn}</h3>
                </div>
            ) : (
                <img src="https://cdn.dribbble.com/userupload/21562760/file/original-0d799463f6b9ca7b2ca6acceee378b23.gif" alt="loading gif"
                    className='m-auto'
                />
            )
            }
        </div>


    );
};

export default Book;
