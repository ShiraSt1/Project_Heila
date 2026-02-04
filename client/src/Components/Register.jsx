import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const Register = () => {
    const apiURL = process.env.REACT_APP_API_URL;
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        if (email && password) {
            try {
                const res = await axios.post(`${apiURL}/api/user/register`, { email, password });
                if (res && res.status === 201) {
                    console.log("Registering user with email:", email);
                    alert('Registration successful! Please log in.');
                    navigate("/login");
                }
            } catch (err) {
                console.error(err);
            }
        } else {
            alert('Please fill in both email and password.');
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <h2>Register</h2>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />
                <button type="submit">
                    {loading ? "Creating account..." : "Register"}
                </button>
            </form>
            <button onClick={() => navigate("/login")}>Go to Login</button>
        </div>
    )
}
export default Register;