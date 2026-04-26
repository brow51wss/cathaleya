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

      {/* Floating Messenger button */}
      <a
        href="https://www.messenger.com/t/regielyn.ugay"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on Messenger"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 flex items-center justify-center rounded-full bg-[#0A7CFF] shadow-[0_4px_20px_rgba(10,124,255,0.45)] hover:bg-[#006AE0] hover:scale-110 transition-all duration-200"
      >
        <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
          <path d="M12 2C6.477 2 2 6.145 2 11.25c0 2.84 1.3 5.383 3.352 7.14V22l3.13-1.72C9.462 20.5 10.71 20.7 12 20.7c5.523 0 10-4.145 10-9.25S17.523 2 12 2zm1.056 12.458-2.539-2.708-4.955 2.708 5.45-5.791 2.602 2.708 4.892-2.708-5.45 5.791z" />
        </svg>
      </a>
    </>
  );
}
