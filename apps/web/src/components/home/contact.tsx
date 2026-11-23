import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail } from 'lucide-react';
import { useFormSubmission } from '@/hooks/use-form-submission';
import { pocketbaseClient } from '@/lib/pocketbase-client';

// Add your full profile URLs here to activate the social links.
const linkedinUrl = 'https://www.linkedin.com/in/berk-%C3%B6zar%C4%B1-1a401b176/';
const githubUrl = 'https://github.com/berkozari';

export function Contact() {
 const form = useFormSubmission({ submit: (_values, data) => pocketbaseClient.collection('contact_messages').create(data) });
 const socialLinks = [{ label: 'LinkedIn', url: linkedinUrl, Icon: Linkedin }, { label: 'GitHub', url: githubUrl, Icon: Github }];
 return <section className="section contact contact-reference" id="iletisim">
  <h2 className="contact-title">Contact</h2>
  <div className="contact-layout">
   <div className="contact-cards">
    {socialLinks.map(({ label, url, Icon }) => url ? <a className="contact-card" key={label} href={url} target="_blank" rel="noreferrer"><Icon size={30}/><strong>{label}</strong></a> : <div className="contact-card" key={label}><Icon size={30}/><strong>{label}</strong><span>Add your {label} profile URL</span></div>)}
    <a className="contact-card" href="mailto:b.ozari41@gmail.com"><Mail size={30}/><strong>b.ozari41@gmail.com</strong></a>
   </div>
   <form className="contact-form" onSubmit={form.onSubmit}>
    <input {...form.honeypotProps}/>
    <div className="form-top"><h3>How Can I <span>Help You?</span></h3></div>
    <div className="contact-fields"><div>
     <label htmlFor="contact-name"><span className="sr-only">Full Name</span><input id="contact-name" name="name" required maxLength={120} autoComplete="name" placeholder="Full Name"/></label>
     <label htmlFor="contact-email"><span className="sr-only">Email Address</span><input id="contact-email" name="email" required type="email" autoComplete="email" placeholder="Email Address"/></label>
     <label htmlFor="contact-subject"><span className="sr-only">Subject</span><input id="contact-subject" name="subject" maxLength={160} placeholder="Subject"/></label>
    </div><label htmlFor="contact-message"><span className="sr-only">Message</span><textarea id="contact-message" name="message" minLength={10} maxLength={5000} required rows={6} placeholder="Message"/></label></div>
    <p className="form-privacy">Your information is used only to respond to your message.</p>
    <button className="button primary" disabled={form.isSubmitting} type="submit">{form.isSubmitting ? 'Sending…' : 'Send message'}<ArrowUpRight size={18}/></button>
    <div aria-live="polite">{form.isSuccess && <p className="form-success"><CheckCircle2 size={19}/> Thank you! Your message has been saved.</p>}{form.isError && <p className="field-error">Your message could not be sent. Please try again.</p>}</div>
   </form>
  </div>
 </section>;
}
