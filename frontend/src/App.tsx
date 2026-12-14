import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Projects } from "./sections/Projects";
import { Contact } from "./sections/Contact";

export default function App() {
  return (
    // reducedMotion="user": con "reducir movimiento" activo, Framer omite transformaciones y deja solo opacidad.
    <MotionConfig reducedMotion="user">
      <div className="sm:p-3 lg:p-5">
        <div className="mx-auto max-w-[1600px] bg-white sm:rounded-[2.5rem]">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
