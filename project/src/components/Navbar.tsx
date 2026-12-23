import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import type { Theme } from '@/hooks/useTheme';

type NavbarProps = {
  theme: Theme;
  onToggleTheme: () => void;
  menuOpen: boolean;
  onToggleMenu: () => void;
};

export function Navbar({ theme, onToggleTheme, menuOpen, onToggleMenu }: NavbarProps) {
  return (
    <header className="topbar">
      <button className="brand-mark" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
        <span className="brand-mark__shape" />
        <span className="brand-mark__shape brand-mark__shape--small" />
      </button>
      <p className="topbar__name">mithal p shetty <span>‹dev /›</span></p>
      <div className="topbar__actions">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <button className="menu-toggle" type="button" onClick={onToggleMenu} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>
    </header>
  );
}
