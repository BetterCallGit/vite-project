import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Camera, BookOpen, Gift, Sparkles } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Cutie Patutiieee', icon: Sparkles },
    { path: '/gallery', label: 'Memories', icon: BookOpen },
    // { path: '/memories', label: 'Memories', icon: BookOpen },
    // { path: '/wishes', label: 'Wishes', icon: Sparkles },
    { path: '/surprise', label: 'Surprise', icon: Gift }
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-sm shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-center space-x-8 py-4">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                location.pathname === path
                  ? 'bg-pink-500 text-white shadow-lg transform scale-105'
                  : 'text-gray-700 hover:bg-pink-100 hover:text-pink-600'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;