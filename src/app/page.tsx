import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Activities from "@/components/sections/Activities";
import Contact from "@/components/sections/Contact";
import HelixExperience from "@/components/helix/HelixExperience";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <HelixExperience />
      <Skills />
      <Activities />
      <Contact />
    </main>
  );
}
