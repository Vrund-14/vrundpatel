import React from 'react';
import { ArrowDown } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import { Project } from '../types';

const Home: React.FC = () => {
  const projects: Project[] = [
    {
      id: 'via-rail',
      title: 'VIA Rail Redesign',
      category: 'Mobile App Design',
      description: 'A comprehensive UX overhaul of the VIA Rail booking experience, focusing on accessibility, streamlined user flows, and modernizing the digital travel companion for Canadian commuters.',
      image: 'https://picsum.photos/seed/viarail/800/600', // Placeholder
      tags: ['UX Research', 'UI Design', 'Prototyping'],
      link: '/work/via-rail'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-3xl">
          <p className="text-primary-600 font-bold mb-6 tracking-wide uppercase text-sm">
            UI/UX Designer based in Ontario
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-neutral-900 tracking-tight leading-tight mb-8">
            Designing intuitive & engaging digital experiences.
          </h1>
          <p className="text-xl md:text-2xl text-neutral-500 font-light leading-relaxed max-w-2xl">
            Hi, I'm Vrund Patel. I transform complex problems into clean, user-centered solutions for web and mobile platforms.
          </p>
          
          <div className="mt-12 flex items-center space-x-2 text-primary-600 animate-bounce">
            <ArrowDown size={20} />
            <span className="text-sm font-bold">Scroll for work</span>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section id="work" className="bg-white py-24 border-t border-neutral-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-2">Selected Work</h2>
              <p className="text-neutral-500">Recent projects and case studies.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
            
            {/* Placeholder for future work to show "Space for future projects" */}
            <div className="group relative bg-neutral-50 rounded-2xl border-2 border-dashed border-neutral-200 flex flex-col items-center justify-center p-12 text-center hover:border-primary-200 hover:bg-primary-50/30 transition-colors min-h-[400px]">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                <div className="w-8 h-8 bg-neutral-200 rounded-full animate-pulse group-hover:bg-primary-200" />
              </div>
              <h3 className="text-xl font-bold text-neutral-400 group-hover:text-primary-400 mb-2 transition-colors">Coming Soon</h3>
              <p className="text-neutral-400 text-sm max-w-xs mx-auto group-hover:text-primary-300 transition-colors">
                Currently working on new exciting projects in fintech and e-commerce spaces.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;