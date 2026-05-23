import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

function RouteShell({ children }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.key]);

  return (
    <main key={location.key} className="route-shell">
      <style>{`
        html { scroll-behavior: smooth; }
        .route-shell {
          animation: routeIn .55s cubic-bezier(.22,1,.36,1) both;
        }
        @keyframes routeIn {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      {children}
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar/>

      <RouteShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </RouteShell>

      <Footer />
    </BrowserRouter>
  );
}

export default App;