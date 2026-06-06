import React from 'react';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-darkBorder/40 bg-slate-950/40 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 text-center md:text-left">
        
        {/* Brand */}
        <div className="space-y-2">
          <a href="#" className="flex items-center justify-center md:justify-start space-x-2">
            <span className="bg-gradient-to-r from-accentViolet to-accentEmerald text-transparent bg-clip-text font-outfit text-xl font-extrabold tracking-tight">
              AMALADOSS P
            </span>
          </a>
          <p className="text-xs text-gray-500 font-medium">
            Java Full Stack & Frontend Developer
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          <a href="#about" className="text-xs text-gray-400 hover:text-white transition-colors duration-150">About</a>
          <a href="#projects" className="text-xs text-gray-400 hover:text-white transition-colors duration-150">Projects</a>
          <a href="#experience" className="text-xs text-gray-400 hover:text-white transition-colors duration-150">Experience</a>
          <a href="#certifications" className="text-xs text-gray-400 hover:text-white transition-colors duration-150">Certifications</a>
          <a href="#contact" className="text-xs text-gray-400 hover:text-white transition-colors duration-150">Contact</a>
        </div>

        {/* Socials & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com/amaladoss21" 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-500 hover:text-white transition-colors duration-150"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a 
              href="https://linkedin.com/in/Amaladoss" 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-500 hover:text-white transition-colors duration-150"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
            <a 
              href="mailto:amaldoss2144@gmail.com"
              className="text-gray-500 hover:text-white transition-colors duration-150"
            >
              <Mail className="w-4.5 h-4.5" />
            </a>
          </div>
          <p className="text-[10px] text-gray-600 font-medium">
            &copy; {currentYear} Amaladoss P. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
