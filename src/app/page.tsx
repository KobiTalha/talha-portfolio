import About from "@/components/About";
import Contact from "@/components/Contact";
import Favourites from "@/components/Favourites";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Recognition from "@/components/Recognition";
import Skills from "@/components/Skills";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Recognition />
      <Favourites />
      <Contact />
    </>
  );
}
