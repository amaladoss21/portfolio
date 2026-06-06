import React from 'react';
import { Mail, FileText, ArrowRight, Server, Code, Database } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Decorative Blur Spots */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full glow-spot-violet z-0"></div>
      <div className="absolute bottom-1/3 right-1/4 w-[350px] h-[350px] rounded-full glow-spot-emerald z-0"></div>
      
      {/* Mesh Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-45 pointer-events-none z-0"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Intro Text / CTA */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
          {/* Status Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-darkBorder backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accentEmerald opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accentEmerald"></span>
            </span>
            <span className="text-xs font-semibold tracking-wide uppercase text-accentEmerald">
              Available for Software Developer Opportunities
            </span>
          </div>

          {/* Headline */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-outfit text-white leading-tight">
              Crafting Scalable <br />
              <span className="bg-gradient-to-r from-accentViolet via-indigo-400 to-accentEmerald text-transparent bg-clip-text font-black drop-shadow-sm">
                Full-Stack Systems
              </span>
            </h1>
            <h2 className="text-xl sm:text-2xl font-medium font-outfit text-gray-400">
              Amaladoss P — Java Full Stack & Frontend Developer
            </h2>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed">
            Computer Science Graduate with hands-on expertise in **Java, Spring Boot, MySQL**, and **React.js**. 
            Certified full-stack developer skilled in developing end-to-end applications, secure REST APIs, and highly interactive user interfaces.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-accentViolet to-accentViolet/80 hover:from-accentViolet hover:to-accentEmerald border border-transparent rounded-xl shadow-lg hover:shadow-accentEmerald/20 transition-all duration-300 group"
            >
              Explore My Projects
              <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold tracking-wide text-gray-300 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-darkBorder hover:border-slate-600 rounded-xl transition-all duration-200"
            >
              Get In Touch
            </a>
          </div>

          {/* Social Profiles & Resume */}
          <div className="flex items-center gap-6 pt-4 border-t border-darkBorder/40 w-full sm:w-auto justify-start">
            <a
              href="https://github.com/amaladoss21"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200"
              title="GitHub Profile"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://linkedin.com/in/Amaladoss"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="mailto:amaldoss2144@gmail.com"
              className="text-gray-400 hover:text-white transition-colors duration-200"
              title="Send Email"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Abstract Tech Graphic on Right */}
        <div className="hidden lg:col-span-5 lg:flex justify-center">
          <div className="relative w-80 h-80 xl:w-96 xl:h-96 flex items-center justify-center animate-float">
            {/* Background glowing rings */}
            <div className="absolute inset-0 rounded-full border border-dashed border-accentViolet/25 animate-[spin_40s_linear_infinite]"></div>
            <div className="absolute inset-6 rounded-full border border-dashed border-accentEmerald/20 animate-[spin_20s_linear_infinite_reverse]"></div>
            <div className="absolute inset-16 rounded-full bg-gradient-to-br from-accentViolet/5 to-accentEmerald/5 backdrop-blur-2xl border border-darkBorder/80"></div>
            
            {/* Tech Nodes */}
            <div className="absolute -top-4 left-1/3 bg-slate-900 border border-darkBorder px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2">
              <Code className="w-5 h-5 text-accentEmerald" />
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Frontend</p>
                <p className="text-xs font-semibold text-white">React & JavaScript</p>
              </div>
            </div>

            <div className="absolute bottom-6 -left-6 bg-slate-900 border border-darkBorder px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2">
              <Server className="w-5 h-5 text-accentViolet" />
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Backend</p>
                <p className="text-xs font-semibold text-white">Java & Spring Boot</p>
              </div>
            </div>

            <div className="absolute bottom-1/3 -right-6 bg-slate-900 border border-darkBorder px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-400" />
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Database</p>
                <p className="text-xs font-semibold text-white">SQL & MySQL</p>
              </div>
            </div>

            {/* Central Avatar Mock or Initials */}
            <div className="absolute w-28 h-28 rounded-full bg-slate-950 border-2 border-darkBorder/60 flex items-center justify-center shadow-2xl overflow-hidden group">
              <span className="text-3xl font-extrabold font-outfit bg-gradient-to-r from-accentViolet to-accentEmerald text-transparent bg-clip-text">AP</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
