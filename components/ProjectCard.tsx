import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-neutral-100 hover:shadow-xl hover:shadow-neutral-200/50 hover:border-primary-100 transition-all duration-300">
      <div className="aspect-[16/9] overflow-hidden bg-neutral-100 relative">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-primary-900/5 transition-colors duration-300" />
      </div>
      
      <div className="p-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="text-xs font-bold tracking-wider uppercase text-primary-700 bg-primary-50 px-3 py-1 rounded-full border border-primary-100">
              {tag}
            </span>
          ))}
        </div>
        
        <h3 className="text-2xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-neutral-500 leading-relaxed mb-6">
          {project.description}
        </p>

        <Link 
          to={project.link} 
          className="inline-flex items-center text-sm font-bold text-neutral-900 hover:text-primary-600 transition-colors"
        >
          View Case Study <ArrowRight size={16} className="ml-2 text-primary-500 transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;