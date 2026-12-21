import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top" className="relative overflow-x-clip">
        <Hero />

        {/* Empty anchor stubs: these sections are built in later steps.
            Anchor offset comes from scroll-padding-top in globals.css. */}
        <section id="skills" aria-label="Skills" className="min-h-[40vh]" />
        <section
          id="experience"
          aria-label="Experience"
          className="min-h-[40vh]"
        />
        <section id="projects" aria-label="Projects" className="min-h-[40vh]" />
        <section id="contact" aria-label="Contact" className="min-h-[40vh]" />
      </main>
    </>
  );
}
