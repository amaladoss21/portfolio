import React from 'react';
import { Award, CheckCircle, Database, Server, Terminal, Cloud, ShieldCheck } from 'lucide-react';

export default function Certifications() {
  const certs = [
    {
      title: 'Java Full Stack Developer Certification',
      issuer: 'QSpiders/JSpiders Training Institute, Chennai',
      date: 'Completed May 2026',
      desc: 'Comprehensive, intensive training in end-to-end full stack development, database designs, and API frameworks.',
      skills: [
        { name: 'Core & Adv. Java', icon: Terminal },
        { name: 'Spring Boot', icon: Server },
        { name: 'MySQL & SQL', icon: Database },
      ],
      color: 'from-violet-600 to-indigo-700 shadow-accentViolet/20',
      badge: 'Java Full-Stack',
    },
    {
      title: 'Oracle Cloud Service Management',
      issuer: 'Oracle University',
      date: 'Certified',
      desc: 'Expertise in provisioning Cloud Services, managing SaaS/PaaS applications, resource orchestration, and billing management.',
      skills: [
        { name: 'Cloud Infrastructure', icon: Cloud },
        { name: 'SaaS Management', icon: ShieldCheck },
      ],
      color: 'from-blue-600 to-cyan-700 shadow-blue-500/20',
      badge: 'Cloud',
    },
    {
      title: 'Infosys Springboard — DevOps Professional',
      issuer: 'Infosys Springboard',
      date: 'Completed',
      desc: 'Understanding DevOps methodologies, continuous integration / continuous deployment (CI/CD) pipelines, and containerization.',
      skills: [
        { name: 'CI/CD Pipelines', icon: Server },
        { name: 'DevOps Basics', icon: Terminal },
      ],
      color: 'from-emerald-500 to-teal-700 shadow-emerald-500/20',
      badge: 'DevOps',
    },
  ];

  return (
    <section id="certifications" className="py-24 relative overflow-hidden border-t border-darkBorder/30 bg-slate-950/20">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] glow-spot-violet opacity-25 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-accentViolet uppercase bg-accentViolet/10 px-3.5 py-1.5 rounded-full">
            Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-white">
            Professional Certifications
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accentViolet to-accentEmerald mx-auto rounded-full"></div>
          <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
            Verifiable certifications validating my capabilities in full-stack engineering, cloud architecture, and DevOps.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certs.map((cert, idx) => (
            <div 
              key={idx}
              className="group relative flex flex-col bg-darkCard/40 border border-darkBorder/60 rounded-2xl p-6 backdrop-blur-sm shadow-xl hover:border-darkBorder transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Badge Overlay */}
              <div className="absolute top-4 right-4 bg-slate-950/80 border border-darkBorder text-gray-300 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
                {cert.badge}
              </div>

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <Award className="w-6 h-6 text-white" />
              </div>

              {/* Title & Issuer */}
              <div className="text-left space-y-2 flex-1">
                <span className="text-[10px] font-bold tracking-wide uppercase text-accentEmerald">{cert.date}</span>
                <h3 className="text-lg font-bold font-outfit text-white tracking-wide group-hover:text-accentViolet transition-colors duration-200">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-500 font-semibold">{cert.issuer}</p>
                <p className="text-sm text-gray-400 leading-relaxed pt-2">
                  {cert.desc}
                </p>

                {/* Cover Skills Icons & Labels */}
                <div className="pt-4 border-t border-darkBorder/40 mt-4">
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-2">Core Skills Covered</p>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, sIdx) => {
                      const SkillIcon = skill.icon;
                      return (
                        <span 
                          key={sIdx}
                          className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-950 border border-darkBorder text-gray-300"
                        >
                          <SkillIcon className="w-3.5 h-3.5 mr-1.5 text-accentEmerald" />
                          {skill.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
