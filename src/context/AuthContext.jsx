import { createContext, useState } from 'react';
import { jwtDecode } from "jwt-decode";
import { toast } from 'react-toastify';


// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const decoded = jwtDecode(token);
                // Check if token is expired
                if (decoded.exp * 1000 < Date.now()) {
                    localStorage.removeItem("token");
                    return null;
                }
                return decoded;
            } catch {
                localStorage.removeItem("token");
                return null;
            }
        }
        return null;
    });

    const login = (token, role) => {
        localStorage.setItem("token", token);
        const decoded = jwtDecode(token);
        setUser(decoded);
        toast.success(`Welcome back! Logged in as ${role}`);
    };

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
        toast.info("Logged out successfully");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};