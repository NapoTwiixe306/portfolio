import { About } from "./components/About";
import { CTA } from "./components/CTA";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-surface text-foreground">
      <div className="pointer-events-none absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(124,58,237,0.15),transparent_25%),radial-gradient(circle_at_90%_10%,rgba(34,211,238,0.15),transparent_25%),radial-gradient(circle_at_50%_60%,rgba(255,255,255,0.06),transparent_35%)] opacity-80 blur-3xl" />
      </div>
      <Navbar />
      <main className="relative space-y-6 pb-16">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
