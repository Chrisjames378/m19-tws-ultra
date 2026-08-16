import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type AppThemeId = 'cyber-cyan' | 'neon-purple' | 'emerald-matrix' | 'sunset-amber' | 'crimson-ruby' | 'stealth-mono';

export interface AppThemeConfig {
  id: AppThemeId;
  name: string;
  accent: string;       // hex for canvas/svg
  accentHover: string;
  glowClass: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  btnPrimary: string;
  sliderAccent: string;
  iconBg: string;
  ringClass: string;
  gradientText: string;
}

export const APP_THEMES: Record<AppThemeId, AppThemeConfig> = {
  'cyber-cyan': {
    id: 'cyber-cyan',
    name: 'Cyber Cyan',
    accent: '#22d3ee',
    accentHover: '#06b6d4',
    glowClass: 'shadow-[0_0_20px_rgba(6,182,212,0.3)]',
    badgeBg: 'bg-cyan-950/80',
    badgeBorder: 'border-cyan-700/50',
    badgeText: 'text-cyan-300',
    btnPrimary: 'bg-cyan-500 hover:bg-cyan-400 text-slate-950',
    sliderAccent: 'accent-cyan-400',
    iconBg: 'bg-cyan-500/20 text-cyan-400',
    ringClass: 'focus:ring-cyan-400',
    gradientText: 'from-cyan-400 via-sky-300 to-indigo-400',
  },
  'neon-purple': {
    id: 'neon-purple',
    name: 'Neon Violet',
    accent: '#c084fc',
    accentHover: '#a855f7',
    glowClass: 'shadow-[0_0_20px_rgba(168,85,247,0.3)]',
    badgeBg: 'bg-purple-950/80',
    badgeBorder: 'border-purple-700/50',
    badgeText: 'text-purple-300',
    btnPrimary: 'bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold',
    sliderAccent: 'accent-purple-400',
    iconBg: 'bg-purple-500/20 text-purple-400',
    ringClass: 'focus:ring-purple-400',
    gradientText: 'from-purple-400 via-fuchsia-300 to-pink-400',
  },
  'emerald-matrix': {
    id: 'emerald-matrix',
    name: 'Matrix Emerald',
    accent: '#34d399',
    accentHover: '#10b981',
    glowClass: 'shadow-[0_0_20px_rgba(16,185,129,0.3)]',
    badgeBg: 'bg-emerald-950/80',
    badgeBorder: 'border-emerald-700/50',
    badgeText: 'text-emerald-300',
    btnPrimary: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold',
    sliderAccent: 'accent-emerald-400',
    iconBg: 'bg-emerald-500/20 text-emerald-400',
    ringClass: 'focus:ring-emerald-400',
    gradientText: 'from-emerald-400 via-teal-300 to-cyan-400',
  },
  'sunset-amber': {
    id: 'sunset-amber',
    name: 'Solar Amber',
    accent: '#fbbf24',
    accentHover: '#f59e0b',
    glowClass: 'shadow-[0_0_20px_rgba(245,158,11,0.3)]',
    badgeBg: 'bg-amber-950/80',
    badgeBorder: 'border-amber-700/50',
    badgeText: 'text-amber-300',
    btnPrimary: 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold',
    sliderAccent: 'accent-amber-400',
    iconBg: 'bg-amber-500/20 text-amber-400',
    ringClass: 'focus:ring-amber-400',
    gradientText: 'from-amber-400 via-orange-300 to-rose-400',
  },
  'crimson-ruby': {
    id: 'crimson-ruby',
    name: 'Hyper Ruby',
    accent: '#f87171',
    accentHover: '#ef4444',
    glowClass: 'shadow-[0_0_20px_rgba(239,68,68,0.3)]',
    badgeBg: 'bg-rose-950/80',
    badgeBorder: 'border-rose-700/50',
    badgeText: 'text-rose-300',
    btnPrimary: 'bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold',
    sliderAccent: 'accent-rose-400',
    iconBg: 'bg-rose-500/20 text-rose-400',
    ringClass: 'focus:ring-rose-400',
    gradientText: 'from-rose-400 via-pink-300 to-orange-400',
  },
  'stealth-mono': {
    id: 'stealth-mono',
    name: 'Stealth Titanium',
    accent: '#e2e8f0',
    accentHover: '#cbd5e1',
    glowClass: 'shadow-[0_0_20px_rgba(226,232,240,0.2)]',
    badgeBg: 'bg-slate-800/90',
    badgeBorder: 'border-slate-600/50',
    badgeText: 'text-slate-200',
    btnPrimary: 'bg-slate-100 hover:bg-white text-slate-950 font-bold',
    sliderAccent: 'accent-slate-200',
    iconBg: 'bg-slate-700 text-slate-200',
    ringClass: 'focus:ring-slate-300',
    gradientText: 'from-slate-100 via-slate-300 to-slate-400',
  },
};

export interface ThemeContextValue {
  themeId: AppThemeId;
  theme: AppThemeConfig;
  setThemeId: (id: AppThemeId) => void;
}

const THEME_STORAGE_KEY = 'm19_app_theme_id';

export const ThemeContext = createContext<ThemeContextValue>({
  themeId: 'cyber-cyan',
  theme: APP_THEMES['cyber-cyan'],
  setThemeId: () => {},
});

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [themeId, setThemeIdState] = useState<AppThemeId>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as AppThemeId;
      if (saved && APP_THEMES[saved]) return saved;
    } catch (_) {}
    return 'cyber-cyan';
  });

  const setThemeId = (id: AppThemeId) => {
    setThemeIdState(id);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, id);
    } catch (_) {}
  };

  const theme = APP_THEMES[themeId] || APP_THEMES['cyber-cyan'];

  return (
    <ThemeContext.Provider value={{ themeId, theme, setThemeId }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
