import React from 'react';
import { Briefcase } from 'lucide-react';
import { ExperienceItem } from '../types';

const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: 'Data Analyst',
    company: 'Acote Group',
    period: '03/2024 - 11/2024',
    location: 'Kuril Bishwaroad, Dhaka',
    description: [
      'Annotated images with relevant labels and tags to facilitate machine learning model training.',
      'Ensured accuracy through quality checks and consistent feedback loops.',
      'Used specialized annotation tools efficiently to maintain high data standards.'
    ]
  },
  {
    id: 2,
    role: 'Trainee Programmer',
    company: 'Tactsoft Limited',
    period: '09/2022 - 06/2023',
    location: 'Lalmatia, Dhaka',
    description: [
      'Produced clean, maintainable code following best practices.',
      'Contributed to the development and testing of web applications.',
      'Designed database schemas based on project requirements.'
    ]
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-brand-500 rounded-full mx-auto"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-12">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative pl-8 md:pl-0">
                
                {/* Timeline connector - Hidden on mobile, visible on MD+ */}
                <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-slate-800 transform -translate-x-1/2"></div>
                
                {/* Mobile timeline line */}
                <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-slate-800"></div>

                <div className={`md:flex items-center justify-between ${exp.id % 2 === 0 ? 'flex-row-reverse' : ''} group`}>
                  
                  {/* Content Box */}
                  <div className="md:w-[45%] mb-8 md:mb-0">
                    <div className="bg-dark-800 p-6 rounded-2xl border border-slate-800 hover:border-brand-500 transition-colors shadow-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      </div>
                      <div className="text-brand-400 font-medium mb-1">{exp.company}</div>
                      <div className="text-sm text-slate-500 mb-4">{exp.location}</div>
                      <ul className="space-y-2">
                        {exp.description.map((desc, i) => (
                          <li key={i} className="text-slate-400 text-sm flex items-start">
                            <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-brand-500 rounded-full flex-shrink-0"></span>
                            {desc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1/2 md:translate-y-0 w-8 h-8 rounded-full bg-dark-900 border-2 border-brand-500 flex items-center justify-center z-10 group-hover:bg-brand-500 transition-colors">
                    <Briefcase className="w-4 h-4 text-brand-500 group-hover:text-white transition-colors" />
                  </div>

                  {/* Date - Opposite Side */}
                  <div className={`md:w-[45%] ${exp.id % 2 === 0 ? 'text-right' : 'text-left md:text-right'} pl-8 md:pl-0`}>
                     <div className={`text-brand-400 font-mono font-bold text-lg mb-1 md:mb-0 ${exp.id % 2 !== 0 ? 'md:text-left' : ''}`}>
                      {exp.period}
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;