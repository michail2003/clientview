import { useState } from 'react';
import axios from 'axios';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function passingData() {
        localStorage.setItem('email', email);
        setEmail('');
    }

    async function login() {
        try {
            const res = await axios.post('http://localhost:5000/api/login', {
                email: email,
                password: password
            })
            alert(res.data.message);
            passingData();
            localStorage.setItem('token', res.data.token);
        } catch (error) {
           if (error.response) {
                alert(error.response.data.message);
           }
        }
    }
    return (
        <div>
            <h1>Login</h1>
            <input type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br />
            <br />
            <input type="password"
                value={password}
                placeholder="password"
                onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={login}>Login</button>
        </div>

    )
}

export default Login