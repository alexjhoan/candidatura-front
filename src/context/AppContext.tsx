import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'es' | 'en';
type ThemeMode = 'light' | 'dark';

interface AppContextState {
  language: Language;
  theme: ThemeMode;
  progress: number;
  setLanguage: (lang: Language) => void;
  setTheme: (theme: ThemeMode) => void;
  setProgress: (progress: number) => void;
}

const defaultContext: AppContextState = {
  language: 'es',
  theme: 'light',
  progress: 50,
  setLanguage: () => {},
  setTheme: () => {},
  setProgress: () => {},
};

export const AppContext = createContext<AppContextState>(defaultContext);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('es');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [progress, setProgress] = useState<number>(50);

  return (
    <AppContext.Provider
      value={{
        language,
        theme,
        progress,
        setLanguage,
        setTheme,
        setProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
