import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { Hero } from '@/components/home/hero';
import { Resume } from '@/components/home/resume';
import { Portfolio } from '@/components/home/portfolio';
import { Contact } from '@/components/home/contact';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'Berk Özarı - Senior Full Stack Developer', description: 'Explore Berk Özarı’s portfolio, experience and projects.', image: 'https://horizons-cdn.hostinger.com/2a12abb5-0c9f-4b6f-8e46-132a69039cd4/82130adb81c77483d371e2c4cdb4b3fc.jpg', jsonLd: [{ '@context': 'https://schema.org', '@type': 'Person', name: 'Berk Özarı' }] }); }
export default function HomePage() { return <main><Hero /><Resume /><Portfolio /><div className="contact-wrap"><Contact /></div></main>; }
