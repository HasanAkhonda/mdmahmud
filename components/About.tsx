import React from 'react';
import { GraduationCap, Heart, CheckCircle2, Award } from 'lucide-react';
import { EducationItem } from '../types';

const education: EducationItem[] = [
  {
    id: 1,
    degree: 'BSc in Computer Science and Engineering',
    institution: 'East West University',
    year: '2023',
  },
  {
    id: 2,
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Dhaka Imperial College',
    year: '2018',
  },
  {
    id: 3,
    degree: 'Secondary School Certificate (SSC)',
    institution: 'National Ideal School',
    year: '2016',
  },
];

const interests = [
  "Problem Solving",
  "Artificial Intelligence",
  "System Designing",
  "Cyber Security",
  "Travelling"
];

const softSkills = [
  "Problem analysis & decision making",
  "Process evaluation & optimization",
  "Effective communication",
  "Adaptability in dynamic environments"
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-dark-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-brand-500 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="bg-dark-800/50 p-8 rounded-2xl border border-slate-800 hover:border-brand-500/30 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Heart className="h-6 w-6 text-brand-500 mr-3" />
                Who I Am
              </h3>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  Greetings! I am <span className="text-white font-medium">Md. Mahmud Hassan Akhonda</span>, a devoted and enthusiastic software developer based in Dhaka, Bangladesh.
                </p>
                <p>
                  As an aspiring professional, my dedication to perpetual learning drives me to deliver results of the utmost quality. I specialize in building dynamic, user-centric web applications and resilient backend solutions.
                </p>
                <p>
                  I am fervently committed to staying at the forefront of technology, consistently incorporating innovations to create solutions that push the boundaries of convention.
                </p>
              </div>
            </div>

            <div className="bg-dark-800/50 p-8 rounded-2xl border border-slate-800 hover:border-brand-500/30 transition-colors">
               <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Award className="h-6 w-6 text-brand-500 mr-3" />
                Soft Skills
              </h3>
              <ul className="space-y-3">
                {softSkills.map((skill, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-brand-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-slate-300">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-dark-800/50 p-8 rounded-2xl border border-slate-800 hover:border-brand-500/30 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <GraduationCap className="h-6 w-6 text-brand-500 mr-3" />
                Education
              </h3>
              <div className="space-y-8">
                {education.map((edu) => (
                  <div key={edu.id} className="relative pl-6 border-l-2 border-brand-900">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-brand-500 border-4 border-dark-900"></div>
                    <h4 className="text-lg font-semibold text-white">{edu.degree}</h4>
                    <p className="text-brand-400 font-medium text-sm mb-1">{edu.institution}</p>
                    <span className="text-slate-500 text-sm bg-dark-950 px-2 py-1 rounded inline-block">
                      {edu.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-dark-800/50 p-8 rounded-2xl border border-slate-800 hover:border-brand-500/30 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Heart className="h-6 w-6 text-brand-500 mr-3" />
                Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, idx) => (
                  <span key={idx} className="px-4 py-2 bg-dark-950 text-slate-300 rounded-full text-sm border border-slate-800 hover:border-brand-500 hover:text-brand-500 transition-colors cursor-default">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;