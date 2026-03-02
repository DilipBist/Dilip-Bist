import { useEffect, useState } from "react";
import { LuSunMedium } from "react-icons/lu";
import { MdOutlineDarkMode } from "react-icons/md";
const ThemeToggle = () => {
   let currentTheme = localStorage.getItem("theme") || "light";
   const [theme, setTheme] = useState(currentTheme);

   useEffect(() => {
     document.documentElement.className = theme;
     currentTheme = localStorage.setItem("theme", theme);
   }, [theme]);

   const toggleTheme = () => {
     setTheme((prev) => (prev === "light" ? "dark" : "light"));
   };
  return (
    <>
      <button
        className="px-3 py-1 rounded-full border cursor-pointer shadow-[0px_0px_10px_3px_rgba(136,80,247,0.4)] button-bg text-white"
        onClick={toggleTheme}
      >
        {theme === "light" ? <MdOutlineDarkMode /> : <LuSunMedium />}
      </button>
    </>
  );
};

export default ThemeToggle;
