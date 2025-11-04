import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'neon-dark' | 'minimal' | 'professional' | 'creative';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return (saved as Theme) || 'neon-dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-minimal', 'theme-professional', 'theme-creative');
    
    if (theme !== 'neon-dark') {
      root.classList.add(`theme-${theme}`);
    }
    
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
