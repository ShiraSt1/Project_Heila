import { useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const apiUrl = process.env.REACT_APP_API_URL;
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    
    async function handleSubmit(e) {
        e.preventDefault();
        if (email && password) {
            try {
                const res = await axios.post(`${apiUrl}/api/user/login`, { email, password });
                if (res && res.status === 200) {
                    localStorage.setItem("token", res.data.token);
                    navigate("/tasks");
                }
            } catch (err) {
                console.error(err);
            }
        } else {
            alert('Please fill in both email and password.');
        }
    };

    return (
            <div>
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input placeholder="email" onChange={e => setEmail(e.target.value)} />
            <input placeholder="password" type="password" onChange={e => setPassword(e.target.value)} />
            <button type="submit">Login</button>
        </form>
            <button onClick={() => navigate("/")}>Go To Register</button>
                
            </div>
    )
}

export default Login;