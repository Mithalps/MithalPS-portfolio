import { ArrowUpRight } from 'lucide-react';
import { socialLinks } from '@/data/portfolio';

export function ContactForm() {
  return (
    <div className="contact-form-wrap" data-reveal>
      <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
        <label>Name<input type="text" name="name" placeholder="Your name" /></label>
        <label>Email<input type="email" name="email" placeholder="Email address" /></label>
        <label>Subject<input type="text" name="subject" placeholder="What would you like to build?" /></label>
        <label>Message<textarea name="message" rows={4} placeholder="A few words about the idea..." /></label>
        <div className="contact-form__footer"><span>Form preview — email is the best way to reach me.</span><a href={socialLinks.email}>Email directly <ArrowUpRight size={14} /></a></div>
      </form>
    </div>
  );
}
