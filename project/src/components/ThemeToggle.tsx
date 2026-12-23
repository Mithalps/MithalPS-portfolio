import { Moon, Sun } from 'lucide-react';
import type { Theme } from '@/hooks/useTheme';

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <button className="theme-toggle" type="button" onClick={onToggle} aria-label={`Switch to ${nextTheme} theme`}>
      <span className="theme-toggle__track">
        <span className="theme-toggle__thumb">{theme === 'dark' ? <Moon size={13} /> : <Sun size={13} />}</span>
      </span>
      <span className="theme-toggle__label">{theme === 'dark' ? 'Dark' : 'Light'}</span>
    </button>
  );
}
