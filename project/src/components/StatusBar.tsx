import { Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import { socialLinks } from '@/data/portfolio';

type StatusBarProps = { currentSection: string };

function formatIndiaTime(date: Date) {
  return new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(date);
}

export function StatusBar({ currentSection }: StatusBarProps) {
  const [time, setTime] = useState(() => formatIndiaTime(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatIndiaTime(new Date())), 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="statusbar">
      <div className="statusbar__section"><span className="availability-dot" /> <span>Available for select work</span><span className="statusbar__divider">/</span><span className="statusbar__current">{currentSection}</span></div>
      <div className="statusbar__location"><span>Based in Bengaluru, India</span><span className="statusbar__divider">/</span><span>Local time {time}</span></div>
      <div className="statusbar__socials">
        <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={13} /></a>
        <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={13} /></a>
        <a href={socialLinks.email} aria-label="Email"><Mail size={13} /></a>
      </div>
    </footer>
  );
}
