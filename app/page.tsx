import Hero from "@/components/Hero";
import WorkList from "@/components/WorkList";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <WorkList />
      <Experience />
      <Contact />
    </>
  );
}
