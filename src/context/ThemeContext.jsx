import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();
export const ThemeProvider = ({ children }) => {
    const [themeMode, setThemeMode] = useState(
        () => localStorage.getItem("chatbot-theme") ?? ""
    );

    useEffect(() => {
        localStorage.setItem("chatbot-theme", themeMode);
    }, [themeMode]);

    const handleThemeChange = () => {
        setThemeMode(prev => (prev === "dark" ? "" : "dark"));
    };

    return (
        <ThemeContext.Provider value={{ themeMode, setThemeMode, handleThemeChange }}>
            {children}
        </ThemeContext.Provider>
    );
};