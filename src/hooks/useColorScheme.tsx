import { createContext, useContext, useState, useEffect } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import { AppSettings, AppLanguage, AppMode } from '@/types';
import { COLORS } from '@/constants';

interface ColorSchemeContextType {
  colorScheme: ColorSchemeName;
  isDark: boolean;
  settings: AppSettings;
  updateSettings: (settings: Partial<AppSettings>) => void;
  setLanguage: (language: AppLanguage) => void;
  setMode: (mode: AppMode) => void;
}

const defaultSettings: AppSettings = {
  mode: 'explore',
  language: 'es',
  unitSystem: 'metric',
  theme: 'system',
  notificationsEnabled: true,
  safetyAlertsEnabled: true,
};

const ColorSchemeContext = createContext<ColorSchemeContextType>({
  colorScheme: 'dark',
  isDark: true,
  settings: defaultSettings,
  updateSettings: () => {},
  setLanguage: () => {},
  setMode: () => {},
});

export function ColorSchemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = Appearance.getColorScheme();
  const [colorScheme, setColorScheme] = useState<ColorSchemeName>(systemColorScheme ?? 'dark');
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);

  useEffect(() => {
    if (settings.theme === 'system') {
      setColorScheme(systemColorScheme ?? 'dark');
    } else {
      setColorScheme(settings.theme);
    }
  }, [settings.theme, systemColorScheme]);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const setLanguage = (language: AppLanguage) => {
    setSettings((prev) => ({ ...prev, language }));
  };

  const setMode = (mode: AppMode) => {
    setSettings((prev) => ({ ...prev, mode }));
  };

  const isDark = colorScheme === 'dark';

  return (
    <ColorSchemeContext.Provider
      value={{
        colorScheme,
        isDark,
        settings,
        updateSettings,
        setLanguage,
        setMode,
      }}
    >
      {children}
    </ColorSchemeContext.Provider>
  );
}

export function useColorSchemeContext() {
  return useContext(ColorSchemeContext);
}
