import React, { useState } from 'react';
import { Award, BookOpen, Layers, Terminal, Server, Layout, Database, Wrench, Code } from 'lucide-react';

export default function About() {
  const [activeTab, setActiveTab] = useState('all');

  const stats = [
    { label: 'B.E. CGPA', value: '7.56', desc: 'Computer Science & Eng.', icon: BookOpen, color: 'text-accentViolet' },
    { label: 'Certifications', value: '3+', desc: 'Full-Stack, Oracle, DevOps', icon: Award, color: 'text-accentEmerald' },
    { label: 'Internships', value: '1', desc: 'Front-End Development', icon: Layers, color: 'text-indigo-400' },
  ];

  const skillCategories = [
    { id: 'all', name: 'All Skills' },
    { id: 'languages', name: 'Languages' },
    { id: 'backend', name: 'Backend (Java)' },
    { id: 'frontend', name: 'Frontend (Web)' },
    { id: 'database', name: 'Database & Tools' },
  ];

  const skills = [
    // Languages
    { name: 'Java', level: 'Expert', category: 'languages', icon: Terminal, color: 'border-orange-500/20 text-orange-400' },
    { name: 'SQL', level: 'Advanced', category: 'languages', icon: Database, color: 'border-blue-500/20 text-blue-400' },
    { name: 'JavaScript', level: 'Advanced', category: 'languages', icon: Code, color: 'border-yellow-500/20 text-yellow-400' },
    { name: 'Python (Basics)', level: 'Beginner', category: 'languages', icon: Terminal, color: 'border-teal-500/20 text-teal-400' },
    
    // Backend
    { name: 'Spring Boot', level: 'Advanced', category: 'backend', icon: Server, color: 'border-emerald-500/20 text-emerald-400' },
    { name: 'Hibernate', level: 'Intermediate', category: 'backend', icon: Server, color: 'border-red-500/20 text-red-400' },
    { name: 'REST APIs', level: 'Advanced', category: 'backend', icon: Server, color: 'border-indigo-500/20 text-indigo-400' },
    { name: 'Servlets & JDBC', level: 'Advanced', category: 'backend', icon: Server, color: 'border-amber-500/20 text-amber-400' },
    
    // Frontend
    { name: 'React.js', level: 'Advanced', category: 'frontend', icon: Layout, color: 'border-cyan-500/20 text-cyan-400' },
    { name: 'HTML5 & CSS3', level: 'Expert', category: 'frontend', icon: Layout, color: 'border-orange-600/20 text-orange-500' },
    { name: 'Bootstrap', level: 'Advanced', category: 'frontend', icon: Layout, color: 'border-purple-500/20 text-purple-400' },
    { name: 'Responsive Design', level: 'Expert', category: 'frontend', icon: Layout, color: 'border-pink-500/20 text-pink-400' },
    
    // Database & Tools
    { name: 'MySQL', level: 'Advanced', category: 'database', icon: Database, color: 'border-blue-600/20 text-blue-500' },
    { name: 'Git & GitHub', level: 'Advanced', category: 'database', icon: Wrench, color: 'border-gray-500/20 text-gray-300' },
    { name: 'VS Code & Eclipse', level: 'Expert', category: 'database', icon: Wrench, color: 'border-indigo-600/20 text-indigo-500' },
    { name: 'OOP & Data Structures', level: 'Advanced', category: 'database', icon: Terminal, color: 'border-violet-500/20 text-violet-400' },
  ];

  const filteredSkills = activeTab === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeTab);

  return (
    <section id="about" className="py-24 relative overflow-hidden border-t border-darkBorder/30">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full glow-spot-violet opacity-30 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-accentEmerald uppercase bg-accentEmerald/10 px-3.5 py-1.5 rounded-full">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-white">
            Professional Overview & Skills
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accentViolet to-accentEmerald mx-auto rounded-full"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div 
                key={idx} 
                className="bg-darkCard/40 border border-darkBorder/60 p-6 rounded-2xl flex items-center space-x-4 backdrop-blur-sm shadow-xl hover:border-darkBorder transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`p-3.5 rounded-xl bg-slate-900 ${stat.color} border border-darkBorder/40`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-3xl font-extrabold font-outfit text-white leading-none">{stat.value}</p>
                  <p className="text-sm font-semibold text-gray-300 mt-1">{stat.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{stat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bio Paragraphs */}
        <div className="bg-darkCard/25 border border-darkBorder/40 p-8 rounded-3xl backdrop-blur-sm mb-16 text-left max-w-4xl mx-auto">
          <h3 className="text-xl font-bold font-outfit text-white mb-4">My Journey</h3>
          <p className="text-gray-400 leading-relaxed mb-4">
            I am a Computer Science Engineering graduate from University College of Engineering, Tindivanam (Anna University). Throughout my academic tenure, I developed a passion for full-stack software development. I completed comprehensive training in **Java Full Stack Development** at QSpiders/JSpiders, refining my abilities in building secure backend APIs and relational databases.
          </p>
          <p className="text-gray-400 leading-relaxed">
            During my internship at **The Mind IT**, I got hands-on experience designing responsive frontend interfaces and improving user experiences. I thrive on problem-solving, debugging complex codebases, and collaborating with cross-functional teams in agile workflows to ship high-quality products.
          </p>
        </div>

        {/* Skills Section */}
        <div className="space-y-8">
          <h3 className="text-xl sm:text-2xl font-bold font-outfit text-white text-center">
            Technical Competencies
          </h3>

          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto bg-slate-950/40 p-1.5 rounded-2xl border border-darkBorder/40">
            {skillCategories.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-accentViolet to-accentViolet/80 text-white shadow-md'
                    : 'text-gray-400 hover:text-white hover:bg-slate-900/60'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {filteredSkills.map((skill, idx) => {
              const Icon = skill.icon;
              return (
                <div 
                  key={idx}
                  className={`bg-darkCard/50 border border-darkBorder/40 hover:border-slate-700/80 p-4 rounded-xl flex items-center space-x-3 glow-effect backdrop-blur-xs transition-all duration-300`}
                >
                  <div className={`p-2.5 rounded-lg bg-slate-900 ${skill.color} border border-darkBorder/40`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white tracking-wide">{skill.name}</p>
                    <p className="text-xs text-gray-500">{skill.level}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
