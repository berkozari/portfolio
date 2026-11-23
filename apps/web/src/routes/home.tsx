import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { Hero } from '@/components/home/hero';
import { Resume } from '@/components/home/resume';
import { Portfolio } from '@/components/home/portfolio';
import { Contact } from '@/components/home/contact';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'Berk Özarı - Senior Full Stack Developer', description: 'Explore Berk Özarı’s portfolio, experience and projects.', image: 'https://lmpixels.com/wp/breezycv-wp-lin/demo7-dark/wp-content/uploads/sites/17/2020/10/cesar-rincon-e1582792394202-1.jpg', jsonLd: [{ '@context': 'https://schema.org', '@type': 'Person', name: 'Berk Özarı' }] }); }
export default function HomePage() { return <main><Hero/><Resume/><Portfolio/><div className="contact-wrap"><Contact/></div></main>; }
