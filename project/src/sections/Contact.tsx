import { ArrowUpRight, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { useState } from 'react';
import { ContactForm } from '@/components/ContactForm';
import { SectionHeading } from '@/components/SectionHeading';
import { socialLinks } from '@/data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const email = 'shettymithal@gmail.com';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <SectionHeading number="06" label="CONTACT" title="Have something in mind? Let's build it." intro="I’m always interested in challenging engineering problems, AI-driven innovations, meaningful collaborations, and software development opportunities." />
      <div className="contact-grid"><div className="contact-cta" data-reveal><p className="contact-cta__label">Bengaluru, India / Start a conversation</p><a className="contact-email" href={socialLinks.email}>shettymithal<span>@</span>gmail.com <ArrowUpRight size={23} /></a><button className="copy-button" type="button" onClick={copyEmail}>{copied ? 'Copied to clipboard' : 'Copy email'} <Copy size={13} /></button><div className="contact-socials"><a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a><a href={socialLinks.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a><a href={socialLinks.email}><Mail size={15} /> Email</a></div></div><ContactForm /></div>
    </section>
  );
}
