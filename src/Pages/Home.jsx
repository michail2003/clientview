import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
    const [data, setData] = useState([]);
    async function fetchData() {
        try {
            const response = await axios.get('http://localhost:5000/librat', {
            })
            setData(response.data);
        } catch (error) {
            if (error.response) {
                console.log(error.response.data.message);
            }
        }
    }

    useEffect(() => {
        fetchData();
    }, []);
    return (
        <div className='flex flex-wrap justify-around m-10 gap-20'>
            {
                data.map(item => (
                    <div className="border-2 border-gray-300 bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-2xl p-6 w-2/5 flex flex-col items-center relative overflow-hidden">
                        <Link to={`/book/${item._id}`}>
                            
                            <h1 className="text-2xl font-semibold text-gray-800 mb-1">{item.title} ({item.year})</h1>
                            <h5 className="text-sm text-gray-500 mb-3">--{item.genre}--</h5>
                            <img
                                src={item.img}
                                alt="book cover"
                                width={300}
                                height={400}
                                className="rounded-xl object-cover mb-3"
                            />
                            <h2 className="text-lg font-medium text-gray-700">{item.author}</h2>
                            <h3 className="absolute bottom-2 left-4 text-sm text-gray-500">ISBN: {item.isbn}</h3>
                        </Link>
                    </div>
                ))
            }
        </div>
    )
}

export default Home