import React, { useState } from 'react';
import { ExternalLink, Layers, ShieldAlert, Cpu, Database, Layout } from 'lucide-react';
import { Github } from './BrandIcons';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'fullstack', name: 'Full-Stack' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend & APIs' },
  ];

  const projects = [
    {
      title: 'Passport Management System',
      desc: 'An automated web-based application designed to streamline passport application workflows, including secure document verification, application tracking, and admin approvals.',
      tech: ['Spring Boot', 'MySQL', 'JDBC', 'HTML/CSS/JS', 'Bootstrap'],
      category: 'fullstack',
      github: 'https://github.com/amaladoss21',
      demo: '#',
      icon: ShieldAlert,
      gradient: 'from-violet-600 to-indigo-700',
    },
    {
      title: 'SoilNet Organic Carbon Predictor API',
      desc: 'Inspired by Hybrid Transformer-Based Frameworks. A REST API wrapper providing machine learning based prediction queries for large-scale soil organic carbon content estimation.',
      tech: ['Java', 'Spring Boot', 'REST API', 'MySQL', 'Python Flask'],
      category: 'backend',
      github: 'https://github.com/amaladoss21',
      demo: '#',
      icon: Cpu,
      gradient: 'from-emerald-500 to-teal-700',
    },
    {
      title: 'Food-Deli Dashboard UI',
      desc: 'A modern, high-performance web dashboard for online food delivery tracking, featuring real-time visual charts, responsive layouts, and modern visual design patterns.',
      tech: ['React.js', 'Tailwind CSS', 'Lucide Icons', 'HTML5/CSS3'],
      category: 'frontend',
      github: 'https://github.com/amaladoss21',
      demo: '#',
      icon: Layout,
      gradient: 'from-amber-500 to-orange-600',
    },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden border-t border-darkBorder/30 bg-slate-950/20">
      {/* Decorative Blur Spot */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] glow-spot-emerald opacity-20 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-accentViolet uppercase bg-accentViolet/10 px-3.5 py-1.5 rounded-full">
            My Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-white">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accentViolet to-accentEmerald mx-auto rounded-full"></div>
          <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
            A collection of applications demonstrating end-to-end full-stack capabilities, REST APIs, and front-end designs.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-md mx-auto mb-12 bg-slate-900/60 p-1 rounded-xl border border-darkBorder/30">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-200 ${
                filter === cat.id
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filteredProjects.map((project, idx) => {
            const IconComponent = project.icon;
            return (
              <div 
                key={idx}
                onClick={() => window.open(project.github, '_blank')}
                className="group flex flex-col bg-darkCard/30 border border-darkBorder/50 rounded-2xl overflow-hidden backdrop-blur-xs transition-all duration-300 hover:border-darkBorder shadow-2xl hover:-translate-y-1 cursor-pointer"
              >
                {/* Visual Thumbnail Gradient */}
                <div className={`h-48 w-full bg-gradient-to-br ${project.gradient} p-6 relative flex items-center justify-center overflow-hidden`}>
                  {/* Subtle Grid Backdrop */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:16px_16px] opacity-75"></div>
                  
                  {/* Floating Tech Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-slate-950/80 backdrop-blur-sm border border-white/10 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6 flex-1 flex flex-col items-start justify-between text-left space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold font-outfit text-white group-hover:text-accentEmerald transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed min-h-[72px]">
                      {project.desc}
                    </p>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t, idx) => (
                      <span 
                        key={idx}
                        className="text-[10px] font-bold tracking-wide uppercase px-2 py-1 rounded bg-slate-900 border border-darkBorder text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex items-center space-x-4 pt-4 border-t border-darkBorder/40 w-full justify-between">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center text-xs font-semibold uppercase text-gray-400 hover:text-white transition-colors duration-150"
                    >
                      <Github className="w-4 h-4 mr-1.5" />
                      Source
                    </a>
                    {project.demo !== '#' && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center text-xs font-semibold uppercase text-accentEmerald hover:text-white transition-colors duration-150"
                      >
                        <ExternalLink className="w-4 h-4 mr-1.5" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
