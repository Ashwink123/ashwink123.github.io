import Nav from "./componets/Nav";
import Hero from "./componets/Hero";
import About from "./componets/About";
import Projects from "./componets/Projects";
import Contact from "./componets/Contact";
import Footer from "./componets/Footer";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";

function App() {
  const location = useLocation();
  return (
    <>
      <Nav />
      <Routes location={location} key={location.pathname}>
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route index element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
