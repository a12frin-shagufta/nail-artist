import React from "react";
import HomeHero from "../components/HomeHero";
import About from "../components/About";
import Performance from "../components/Performance";

export default function HomePage() {
  return (
    <>

  
    <main className="relative overflow-x-hidden pt-20">
      {/* background layers? keep them pointer-events-none if you add */}
      <section id="home" className="scroll-mt-28 md:scroll-mt-32">
        <HomeHero />
      </section>

      <section id="about" className="scroll-mt-28 md:scroll-mt-32">
        <About />
      </section>

      
    </main>
      </>
  );
}
