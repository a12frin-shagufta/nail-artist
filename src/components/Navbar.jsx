import React, { useEffect, useState } from "react";
import { FiHome, FiUser, FiCalendar, FiMail, FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const link = "text-[#777777] hover:text-[#ff9bc9] transition-all duration-300 hover:scale-105";

  const navLinks = [
    { href: "#home", label: "Home", icon: <FiHome /> },
    { href: "#about", label: "Services", icon: <FiUser /> },
    { href: "#booking", label: "Booking", icon: <FiCalendar /> },
    { href: "#contact", label: "Contact", icon: <FiMail /> },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-[#ffd6e7]/50 shadow-[0_4px_30px_rgba(255,155,201,0.15)] py-3"
            : "bg-gradient-to-b from-white/60 to-transparent backdrop-blur-sm border-b border-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#home" 
            className="group flex items-center gap-2 text-lg font-light tracking-wide"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#ffb8d9] to-[#ff9bc9] rounded-full blur opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
              <div className="relative w-10 h-10 rounded-full bg-gradient-to-r from-[#ffd6e7] to-[#e8f7ff] flex items-center justify-center text-[#ff9bc9] font-medium">
                PN
              </div>
            </div>
            <span className="text-[#5a5a5a] group-hover:text-[#ff9bc9] transition-colors duration-300">
           pearl nail

            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gradient-to-r hover:from-[#ffd6e7] hover:to-[#e8f7ff] transition-all duration-300 group"
              >
                <span className="text-[#ff9bc9] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.icon}
                </span>
                <span className={link}>{item.label}</span>
              </a>
            ))}
            <a
              href="#booking"
              className="ml-4 px-6 py-2.5 bg-gradient-to-r from-[#ffb8d9] to-[#ff9bc9] text-white rounded-full hover:from-[#ffa5cc] hover:to-[#ff88bc] transition-all duration-300 shadow-md hover:shadow-lg font-medium"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-r from-[#ffd6e7] to-[#e8f7ff] text-[#ff9bc9] hover:from-[#ffb8d9] hover:to-[#ff9bc9] hover:text-white transition-all duration-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-screen w-80 bg-white/95 backdrop-blur-xl z-40 transform transition-transform duration-500 ease-in-out ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full pt-24 px-8">
          <div className="mb-10">
            <h3 className="text-2xl font-light text-[#5a5a5a] mb-2">
              Pearl Nail Artistry
            </h3>
            <p className="text-[#777777] text-sm">
              Premium nail services & custom designs
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center gap-4 px-6 py-4 rounded-2xl hover:bg-gradient-to-r hover:from-[#ffd6e7] hover:to-[#e8f7ff] transition-all duration-300 group"
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#ffd6e7] to-[#e8f7ff] flex items-center justify-center text-[#ff9bc9] group-hover:from-[#ffb8d9] group-hover:to-[#ff9bc9] group-hover:text-white transition-all duration-300">
                  {item.icon}
                </div>
                <span className="text-lg text-[#5a5a5a] group-hover:text-[#ff9bc9] transition-colors duration-300">
                  {item.label}
                </span>
              </a>
            ))}
          </div>

          <div className="mt-auto mb-10">
            <a
              href="#booking"
              className="w-full px-8 py-4 bg-gradient-to-r from-[#ffb8d9] to-[#ff9bc9] text-white rounded-2xl hover:from-[#ffa5cc] hover:to-[#ff88bc] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 text-lg font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              <FiCalendar />
              Book Appointment
            </a>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}