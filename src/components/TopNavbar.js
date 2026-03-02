import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Bell, User, Settings, LogOut, ChevronDown } from 'lucide-react';
import '../styles/theme.css';

const TopNavbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <motion.div 
      className="top-navbar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Search Bar */}
      <div className="search-container">
        <Search size={20} className="search-icon" />
        <input
          type="text"
          placeholder="Search scans, reports, settings..."
          className="search-bar"
          value={searchQuery}
          onChange={handleSearch}
        />
      </div>

      {/* Navbar Actions */}
      <div className="navbar-actions">
        {/* Notifications */}
        <motion.div 
          className="notification-icon"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell size={20} />
          <span className="notification-badge"></span>
        </motion.div>

        {/* User Dropdown */}
        <div className="user-dropdown">
          <motion.button
            className="user-avatar-button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="user-avatar">
              <User size={20} />
            </div>
            <ChevronDown 
              size={16} 
              className={`dropdown-arrow ${isDropdownOpen ? 'open' : ''}`}
            />
          </motion.button>

          {isDropdownOpen && (
            <motion.div
              className="dropdown-menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="dropdown-header">
                <div className="user-info">
                  <div className="user-avatar">
                    <User size={16} />
                  </div>
                  <div>
                    <div className="user-name">Lina</div>
                    <div className="user-email">lina@example.com</div>
                  </div>
                </div>
              </div>

              <div className="dropdown-divider"></div>

              <button className="dropdown-item">
                <Settings size={16} />
                <span>Settings</span>
              </button>

              <button className="dropdown-item logout-item">
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </motion.div>
          )}
        </div>
      </div>

      <style jsx>{`
        .top-navbar {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          padding: 16px 32px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .search-container {
          position: relative;
          flex: 1;
          max-width: 400px;
        }

        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255, 255, 255, 0.5);
        }

        .search-bar {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 25px;
          padding: 10px 20px 10px 48px;
          color: white;
          width: 100%;
          font-size: 14px;
          transition: all 0.3s ease;
        }

        .search-bar:focus {
          outline: none;
          border-color: #00d4ff;
          box-shadow: 0 0 15px rgba(0, 212, 255, 0.3);
        }

        .search-bar::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .notification-icon {
          position: relative;
          cursor: pointer;
          padding: 8px;
          border-radius: 50%;
          transition: all 0.3s ease;
          color: rgba(255, 255, 255, 0.7);
        }

        .notification-icon:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }

        .notification-badge {
          position: absolute;
          top: 6px;
          right: 6px;
          width: 8px;
          height: 8px;
          background: #ff6b6b;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        .user-dropdown {
          position: relative;
        }

        .user-avatar-button {
          background: none;
          border: none;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          padding: 4px;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .user-avatar-button:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .dropdown-arrow {
          color: rgba(255, 255, 255, 0.7);
          transition: transform 0.3s ease;
        }

        .dropdown-arrow.open {
          transform: rotate(180deg);
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 8px;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          min-width: 200px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          z-index: 1000;
        }

        .dropdown-header {
          padding: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-info .user-avatar {
          width: 32px;
          height: 32px;
        }

        .user-name {
          color: white;
          font-weight: 600;
          font-size: 14px;
        }

        .user-email {
          color: rgba(255, 255, 255, 0.7);
          font-size: 12px;
        }

        .dropdown-divider {
          height: 1px;
          background: rgba(255, 255, 255, 0.1);
        }

        .dropdown-item {
          width: 100%;
          background: none;
          border: none;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          color: rgba(255, 255, 255, 0.8);
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 14px;
          text-align: left;
        }

        .dropdown-item:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }

        .logout-item:hover {
          background: rgba(255, 107, 107, 0.1);
          color: #ff6b6b;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .top-navbar {
            padding: 12px 16px;
          }

          .search-container {
            max-width: 200px;
          }

          .search-bar {
            font-size: 12px;
            padding: 8px 16px 8px 40px;
          }

          .navbar-actions {
            gap: 12px;
          }

          .user-avatar {
            width: 32px;
            height: 32px;
          }

          .dropdown-menu {
            right: -8px;
            min-width: 180px;
          }
        }

        @media (max-width: 480px) {
          .search-container {
            display: none;
          }

          .navbar-actions {
            gap: 8px;
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default TopNavbar;
