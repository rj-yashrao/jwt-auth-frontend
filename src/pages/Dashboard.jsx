import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [message, setMessage] = useState("Loading protected data...");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem("token");
                // Send the token in the headers
                const res = await axios.get("http://localhost:3001/dashboard", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setMessage(res.data.message);
            } catch (err) {
                toast.error("Failed to fetch data");
                if (err.response && err.response.status === 401) {
                    logout(); // Auto logout if token is invalid
                }
            }
        };

        fetchData();
    }, [logout]);

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Dashboard</h1>
            <p><strong>User:</strong> {user?.username || "Unknown"}</p>
            <p><strong>Role:</strong> {user?.role}</p>
            <div style={{ background: '#f0f0f0', padding: '15px', marginTop: '20px' }}>
                <h3>Secret Message from Server:</h3>
                <p>{message}</p>
            </div>
            <button 
                onClick={logout} 
                style={{ marginTop: '20px', padding: '10px 20px', background: 'red', color: 'white', border: 'none' }}
            >
                Logout
            </button>
        </div>
    );
};

export default Dashboard;