import React from "react";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>


     <div className="min-h-screen  font-sans">
      <Navbar />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-whimsy" />
      <HomePage />
      <Footer/>
    </div>
    
    </>
   
  );
}
