import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Main pages
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Mission from "./components/Mission";
import Services from "./components/Services";
import Subscribe from "./components/Subscribe";
import Footer from "./components/Footer";
import ProductsServices from "./components/ProductsServices";

// Auth pages
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";

// Contact page
import Contact from "./components/Contact/Contact";

function App() {
  return (
    <Router>
      <div className="font-sans">
        {/* ===== Navbar (always visible) ===== */}
        <Navbar />

        {/* ===== Page Routes ===== */}
        <Routes>
          {/* === Landing Page === */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Mission />
                <Services />
                <Subscribe />
              </>
            }
          />

          {/* === Products & Services Page === */}
          <Route path="/products" element={<ProductsServices />} />

          {/* === Login Page === */}
          <Route path="/login" element={<Login />} />

          {/* === Signup Page === */}
          <Route path="/signup" element={<Signup />} />

          {/* === Contact Page === */}
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* ===== Footer (always visible) ===== */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
