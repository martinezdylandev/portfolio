import { ReactNode, useEffect, useState } from "react";
import { ThemeContextType, ThemeMode } from "../theme-context/data/themeContextData";
import { themeContext } from "../theme-context/themeContext";

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
   const [theme, setTheme] = useState<ThemeMode>(() => {
      if (typeof window === "undefined") return "light";

      const savedTheme = localStorage.getItem("theme") as ThemeMode;
      if (savedTheme === "light" || savedTheme === "dark") return savedTheme;

      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
         return "dark";
      }

      return "light";
   });

   useEffect(() => {
      if (typeof window !== "undefined") {
         document.documentElement.setAttribute("data-theme", theme);
         localStorage.setItem("theme", theme);
      }
   }, [theme]);

   const toggleTheme = () => {
      const newTheme = theme === "light" ? "dark" : "light";

      const applyTheme = () => {
         document.documentElement.setAttribute("data-theme", newTheme);
         localStorage.setItem("theme", newTheme);
         setTheme(newTheme);
      };

      if (typeof document !== "undefined" && "startViewTransition" in document) {
         document.startViewTransition(applyTheme);
      } else {
         applyTheme();
      }
   };

   const contextValue: ThemeContextType = {
      theme,
      toggleTheme,
   };

   return <themeContext.Provider value={contextValue}>{children}</themeContext.Provider>;
};
