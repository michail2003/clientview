import axios from 'axios'
import { useEffect, useState } from 'react'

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
        <div>
       {
        data.map(item => (
        <div className='border-2 border-amber-600'>
          <h2>{item.title}</h2>
          <p>{item.author}</p>
          <br />
          </div>
        ))
       }
        </div>
    )
}

export default Home