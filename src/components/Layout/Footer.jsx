// src/components/Layout/Footer.jsx
// Footer component with links and social information
import { Link } from 'react-router-dom';
import { FaHeart, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#87B6BC] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-[#B35656] mb-4">KYTH</h3>
            <p className="text-sm text-gray-100">
              Empowering Kakuma's youth through talent discovery, event management, 
              and community connection.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/talents" className="text-sm hover:text-[#F6F09F] transition duration-200">
                  Find Talents
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-sm hover:text-[#F6F09F] transition duration-200">
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-sm hover:text-[#F6F09F] transition duration-200">
                  Join as Talent
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Email: info@kyth.org</li>
              <li>Phone: +254 719 244 780</li>
              <li>Location: Kakuma Refugee Camp, Kenya</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-[#F6F09F] transition duration-200 text-2xl">
                <FaFacebook />
              </a>
              <a href="#" className="text-white hover:text-[#F6F09F] transition duration-200 text-2xl">
                <FaTwitter />
              </a>
              <a href="#" className="text-white hover:text-[#F6F09F] transition duration-200 text-2xl">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-[#BED4CB] mt-8 pt-6 text-center text-sm">
          <p className="flex items-center justify-center gap-1">
            Made with <FaHeart className="text-[#B35656]" /> by KYTH Team
          </p>
          <p>© {currentYear} Kakuma Youth Talent Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};