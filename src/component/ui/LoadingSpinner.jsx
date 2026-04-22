import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8F9FD] dark:bg-[#141625] transition-colors duration-300">
      {/* Logo */}
      <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-2xl shadow-indigo-300 dark:shadow-indigo-900/40 mb-10 animate-[logoPulse_1.5s_ease-in-out_infinite]">
        <div className='w-9 h-9 bg-white rounded-full [clip-path:polygon(50%_50%,65%_0%,100%_0%,100%_100%,0_100%,0_0%,35%_0%)]'></div>
      </div>

      {/* Spinner Ring */}
      <div className="relative w-14 h-14 mb-8">
        <div className="absolute inset-0 rounded-full border-[3px] border-gray-200 dark:border-gray-700"></div>
        <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-indigo-600 dark:border-t-indigo-400 animate-spin"></div>
      </div>

      {/* Loading Text */}
      <p className="text-gray-400 dark:text-gray-500 text-sm font-medium tracking-widest uppercase animate-pulse">
        Initializing App...
      </p>

      {/* Inline keyframes via style tag */}
      <style>{`
        @keyframes logoPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;
