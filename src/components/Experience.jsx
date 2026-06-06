import React from 'react';
import { Calendar, Briefcase, GraduationCap, Award, MapPin } from 'lucide-react';

export default function Experience() {
  const timelineData = [
    {
      type: 'training',
      title: 'Java Full Stack Developer Certification',
      sub: 'QSpiders/JSpiders Training Institute — Chennai, India',
      date: 'Completed May 2026',
      details: [
        'Intensive full-time training covering Core Java, Advanced Java, Hibernate, and Spring Boot.',
        'Hands-on expertise in RDBMS, SQL query tuning, and schema designing using MySQL.',
        'Built full-stack applications with React.js client UI interfaces interacting with secure Spring Boot REST APIs.',
      ],
      icon: Award,
      color: 'bg-accentViolet border-accentViolet/50 text-accentViolet',
    },
    {
      type: 'internship',
      title: 'Front-End Developer Intern',
      sub: 'The Mind IT — Trichy, Tamil Nadu',
      date: 'June 2024 — July 2024',
      location: 'Trichy, TN',
      details: [
        'Developed highly responsive and cross-browser compatible interfaces using HTML5, CSS3, and JavaScript.',
        'Optimized UI loading speed and structured stylesheet efficiencies in collaboration with visual designers.',
        'Created reusable UI components to boost visual design systems and maintenance workflows.',
        'Identified and resolved styling errors and layout alignment flaws complying with UI/UX benchmarks.',
      ],
      icon: Briefcase,
      color: 'bg-accentEmerald border-accentEmerald/50 text-accentEmerald',
    },
    {
      type: 'education',
      title: 'Bachelor of Engineering — Computer Science & Eng.',
      sub: 'University College of Engineering, Tindivanam (Anna University)',
      date: '2021 — 2025',
      location: 'Tindivanam, India',
      details: [
        'Completed major course works in Data Structures, OOP, SQL Databases, SDLC processes, and MVC Architectures.',
        'Achieved a final CGPA of 7.56.',
        'Participated in coding events and built academic projects using Java and web technologies.',
      ],
      icon: GraduationCap,
      color: 'bg-indigo-500 border-indigo-500/50 text-indigo-400',
    },
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden border-t border-darkBorder/30">
      {/* Decorative Blob */}
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] glow-spot-violet opacity-10 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold tracking-widest text-accentEmerald uppercase bg-accentEmerald/10 px-3.5 py-1.5 rounded-full">
            Timeline
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-white">
            Experience & Education
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accentViolet to-accentEmerald mx-auto rounded-full"></div>
          <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
            A chronological look at my professional training, software engineering internships, and academic education.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto pl-6 sm:pl-0">
          {/* Central Line */}
          <div className="absolute left-[29px] sm:left-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-accentViolet/50 via-indigo-500/50 to-accentEmerald/30 transform sm:-translate-x-1/2"></div>

          {timelineData.map((item, idx) => {
            const Icon = item.icon;
            const isEven = idx % 2 === 0;

            return (
              <div 
                key={idx}
                className="relative mb-16 last:mb-0 flex flex-col sm:flex-row items-stretch sm:justify-between w-full"
              >
                {/* Visual Icon Node on Timeline */}
                <div className="absolute left-[-2px] sm:left-1/2 top-4 w-[60px] h-[60px] transform sm:-translate-x-1/2 z-20 flex items-center justify-center">
                  <div className={`w-10 h-10 rounded-full bg-slate-950 border-2 flex items-center justify-center shadow-lg ${item.color.split(' ')[1]}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                {/* Timeline Card */}
                <div className={`w-full sm:w-[45%] flex flex-col items-start ${
                  isEven ? 'sm:order-1 text-left sm:pl-0 pl-10' : 'sm:order-2 text-left sm:pl-0 pl-10 sm:ml-auto'
                }`}>
                  <div className="bg-darkCard/40 border border-darkBorder/60 hover:border-darkBorder/90 p-6 rounded-2xl backdrop-blur-sm shadow-xl hover:-translate-y-1 transition-all duration-300 w-full">
                    {/* Date badge */}
                    <div className="flex items-center space-x-1.5 text-accentEmerald text-xs font-semibold uppercase tracking-wider mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                    </div>

                    <h3 className="text-lg font-bold font-outfit text-white tracking-wide">
                      {item.title}
                    </h3>
                    
                    <p className="text-xs font-semibold text-gray-400 mt-1 flex items-center">
                      {item.sub}
                      {item.location && (
                        <span className="inline-flex items-center ml-2 text-gray-500">
                          <MapPin className="w-3 h-3 mr-0.5" />
                          {item.location}
                        </span>
                      )}
                    </p>

                    {/* Timeline Bullets */}
                    <ul className="mt-4 space-y-2">
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx} className="text-xs sm:text-sm text-gray-400 flex items-start">
                          <span className="text-accentViolet mr-2 text-base leading-none">•</span>
                          <span className="leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer for Desktop alignment */}
                <div className="hidden sm:block w-[45%]" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
