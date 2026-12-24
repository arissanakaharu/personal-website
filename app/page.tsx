import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top" className="relative overflow-x-clip">
        <Hero />

        <Skills />

        <Experience />

        <Projects />

        {/* Empty anchor stub: this section is built in a later step.
            Anchor offset comes from scroll-padding-top in globals.css. */}
        <section id="contact" aria-label="Contact" className="min-h-[40vh]" />
      </main>
    </>
  );
}
