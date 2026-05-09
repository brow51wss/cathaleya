import Topbar from "@/components/Topbar";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Occasions from "@/components/Occasions";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MessengerFAB from "@/components/MessengerFAB";

export default function Home() {
  return (
    <>
      <Topbar />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Occasions />
        <About />
        <Gallery />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />

      <MessengerFAB />
    </>
  );
}
