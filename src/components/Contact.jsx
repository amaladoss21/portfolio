import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('amaldoss2144@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('+919500595433');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => {
      setFormState({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden border-t border-darkBorder/30">
      {/* Decorative Blur Spots */}
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] glow-spot-violet opacity-20 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-accentEmerald uppercase bg-accentEmerald/10 px-3.5 py-1.5 rounded-full">
            Connect
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-white">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accentViolet to-accentEmerald mx-auto rounded-full"></div>
          <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
            Have an opportunity, a project proposal, or just want to say hi? Drop me a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-outfit text-white">
                Let's discuss something great.
              </h3>
              <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                I am actively seeking software engineering positions. Feel free to contact me directly via email, phone, or through this form.
              </p>
            </div>

            {/* Direct Connect Cards */}
            <div className="space-y-4">
              {/* Email Card */}
              <div className="bg-darkCard/40 border border-darkBorder/60 p-4 rounded-xl flex items-center justify-between backdrop-blur-xs shadow-lg hover:border-slate-700/80 transition-all duration-300">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-darkBorder/40 text-accentViolet">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wide">Email Me</p>
                    <a href="mailto:amaldoss2144@gmail.com" className="text-sm font-semibold text-white hover:text-accentViolet transition-colors duration-150">
                      amaldoss2144@gmail.com
                    </a>
                  </div>
                </div>
                <button 
                  onClick={handleCopyEmail}
                  className="p-2 text-gray-400 hover:text-white rounded-lg bg-slate-900 border border-darkBorder/40 hover:bg-slate-800 transition-all active:scale-95"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-accentEmerald" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="bg-darkCard/40 border border-darkBorder/60 p-4 rounded-xl flex items-center justify-between backdrop-blur-xs shadow-lg hover:border-slate-700/80 transition-all duration-300">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-darkBorder/40 text-accentEmerald">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wide">Call Me</p>
                    <a href="tel:+919500595433" className="text-sm font-semibold text-white hover:text-accentEmerald transition-colors duration-150">
                      +91 9500595433
                    </a>
                  </div>
                </div>
                <button 
                  onClick={handleCopyPhone}
                  className="p-2 text-gray-400 hover:text-white rounded-lg bg-slate-900 border border-darkBorder/40 hover:bg-slate-800 transition-all active:scale-95"
                  title="Copy phone to clipboard"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-accentEmerald" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location Card */}
              <div className="bg-darkCard/40 border border-darkBorder/60 p-4 rounded-xl flex items-center space-x-3.5 backdrop-blur-xs shadow-lg hover:border-slate-700/80 transition-all duration-300">
                <div className="p-2.5 rounded-lg bg-slate-900 border border-darkBorder/40 text-indigo-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wide">Location</p>
                  <p className="text-sm font-semibold text-white">
                    Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>

            {/* Socials Connection */}
            <div className="flex items-center gap-4 pt-6 border-t border-darkBorder/30">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Connect:</span>
              <a 
                href="https://github.com/amaladoss21" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-darkBorder/60 hover:border-white text-gray-400 hover:text-white flex items-center justify-center transition-all duration-200"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com/in/Amaladoss" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-darkBorder/60 hover:border-white text-gray-400 hover:text-white flex items-center justify-center transition-all duration-200"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-darkCard/30 border border-darkBorder/50 rounded-3xl p-6 sm:p-8 backdrop-blur-sm shadow-2xl relative">
              {submitted && (
                <div className="absolute inset-0 bg-darkCard/95 rounded-3xl backdrop-blur-md flex flex-col items-center justify-center p-6 text-center space-y-4 z-20">
                  <div className="w-16 h-16 rounded-full bg-accentEmerald/10 border border-accentEmerald/30 flex items-center justify-center text-accentEmerald animate-bounce">
                    <Send className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold font-outfit text-white">Message Sent Successfully!</h4>
                  <p className="text-sm text-gray-400 max-w-sm">
                    Thank you for reaching out, Amaladoss will respond to your inquiry shortly.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold tracking-wider text-gray-400 uppercase">Your Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full bg-slate-950 border border-darkBorder/60 hover:border-darkBorder focus:border-accentViolet/70 focus:ring-1 focus:ring-accentViolet/30 text-white rounded-xl px-4 py-3 text-sm transition-all duration-200 outline-none"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold tracking-wider text-gray-400 uppercase">Your Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="e.g. john@example.com"
                      className="w-full bg-slate-950 border border-darkBorder/60 hover:border-darkBorder focus:border-accentViolet/70 focus:ring-1 focus:ring-accentViolet/30 text-white rounded-xl px-4 py-3 text-sm transition-all duration-200 outline-none"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-bold tracking-wider text-gray-400 uppercase">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    required
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    placeholder="e.g. Project Discussion"
                    className="w-full bg-slate-950 border border-darkBorder/60 hover:border-darkBorder focus:border-accentViolet/70 focus:ring-1 focus:ring-accentViolet/30 text-white rounded-xl px-4 py-3 text-sm transition-all duration-200 outline-none"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold tracking-wider text-gray-400 uppercase">Message</label>
                  <textarea 
                    id="message" 
                    rows="5"
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Type your message here..."
                    className="w-full bg-slate-950 border border-darkBorder/60 hover:border-darkBorder focus:border-accentViolet/70 focus:ring-1 focus:ring-accentViolet/30 text-white rounded-xl px-4 py-3 text-sm transition-all duration-200 outline-none resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-accentViolet to-accentViolet/80 hover:from-accentViolet hover:to-accentEmerald border border-transparent rounded-xl shadow-lg hover:shadow-accentEmerald/20 transition-all duration-300 group"
                >
                  Send Message
                  <Send className="ml-2 w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
