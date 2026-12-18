import { createContext, useState } from "react";


export const AuthContext = createContext({
    isAuthenticated: false,
    login: (username: string, password: string) : boolean => false,
    logout: () => { }
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

    function login(username: string, password: string) : boolean {
        if(username === "admin" && password === "admin") {
            setIsAuthenticated(true);
            return true;
        }

        return false;
    }

    const logout = () => {
        setIsAuthenticated(false);
    }

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}