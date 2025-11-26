import React from 'react';
import { Mail, Linkedin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-neutral-100 py-16 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div>
            <h3 className="text-2xl font-bold text-neutral-900 mb-6">Let's build something meaningful.</h3>
            <p className="text-neutral-500 max-w-md mb-8">
              I'm always open to discussing product design work or partnership opportunities.
            </p>
            <div className="flex space-x-6">
              <a 
                href="https://www.linkedin.com/in/vrund-patel-624862303" 
                target="_blank" 
                rel="noreferrer"
                className="group flex items-center space-x-2 text-neutral-600 hover:text-primary-600 transition-colors"
              >
                <div className="p-2 bg-neutral-50 rounded-full group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                  <Linkedin size={20} />
                </div>
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
              
              <a 
                href="mailto:pvrund14@gmail.com" 
                className="group flex items-center space-x-2 text-neutral-600 hover:text-primary-600 transition-colors"
              >
                <div className="p-2 bg-neutral-50 rounded-full group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                  <Mail size={20} />
                </div>
                <span className="text-sm font-medium">Email</span>
              </a>

              <a 
                href="tel:+14377661670" 
                className="group flex items-center space-x-2 text-neutral-600 hover:text-primary-600 transition-colors"
              >
                <div className="p-2 bg-neutral-50 rounded-full group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                  <Phone size={20} />
                </div>
                <span className="text-sm font-medium">Call</span>
              </a>
            </div>
          </div>

          <div className="md:text-right flex flex-col justify-end">
            <p className="text-neutral-400 text-sm">
              &copy; {new Date().getFullYear()} Vrund Patel. All Rights Reserved.
            </p>
            <p className="text-neutral-400 text-xs mt-2">
              Designed & Built with React & Tailwind.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;