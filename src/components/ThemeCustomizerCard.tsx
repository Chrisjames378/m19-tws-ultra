import React from 'react';
import { Palette, Check, Sparkles } from 'lucide-react';
import { useTheme, APP_THEMES, AppThemeId } from '../context/ThemeContext';

export const ThemeCustomizerCard: React.FC = () => {
  const { themeId, setThemeId, theme } = useTheme();

  return (
    <div className="flex flex-col gap-3 rounded-3xl bg-slate-900/80 border border-slate-800 p-4 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-xl ${theme.iconBg} flex items-center justify-center`}>
            <Palette className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-100">App Theme & Accent Color</h4>
            <p className="text-[10px] text-slate-400">Personalize neon accents, buttons, and visualizers</p>
          </div>
        </div>

        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${theme.badgeBg} ${theme.badgeBorder} ${theme.badgeText} border`}>
          {theme.name}
        </span>
      </div>

      {/* Swatches Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
        {(Object.keys(APP_THEMES) as AppThemeId[]).map((id) => {
          const item = APP_THEMES[id];
          const isSelected = themeId === id;
          return (
            <button
              key={id}
              onClick={() => setThemeId(id)}
              className={`p-2 rounded-2xl border flex flex-col items-center gap-1.5 transition relative ${
                isSelected
                  ? 'bg-slate-950 border-slate-700 shadow-md ring-2 ring-offset-2 ring-offset-slate-900'
                  : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 text-slate-400'
              }`}
              style={{
                borderColor: isSelected ? item.accent : undefined,
              }}
            >
              {/* Color Disc */}
              <div
                className="w-7 h-7 rounded-full shadow-inner flex items-center justify-center transition transform active:scale-90"
                style={{
                  backgroundColor: item.accent,
                  boxShadow: isSelected ? `0 0 12px ${item.accent}` : undefined,
                }}
              >
                {isSelected && <Check className="w-4 h-4 text-slate-950 stroke-[3]" />}
              </div>
              <span className="text-[10px] font-medium text-slate-200 text-center leading-tight truncate w-full">
                {item.name.split(' ')[1] || item.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
