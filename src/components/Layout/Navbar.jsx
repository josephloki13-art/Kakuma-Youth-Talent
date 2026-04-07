// src/components/Layout/Navbar.jsx
// Responsive navigation bar with mobile menu
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaBars, FaTimes, FaUser, FaTachometerAlt } from 'react-icons/fa';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Dynamic class generator for navigation links
  const navLinkClass = ({ isActive }) => `
    block py-2 px-3 rounded-md transition-all duration-200 ease-in-out
    ${isActive 
      ? 'bg-[#BED4CB] text-[#B35656] font-semibold shadow-sm' 
      : 'text-gray-700 hover:bg-[#BED4CB] hover:text-[#B35656] hover:shadow-sm'
    }
  `;

  return (
    <nav className="bg-[#87B6BC] shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center space-x-2">
              <span className="text-2xl font-bold text-[#B35656]">KYTH</span>
              <span className="hidden sm:inline text-sm text-white font-medium">
                Kakuma Youth Talent Hub
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/talents" className={navLinkClass}>Talents</NavLink>
            <NavLink to="/events" className={navLinkClass}>Events</NavLink>
            
            {user ? (
              <>
                {/* Dashboard Link */}
                <NavLink 
                  to={`/dashboard/${user.role}`} 
                  className={navLinkClass}
                >
                  <FaTachometerAlt className="inline mr-1" />
                  Dashboard
                </NavLink>
                
                {/* Logout Button */}
                <button
                  onClick={logout}
                  className="bg-[#B35656] hover:bg-[#9a4545] text-white font-medium py-2 px-4 rounded-md transition duration-200 transform hover:scale-105"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="text-gray-700 hover:text-[#B35656] px-3 py-2">
                  Login
                </NavLink>
                <Link 
                  to="/register" 
                  className="bg-[#B35656] hover:bg-[#9a4545] text-white font-medium py-2 px-4 rounded-md transition duration-200 transform hover:scale-105"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-[#B35656] hover:bg-[#BED4CB] focus:outline-none transition duration-200"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      {isMenuOpen && (
        <div className="md:hidden animate-slideDown">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-[#87B6BC]">
            <NavLink to="/" className={navLinkClass} onClick={toggleMenu}>Home</NavLink>
            <NavLink to="/talents" className={navLinkClass} onClick={toggleMenu}>Talents</NavLink>
            <NavLink to="/events" className={navLinkClass} onClick={toggleMenu}>Events</NavLink>
            
            {user ? (
              <>
                <NavLink 
                  to={`/dashboard/${user.role}`} 
                  className={navLinkClass} 
                  onClick={toggleMenu}
                >
                  Dashboard
                </NavLink>
                <button
                  onClick={() => { logout(); toggleMenu(); }}
                  className="block w-full text-left py-2 px-3 rounded-md text-gray-700 hover:bg-[#BED4CB] hover:text-[#B35656]"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={navLinkClass} onClick={toggleMenu}>
                  Login
                </NavLink>
                <Link 
                  to="/register" 
                  className="block py-2 px-3 bg-[#B35656] text-white rounded-md text-center hover:bg-[#9a4545]"
                  onClick={toggleMenu}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};