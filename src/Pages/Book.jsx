import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Book = () => {
    const { id } = useParams();

    const [book, setBook] = useState();
    const [edit, setEdit] = useState('hidden');
    const [bookupdated, setBookupdated] = useState(false);

    const [title, setTitle] = useState('');
    const [year, setYear] = useState('');
    const [genre, setGenre] = useState('');
    const [img, setImg] = useState('');
    const [author, setAuthor] = useState('');
    const [isbn, setIsbn] = useState('');


    async function fetchBook() {
        try {
            const response = await axios.get(`http://localhost:5000/librat/book/${id}`);
            setBook(response.data);
            setTitle(response.data.title);
            setYear(response.data.year);
            setGenre(response.data.genre);
            setImg(response.data.img);
            setAuthor(response.data.author);
            setIsbn(response.data.isbn);
            setBookupdated(false);
        } catch (error) {
            if (error.response) {
                console.log(error.response.data.message);
            } else {
                console.log(error.message);
            }
        }
    }

    async function updateBook() {
        try {
            const response = await axios.put(`http://localhost:5000/librat/updatebook/${id}`,{
                title,
                year,
                genre,
                img,
                author,
                isbn
            });
            setBookupdated(true);
            alert(response.data.message);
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
            }, [id, bookupdated]);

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
                            </div>
                            <div className='relative text-center'>
                                <h5 className="text-sm text-gray-500 mb-3">--{book.genre}--</h5>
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





                            <div className={`absolute border-2 top-0 h-full border-gray-300 bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-2xl p-6 w-full flex flex-col items-center ${edit}`}>
                                <button onClick={() => {
                                    if (edit == 'hidden') { setEdit('block') }
                                    else {
                                        setEdit('hidden')
                                    }
                                }} className='absolute top-0 right-0 m-5 flex items-center cursor-pointer'><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width='3em' height='3em'><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83l3.75 3.75z" /></svg></button>
                                <div className='relative flex gap-2'>
                                    <input
                                        type="text"
                                        placeholder="Enter title"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className={` text-2xl font-semibold text-gray-800 text-center`}
                                        required
                                    />
                                    <input
                                        type="text"
                                        placeholder="Enter year"
                                        value={year}
                                        onChange={(e) => setYear(e.target.value)}
                                        className={` text-2xl font-semibold text-gray-800 text-center`}
                                        required
                                    />
                                </div>
                                <div className='relative text-center'>
                                    <input
                                        type="text"
                                        placeholder="Enter genre"
                                        value={genre}
                                        onChange={(e) => setGenre(e.target.value)}
                                        className={` text-sm font-semibold text-gray-500 text-center`}
                                        required
                                    />
                                </div>
                                <div className='relative'>
                                    <div className='w-full h-full bg-white/60 absolute'>
                                        <input
                                            type="text"
                                            placeholder="Enter image URL"
                                            value={img}
                                            onChange={(e) => setImg(e.target.value)}
                                            className={`w-full text-2xl font-semibold text-gray-800 text-center relative top-50`}
                                            required
                                        />
                                    </div>
                                    <img
                                        src={img}
                                        alt="book cover"
                                        width={300}
                                        height={400}
                                        className="rounded-xl object-cover mb-3"
                                    />
                                </div>

                                <input
                                    type="text"
                                    placeholder="Enter author"
                                    value={author}
                                    onChange={(e) => setAuthor(e.target.value)}
                                    className={`text-lg font-medium text-gray-700`}
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Enter ISBN"
                                    value={isbn}
                                    onChange={(e) => setIsbn(e.target.value)}
                                    className={`absolute bottom-2 left-4 text-sm text-gray-500`}
                                    required
                                />

                            </div>
                        </div>
                    ) : (
                        <img src="https://cdn.dribbble.com/userupload/21562760/file/original-0d799463f6b9ca7b2ca6acceee378b23.gif" alt="loading gif"
                            className='m-auto'
                        />
                    )
                    }
                    <button onClick={updateBook} className='m-10 bg-green-500 p-4 rounded-3xl cursor-pointer text-white text-2xl'>Apply Changes</button>

                </div>


            );
        };

        export default Book;
