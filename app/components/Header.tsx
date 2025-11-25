// app/components/Header.tsx
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-5 bg-white shadow-sm ">
      <div className="flex items-center space-x-2 w-1/3 max-w-md border rounded-md px-3 py-1 focus-within:ring-2 focus-within:ring-blue-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        <input
          type="text"
          placeholder="Search...."
          className="flex-1 border-none focus:ring-0 outline-none text-gray-700 placeholder-gray-400"
        />
      </div>
      <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200">
        Search
      </button>
    </header>
  );
};

export default Header;