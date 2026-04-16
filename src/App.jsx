import { useRef } from "react";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Experience from "./Components/Experience/Experience";
import Projects from "./Components/Projects/Projects";
import Footer from "./Components/Footer/Footer";

function App() {
  const footerRef = useRef(null);
  return (
    <div className="bg-linear-to-r from-purple-500 to-pink-500 h-auto w-full overflow-hidden">
      <Navbar />
      <Home footerRef={footerRef} />
      <About />
      <Experience />
      <Projects />
      <Footer footerRef={footerRef} />
    </div>
  );
}

export default App;
