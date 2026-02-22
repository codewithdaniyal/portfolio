import dynamic from 'next/dynamic';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';

// Lazy load below-fold sections for faster initial load
const About = dynamic(() => import('@/components/sections/About').then(m => ({ default: m.About })));
const Projects = dynamic(() => import('@/components/sections/Projects').then(m => ({ default: m.Projects })));
const Services = dynamic(() => import('@/components/sections/Services').then(m => ({ default: m.Services })));
const TechStack = dynamic(() => import('@/components/sections/TechStack').then(m => ({ default: m.TechStack })));
const Contact = dynamic(() => import('@/components/sections/Contact').then(m => ({ default: m.Contact })));

export default function Home() {
  return (
    <>
    {/* Accessibility: skip to content */ }
    < a
        href = "#hero"
  className = "sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-amber-500 focus:text-black focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
    >
    Skip to content
      </a>

      < CustomCursor />
      <Navbar />

      < main >
      <Hero />
      < About />
      <Projects />
      < Services />
      <TechStack />
      < Contact />
      </main>

      < Footer />
      </>
  );
}
