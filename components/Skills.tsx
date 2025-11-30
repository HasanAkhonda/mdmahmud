import React from 'react';
import { Code, Database, Globe, Server, Terminal, Layout } from 'lucide-react';
import { SkillCategory } from '../types';

const skillCategories: (SkillCategory & { icon: React.ReactNode })[] = [
  {
    title: 'Languages',
    skills: ['Java', 'JavaScript', 'C', 'C++', 'C#', 'Python'],
    icon: <Code className="h-6 w-6" />
  },
  {
    title: 'Frameworks',
    skills: ['ASP.NET', 'React.js', 'Node.js', 'Next.js'],
    icon: <Globe className="h-6 w-6" />
  },
  {
    title: 'Designing',
    skills: ['HTML', 'Tailwind CSS', 'XML', 'CSS3'],
    icon: <Layout className="h-6 w-6" />
  },
  {
    title: 'Database',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL'],
    icon: <Database className="h-6 w-6" />
  },
  {
    title: 'Operating Systems',
    skills: ['Linux', 'Windows'],
    icon: <Terminal className="h-6 w-6" />
  },
  {
    title: 'Version Control',
    skills: ['Git', 'GitHub', 'GitLab'],
    icon: <Server className="h-6 w-6" />
  }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-dark-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-600/5 rounded-full blur-3xl -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Programming Skills</h2>
          <div className="w-20 h-1 bg-brand-500 rounded-full mx-auto mb-6"></div>
          <p className="text-slate-400 text-lg">
            A comprehensive toolset allowing me to tackle problems from the frontend to the backend and everything in between.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div 
              key={idx}
              className="bg-dark-800 p-6 rounded-2xl border border-slate-800 hover:border-brand-500 transition-all duration-300 hover:shadow-lg hover:shadow-brand-900/10 group"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-3 bg-dark-900 rounded-lg text-brand-500 group-hover:text-white group-hover:bg-brand-600 transition-colors">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-brand-400 transition-colors">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1 bg-dark-900/50 text-slate-300 text-sm font-medium rounded-md border border-slate-700/50 group-hover:border-slate-600 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;