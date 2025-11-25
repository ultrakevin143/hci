// app/components/Sidebar.tsx
import React from 'react';
import Link from 'next/link';

// --- Icon Definitions (Must be defined as components to accept className prop) ---
// Note: If you place these icons in a separate `app/components/Icons.tsx` file, 
// you can clean up the Sidebar file significantly.

interface IconProps {
  className?: string;
}

const MapPinIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const HomeIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const BusIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

const HotelIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

const ShopIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

const SettingsIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const EntertainmentIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6a2 2 0 00-2-2H5a2 2 0 00-2 2v13m11 0V6a2 2 0 012-2h2a2 2 0 012 2v13m-10 0h10M4 19h16a2 2 0 002-2v-4a2 2 0 00-2-2H4a2 2 0 00-2 2v4a2 2 0 002 2z" />
  </svg>
);

// --- NavItem Component (Defined Inside Sidebar's File) ---

interface NavItemProps {
  Icon: React.FC<IconProps>;
  label: string;
  isActive?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ Icon, label, isActive }) => {
  const activeClass = isActive
    ? 'bg-blue-100 text-blue-700 font-semibold'
    : 'text-gray-600 hover:bg-gray-100';
  const iconClass = `h-5 w-5 ${isActive ? 'text-blue-700' : 'text-gray-500'}`;

  return (
    <Link href="#" className={`flex items-center space-x-3 p-3 mx-2 rounded-md ${activeClass}`}>
      <Icon className={iconClass} />
      <span>{label}</span>
    </Link>
  );
};

// --- Sidebar Component ---

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-blue shadow-md flex flex-col">
      <div className="p-5 border-b">
        <div className="flex items-center rounded-xl border border-blue-400 shadow-md">
          {/* LOCAFY Logo - Replace with an actual SVG or image */}
          <div className=" p-5 rounded-70px h-20 w-25 flex items-center justify-center">
            <img src="cordo.jpg" alt="Cordova Logo"></img>
          </div>
          <span className="text-xl font-bold border-b text-gray-800">LOCAFY</span>
        </div>
      </div>
      <nav className="flex-1 mt-4 bg-blue">
        <h3 className="text-s font-semibold p-0 border-b uppercase text-gray-700 px-22 mb-0">Category</h3>
        <div className="mt-auto p-3 border-t">
          <Link href="/" className="flex items-left space-x-3 p-3 text-gray-600 hover:Blue rounded-md">
            <HomeIcon className="h-6 w-6 text-gray-500" />
          </Link>
        </div>
        <ul>
          <li className="mb-1"><NavItem Icon={MapPinIcon} label="All Destination" isActive={true} /></li>
          <li className="mb-1"><NavItem Icon={HomeIcon} label="Food & Dining" /></li>
          <li className="mb-1"><NavItem Icon={BusIcon} label="Transportation" /></li>
          <li className="mb-1"><NavItem Icon={HotelIcon} label="Accommodation" /></li>
          <li className="mb-1"><NavItem Icon={ShopIcon} label="Retail & Shops" /></li>
          <li className="mb-1"><NavItem Icon={SettingsIcon} label="Services" /></li>
          <li className="mb-1"><NavItem Icon={EntertainmentIcon} label="Entertainment" /></li>
        </ul>
      </nav>
      {/* Home icon at the bottom */}
    </aside>
  );
};

export default Sidebar;