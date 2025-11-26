import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Work', path: '/' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-xl font-bold tracking-tight text-neutral-900 hover:text-primary-600 transition-colors">
            VRUND PATEL<span className="text-primary-600">.</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  location.pathname === link.path && link.path !== '/' 
                  ? 'text-neutral-900' 
                  : location.pathname === link.path 
                    ? 'text-neutral-900'
                    : 'text-neutral-500 hover:text-primary-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a 
              href="mailto:pvrund14@gmail.com" 
              className="text-sm font-medium px-5 py-2.5 bg-primary-600 text-white rounded-full hover:bg-primary-700 shadow-md shadow-primary-500/20 transition-all hover:shadow-lg hover:shadow-primary-500/30"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-neutral-900 p-2 hover:text-primary-600 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-neutral-100 py-4 px-4 flex flex-col space-y-4 shadow-lg animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-lg font-medium text-neutral-800 py-2 border-b border-neutral-50 hover:text-primary-600"
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="mailto:pvrund14@gmail.com"
            className="text-lg font-medium text-primary-600 py-2"
          >
            Get in Touch
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;