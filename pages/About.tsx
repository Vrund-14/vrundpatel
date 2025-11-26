import React from 'react';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { ExperienceItem, EducationItem, SkillCategory } from '../types';

const About: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      role: 'UX/UI Designer',
      company: 'Web4Site',
      period: 'Dec 2024 – Apr 2025',
      description: 'Led the design of responsive web interfaces, conducting user research to inform design decisions and collaborating with developers to ensure pixel-perfect implementation.'
    },
    {
      role: 'UX/UI Designer',
      company: 'Venom Technology',
      period: 'May 2022 – Nov 2023',
      description: 'Designed user-centric mobile applications and web dashboards. Facilitated usability testing sessions to iterate on prototypes and improve user satisfaction metrics.'
    }
  ];

  const education: EducationItem[] = [
    {
      degree: 'User Experience Design',
      institution: 'Humber Polytechnic',
      details: 'Post-Graduate Certificate | CGPA 9.1/10'
    },
    {
      degree: 'Bachelor of Information Technology',
      institution: 'Computer Science',
      details: 'CGPA 9.1/10'
    }
  ];

  const skillCategories: SkillCategory[] = [
    {
      title: 'Design Tools',
      skills: ['Figma', 'Adobe XD', 'Sketch', 'Framer', 'Photoshop', 'Illustrator']
    },
    {
      title: 'Discipline',
      skills: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Design Systems', 'Mobile/Web Design']
    },
    {
      title: 'Development',
      skills: ['HTML/CSS', 'Responsive Design', 'Accessibility (WCAG)', 'Basic React']
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-neutral-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="py-12 border-b border-neutral-200 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">About Me</h1>
          <p className="text-xl text-neutral-600 leading-relaxed max-w-3xl">
            I'm Vrund Patel, a self-motivated UI/UX Designer based in Ontario with over 2 years of experience crafting intuitive digital products. I specialize in bridging the gap between user needs and business goals through research-driven design and cross-functional collaboration.
          </p>
        </div>

        {/* Skills Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-neutral-900 mb-8 flex items-center">
             Skills & Toolkit
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((category) => (
              <div key={category.title} className="bg-white p-6 rounded-xl border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold text-neutral-900 mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-neutral-50 text-neutral-600 text-sm rounded-md font-medium border border-neutral-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-neutral-900 mb-8 flex items-center">
            <Briefcase className="mr-3 text-primary-600" size={24} /> Experience
          </h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-8 md:pl-0 border-l-2 border-neutral-200 md:border-none ml-2 md:ml-0">
                <div className="md:grid md:grid-cols-4 md:gap-8">
                  <div className="md:col-span-1 mb-2 md:mb-0 pl-6 md:pl-0">
                    <span className="text-sm font-bold text-primary-600 uppercase tracking-wider bg-primary-50 px-2 py-1 rounded inline-block">{exp.period}</span>
                  </div>
                  <div className="md:col-span-3 pl-6 md:pl-0">
                    <h3 className="text-xl font-bold text-neutral-900">{exp.role}</h3>
                    <p className="text-lg text-neutral-600 mb-2 font-medium">{exp.company}</p>
                    <p className="text-neutral-500 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-neutral-900 mb-8 flex items-center">
            <GraduationCap className="mr-3 text-primary-600" size={24} /> Education
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-neutral-100 shadow-sm flex flex-col justify-between hover:border-primary-100 transition-colors">
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-1">{edu.degree}</h3>
                  <p className="text-neutral-600 mb-2">{edu.institution}</p>
                </div>
                <p className="text-sm text-neutral-400 mt-4 border-t border-neutral-50 pt-4">{edu.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-neutral-900 mb-8 flex items-center">
            <Award className="mr-3 text-primary-600" size={24} /> Certifications
          </h2>
          <div className="flex flex-col md:flex-row gap-4">
             <div className="flex items-center p-4 bg-white rounded-lg border border-neutral-200 w-full md:w-auto hover:border-primary-200 transition-colors">
               <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
               <span className="font-medium text-neutral-700">TCPS CORE – 2022</span>
             </div>
             <div className="flex items-center p-4 bg-white rounded-lg border border-neutral-200 w-full md:w-auto hover:border-primary-200 transition-colors">
               <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
               <span className="font-medium text-neutral-700">UX Research for Agile Teams (LinkedIn)</span>
             </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-neutral-900 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600 rounded-full blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Ready to start a project?</h2>
            <p className="text-neutral-400 mb-8 max-w-xl mx-auto">
              I am currently available for full-time roles and freelance projects. Let's discuss how I can contribute to your team.
            </p>
            <a 
              href="mailto:pvrund14@gmail.com" 
              className="inline-block bg-primary-600 text-white font-bold px-8 py-4 rounded-full hover:bg-primary-500 transition-all shadow-lg shadow-primary-900/50 hover:shadow-primary-600/30"
            >
              Send me an email
            </a>
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;