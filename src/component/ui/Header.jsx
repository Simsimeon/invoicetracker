import React from 'react';
import { Link } from 'react-router';
import { Moon, Sun } from 'lucide-react';
import { useStore } from '../../store/store';

const Header = () => {
  const { isDarkMode, toggleDarkMode } = useStore();

  return (
    <header className="bg-white dark:bg-[#1E2139] border-b border-gray-100 dark:border-[#252945] py-4 shadow-sm transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20">
            <div className='w-6 h-6 bg-white rounded-full [clip-path:polygon(50%_50%,65%_0%,100%_0%,100%_100%,0_100%,0_0%,35%_0%)]'></div>
          </div>
        </Link>
        <div className="flex items-center gap-4">
          <button
            className="text-gray-500 hover:text-gray-800 dark:text-[#888EB0] dark:hover:text-[#DFE3FA] transition-colors p-2"
            onClick={toggleDarkMode}
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-white dark:border-[#252945] shadow-md overflow-hidden cursor-pointer">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
