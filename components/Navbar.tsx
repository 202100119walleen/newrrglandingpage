"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Featured Listings", href: "#listings" },
    { name: "Why Us", href: "#why-choose-us" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-dark-950 shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-neon-500/20 py-4" : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            href="#"
            className={`text-2xl font-bold tracking-tighter ${isScrolled ? "text-white" : "text-white"
              }`}
          >
            RESOLUTION REALTY GROUP<span className="text-neon-500">.</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium hover:text-neon-500 transition-colors ${isScrolled ? "text-white" : "text-white"
                  }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#contact"
              className="bg-neon-500 hover:bg-neon-600 text-white px-6 py-2 rounded-sm font-medium transition-all transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`${isScrolled ? "text-white" : "text-white"}`}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-dark-950 border-b border-neon-500/20 transition-all duration-300 ${isMobileMenuOpen ? "opacity-100 py-4" : "opacity-0 h-0 overflow-hidden"
          }`}
      >
        <div className="flex flex-col px-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white font-medium hover:text-neon-500"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            className="bg-neon-500 text-white px-4 py-3 text-center rounded-sm font-medium"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
