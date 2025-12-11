import React from 'react';
import { Search, Upload, Bell } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  user: User;
  isAuthenticated: boolean;
  onUploadClick: () => void;
  onSearch: (query: string) => void;
  onHomeClick: () => void;
  onProfileClick: () => void;
  onLoginClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  user,
  isAuthenticated,
  onUploadClick, 
  onSearch, 
  onHomeClick, 
  onProfileClick,
  onLoginClick
}) => {
  return (
    <nav className="sticky top-0 z-40 w-full bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={onHomeClick}>
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-lg">
            灵
          </div>
          <span className="hidden md:block font-bold text-xl tracking-tight">LingGan AI</span>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400 group-focus-within:text-brand-600" />
          </div>
          <input
            type="text"
            placeholder="搜索灵感、提示词、标签..."
            className="w-full bg-gray-100 border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 sm:gap-5">
          {isAuthenticated ? (
            <>
              <button 
                onClick={onUploadClick}
                className="hidden sm:flex items-center gap-2 bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span>发布作品</span>
              </button>
              
              {/* Mobile Upload Icon */}
              <button onClick={onUploadClick} className="sm:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-full">
                <Upload className="w-5 h-5" />
              </button>

              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              <div 
                onClick={onProfileClick}
                className="h-8 w-8 rounded-full overflow-hidden border border-gray-200 cursor-pointer hover:ring-2 hover:ring-brand-200"
                title="个人中心"
              >
                 <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              </div>
            </>
          ) : (
            <button 
              onClick={onLoginClick}
              className="flex items-center gap-2 text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-full text-sm font-medium transition-colors border border-gray-200"
            >
              <span className="font-bold">创作者登录</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;