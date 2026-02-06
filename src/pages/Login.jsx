import { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleRegister = async () => {
        try {
            // Defaulting to 'user' role for quick testing
            await axios.post("http://localhost:3001/register", { username, password, role: 'user' });
            toast.success("Registration successful! Now login.");
        } catch (err) {
            toast.error(err.response?.data?.error || "Registration failed");
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:3001/login", { username, password });
            login(res.data.token, res.data.role); // Update Context
            navigate("/dashboard"); // Redirect to protected page
        } catch (err) {
            toast.error(err.response?.data?.error || "Login failed");
        }
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '400px', margin: 'auto' }}>
            <h2>Login / Register</h2>
            <form onSubmit={handleLogin}>
                <div style={{ marginBottom: '1rem' }}>
                    <input 
                        type="text" 
                        placeholder="Username" 
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                    <input 
                        type="password" 
                        placeholder="Password" 
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
                    Login
                </button>
                <button 
                    type="button" 
                    onClick={handleRegister}
                    style={{ padding: '10px 20px', marginLeft: '10px', cursor: 'pointer' }}
                >
                    Register
                </button>
            </form>
        </div>
    );
};

export default Login;