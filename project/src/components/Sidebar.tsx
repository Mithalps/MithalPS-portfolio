import { BrainCircuit, BriefcaseBusiness, Code2, FileText, House, Mail, UserRound } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type NavItem = { id: string; label: string; icon: LucideIcon };

type SidebarProps = {
  activeSection: string;
  menuOpen: boolean;
  onNavigate: (id: string) => void;
};

const navItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'about', label: 'About', icon: UserRound },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'work', label: 'Work', icon: BriefcaseBusiness },
  { id: 'journey', label: 'Journey', icon: BrainCircuit },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export function Sidebar({ activeSection, menuOpen, onNavigate }: SidebarProps) {
  return (
    <>
      <aside className="sidebar" aria-label="Section navigation">
        <p className="sidebar__label">INDEX</p>
        <nav>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button className={activeSection === id ? 'nav-item nav-item--active' : 'nav-item'} type="button" key={id} onClick={() => onNavigate(id)} aria-label={label} aria-current={activeSection === id ? 'page' : undefined}>
              <Icon size={15} strokeWidth={1.5} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar__footer"><FileText size={13} /><span>© 26</span></div>
      </aside>
      <div className={menuOpen ? 'mobile-nav mobile-nav--open' : 'mobile-nav'}>
        <p className="sidebar__label">INDEX</p>
        <nav>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button className={activeSection === id ? 'mobile-nav__item mobile-nav__item--active' : 'mobile-nav__item'} type="button" key={id} onClick={() => onNavigate(id)}>
              <span>{String(navItems.findIndex((item) => item.id === id) + 1).padStart(2, '0')}</span>
              <Icon size={15} />
              {label}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
