import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSun, FaMoon, FaSearch, FaUser, FaSignOutAlt, FaPen, FaTachometerAlt, FaCrown, FaBook } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme.jsx';
import { useAuth } from '../../hooks/useAuth.jsx';
import SearchBar from '../Search/SearchBar.jsx';

const Header = () => {
  const { darkMode, toggleTheme } = useTheme();
  const { user, logout, isAuthenticated, isAdmin, isEditor, isContributor } = useAuth();
  const [showSearch, setShowSearch] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white dark:bg-dark-100 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-purple-600 flex items-center justify-center">
                <FaBook className="text-white text-xl" />
              </div>
              <span className="text-xl font-bold gradient-text">GCET LitBlog</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Home</Link>
            <Link to="/posts" className="font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Articles</Link>
            <Link to="/about" className="font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors">About</Link>
            <Link to="/contact" className="font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Contact</Link>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Search"
            >
              <FaSearch className="text-gray-600 dark:text-gray-300" />
            </button>

            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-gray-600" />}
            </button>

            {isAuthenticated ? (
              <div className="relative">
                <button 
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 focus:outline-none"
                >
                  <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                    <span className="font-semibold text-primary-800 dark:text-primary-200">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-dark-200 rounded-md shadow-lg py-1 z-50 animate-slide-up">
                    <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                      <p className="font-medium">{user?.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
                      <div className="mt-1">
                        <span className={`badge ${user?.role === 'admin' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' : user?.role === 'editor' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'}`}>
                          {user?.role}
                        </span>
                      </div>
                    </div>
                    
                    <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">
                      <FaUser className="inline mr-2" /> Profile
                    </Link>
                    
                    {isContributor && (
                      <Link to="/create-post" className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">
                        <FaPen className="inline mr-2" /> Create Post
                      </Link>
                    )}
                    
                    <Link to="/dashboard" className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">
                      <FaTachometerAlt className="inline mr-2" /> Dashboard
                    </Link>
                    
                    {isAdmin && (
                      <Link to="/admin-dashboard" className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">
                        <FaCrown className="inline mr-2" /> Admin Panel
                      </Link>
                    )}
                    
                    <button 
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-red-600"
                    >
                      <FaSignOutAlt className="inline mr-2" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="btn btn-outline">Login</Link>
                <Link to="/register" className="btn btn-primary">Register</Link>
              </div>
            )}
          </div>
        </div>

        {showSearch && (
          <div className="mt-4 animate-fade-in">
            <SearchBar onClose={() => setShowSearch(false)} />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;