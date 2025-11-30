import React from 'react';
import { ArrowRight, Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-dark-950">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-brand-500/10 px-4 py-2 rounded-full border border-brand-500/20">
                <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></span>
                <span className="text-brand-500 font-medium tracking-wide text-xs uppercase">Available for Hire</span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Hi, I'm <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-indigo-500">
                  Md. Mahmud Hassan
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-300 font-light">
                Fresh CS Graduate • Aspiring Software Engineer
              </p>
              <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
                Equipped with strong analytical skills and a solid understanding of computer science principles. Eager to contribute to impactful projects and collaborate in a dynamic, innovative environment.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-full transition-all hover:scale-105 shadow-lg shadow-brand-600/25"
              >
                Contact Me
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="inline-flex items-center justify-center px-8 py-4 border border-slate-700 hover:border-brand-500 text-slate-300 hover:text-white font-semibold rounded-full transition-all bg-dark-900/50 hover:bg-dark-800"
              >
                Download CV
                <Download className="ml-2 h-5 w-5" />
              </a>
            </div>

            <div className="flex items-center gap-6 pt-4 border-t border-slate-800/50">
              <a href="https://github.com/HasanAkhonda" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-brand-400 transition-colors transform hover:-translate-y-1">
                <Github className="h-6 w-6" />
              </a>
              <a href="https://www.linkedin.com/in/md-mahmud-hassan-151b23197/" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-brand-400 transition-colors transform hover:-translate-y-1">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="mailto:mdmahmudhasanakhonda@gmail.com" className="text-slate-500 hover:text-brand-400 transition-colors transform hover:-translate-y-1">
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <div className="relative w-full aspect-square max-w-md mx-auto group">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-600 to-indigo-600 rounded-2xl rotate-6 opacity-30 group-hover:rotate-12 transition-transform duration-500"></div>
              <div className="absolute inset-0 bg-dark-800 rounded-2xl -rotate-6 opacity-50 group-hover:-rotate-12 transition-transform duration-500 border border-slate-700"></div>
              <img 
                src="https://picsum.photos/800/800?grayscale" 
                alt="Md Mahmud Hassan Akhonda" 
                className="relative rounded-2xl shadow-2xl w-full h-full object-cover border border-slate-800 grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;