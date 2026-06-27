import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const Divider = () => (
  <div className="section-divider" />
);

const App = () => (
  <div>
    <Navbar />
    <Hero />
    <Divider />
    <Skills />
    <Divider />
    <Projects />
    <Divider />
    <Contact />
    <Footer />
  </div>
);

export default App;
