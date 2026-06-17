import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import QuickStats from "./components/QuickStats";
import About from "./components/About";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-[#020617] text-white overflow-x-hidden">

      <Navbar />

      <Hero />

      <QuickStats />

      <About />

      <Journey />

      <Skills />

      <Experience />

      <Certifications />

      <Contact />

      <Footer />

    </div>
  );
}

export default App;