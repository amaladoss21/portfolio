import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About & Skills', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-darkBg/80 backdrop-blur-md border-b border-darkBorder/50 py-4' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 group">
            <span className="bg-gradient-to-r from-accentViolet to-accentEmerald text-transparent bg-clip-text font-outfit text-2xl font-extrabold tracking-tight">
              AMALADOSS P
            </span>
            <span className="w-1.5 h-1.5 bg-accentEmerald rounded-full group-hover:scale-150 transition-all duration-300"></span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-400 hover:text-white font-medium text-sm transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-white uppercase bg-gradient-to-r from-accentViolet to-accentViolet/80 hover:from-accentViolet hover:to-accentEmerald border border-transparent rounded-full shadow-lg shadow-accentViolet/25 hover:shadow-accentEmerald/25 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Let's Talk
              <ArrowUpRight className="ml-1 w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-2 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`md:hidden fixed inset-0 top-[60px] z-40 bg-darkBg/95 backdrop-blur-lg transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      } border-t border-darkBorder/30`}>
        <div className="px-4 py-8 space-y-4 flex flex-col h-full items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-white text-lg font-semibold tracking-wide py-2 w-full text-center transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-48 text-center inline-flex items-center justify-center px-6 py-3 text-sm font-semibold tracking-wide text-white uppercase bg-gradient-to-r from-accentViolet to-accentEmerald rounded-full shadow-lg hover:shadow-accentEmerald/30 active:scale-95 transition-all duration-300"
          >
            Let's Talk
            <ArrowUpRight className="ml-1.5 w-4 h-4" />
          </a>
        </div>
      </div>
    </nav>
  );
}
