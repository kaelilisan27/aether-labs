import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import Capabilities from '@/components/Capabilities';
import SelectedWork from '@/components/SelectedWork';
import ScrollStory from '@/components/ScrollStory';
import Experiments from '@/components/Experiments';
import Dashboard from '@/components/Dashboard';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground relative selection:bg-accent-blue/30 selection:text-white">
      <CustomCursor />
      <Navbar />
      <Hero />

      <Reveal variant="fade"><Intro /></Reveal>
      <Reveal variant="up"><Capabilities /></Reveal>
      <Reveal variant="mask"><SelectedWork /></Reveal>
      <ScrollStory />
      <Reveal variant="scale"><Experiments /></Reveal>
      <Reveal variant="up"><Dashboard /></Reveal>
      <Reveal variant="fade"><Contact /></Reveal>

      <Footer />
    </main>
  );
}
