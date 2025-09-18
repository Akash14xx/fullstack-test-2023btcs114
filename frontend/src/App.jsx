import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import HeroSection from "./components/HeroSection";           
import HealthcareSections from "./components/HealthcareSections"; 
import FooterSection from "./components/FooterSection"; 
import Testimonials from './components/Testimonials';      
import Services from "./components/Services";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    
    <Router>
      <div className="flex flex-col min-h-screen">
        
        <Navbar />

       
        <Routes>
          
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <HealthcareSections /> 
                <Home />
              </>
            }
          />
          <Route path="/about" element={<About />} />
           <Route path="/services" element={<Services />} />
           <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        
        <FooterSection />

       
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </Router>
  );
}

export default App;
