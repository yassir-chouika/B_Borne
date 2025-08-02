import { Header } from "../components/Header/Header";
import { Hero } from "../components/Hero/Hero";
import { About } from "../components/Section/About";
import { Lore } from "../components/Section/Lore";
import { Characters } from "../components/Section/Characters";
import { Weapons } from "../components/Section/Weapons";
import { Gallery } from "../components/Section/Gallery";
import { CTA } from "../components/Section/CTA";
import { Footer } from "../components/Footer/Footer";

export const Home = () => {
  return (
    <div className=" text-e8e8e8 scroll-smooth">
      <Header />
      <main>
        <Hero />
        <About />
        <Lore />
        <Characters />
        <Weapons />
        <Gallery />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};
