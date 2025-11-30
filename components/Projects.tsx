import React from 'react';
import { ExternalLink, Github, FolderGit2 } from 'lucide-react';
import { ProjectItem } from '../types';

const projects: ProjectItem[] = [
  {
    id: 1,
    title: 'BIQR',
    description: 'A traffic management assistant aimed at optimizing road traffic flow and reducing congestion through intelligent analysis.',
    tags: ['Python', 'Data Analysis', 'Algorithms']
  },
  {
    id: 2,
    title: 'Hospital Management System',
    description: 'A comprehensive system built using C to manage patient records, appointments, and hospital resources efficiently.',
    tags: ['C', 'Data Structures', 'File Handling']
  },
  {
    id: 3,
    title: 'Online Shopping Website',
    description: 'An e-commerce platform developed using Flask, featuring product catalogs, user authentication, and cart functionality.',
    tags: ['Python', 'Flask', 'SQL', 'HTML/CSS']
  },
  {
    id: 4,
    title: 'Online Classroom Portal',
    description: 'A virtual learning environment built with Python, facilitating student-teacher interaction and resource sharing.',
    tags: ['Python', 'Web Development', 'Database']
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-brand-500 rounded-full mx-auto mb-6"></div>
          <p className="text-slate-400 text-lg">
            A selection of projects that showcase my technical skills and problem-solving abilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group bg-dark-800 rounded-2xl overflow-hidden border border-slate-800 hover:border-brand-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-900/10 flex flex-col"
            >
              <div className="p-8 flex-grow">
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-brand-500/10 p-3 rounded-lg">
                    <FolderGit2 className="h-6 w-6 text-brand-500" />
                  </div>
                  <div className="flex gap-2">
                    <a href="#" className="p-2 text-slate-400 hover:text-white transition-colors">
                      <Github className="h-5 w-5" />
                    </a>
                    <a href="#" className="p-2 text-slate-400 hover:text-white transition-colors">
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 leading-relaxed mb-6 text-sm">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="text-xs font-medium text-slate-300 bg-dark-950 px-3 py-1 rounded-full border border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;