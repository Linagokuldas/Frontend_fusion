import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  Link, 
  Mail, 
  File, 
  MessageSquare, 
  Shield, 
  LogOut, 
  Menu, 
  X 
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/theme.css';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Link, label: 'URL Scanner', path: '/url-scanner' },
    { icon: Mail, label: 'Email Scanner', path: '/email-scanner' },
    { icon: File, label: 'File Scanner', path: '/file-scanner' },
    { icon: MessageSquare, label: 'Message Scanner', path: '/message-scanner' },
    { icon: Shield, label: 'Fraud Scheme Detector', path: '/fraud-detector' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <motion.div 
      className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}
      initial={{ width: isCollapsed ? 80 : 280 }}
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3 }}
    >
      {/* Logo Section */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <Shield size={32} className="logo-icon" />
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <span className="logo-text">AI Defender</span>
            </motion.div>
          )}
        </div>
        
        <button 
          className="sidebar-toggle"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <button
                className={`sidebar-item ${isActive ? 'active' : ''}`}
                onClick={() => handleNavigation(item.path)}
                title={isCollapsed ? item.label : ''}
              >
                <Icon size={20} className="sidebar-icon" />
                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </button>
            </motion.div>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="sidebar-footer">
        <motion.button
          className="sidebar-item logout-btn"
          onClick={handleLogout}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <LogOut size={20} className="sidebar-icon" />
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Logout
            </motion.span>
          )}
        </motion.button>
      </div>

      <style jsx>{`
        .sidebar {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          border-right: 1px solid rgba(255, 255, 255, 0.1);
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          z-index: 1000;
          display: flex;
          flex-direction: column;
          transition: all 0.3s ease;
        }

        .sidebar.collapsed {
          width: 80px;
        }

        .sidebar-header {
          padding: 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          color: #667eea;
          flex-shrink: 0;
        }

        .logo-text {
          color: white;
          font-weight: 600;
          font-size: 16px;
        }

        .sidebar-toggle {
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.7);
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .sidebar-toggle:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }

        .sidebar-nav {
          flex: 1;
          padding: 20px 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .sidebar-item {
          width: 100%;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          transition: all 0.3s ease;
          border-radius: 10px;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 14px;
          text-align: left;
        }

        .sidebar-item:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white;
          transform: translateX(5px);
        }

        .sidebar-item.active {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
        }

        .sidebar-icon {
          flex-shrink: 0;
        }

        .sidebar-footer {
          padding: 20px 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .logout-btn:hover {
          background: rgba(255, 107, 107, 0.1);
          color: #ff6b6b;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .sidebar {
            width: 80px;
          }

          .sidebar.collapsed {
            width: 60px;
          }

          .sidebar-header {
            padding: 15px 8px;
          }

          .sidebar-toggle {
            display: none;
          }

          .sidebar-nav {
            padding: 15px 8px;
          }

          .sidebar-item {
            padding: 12px;
            justify-content: center;
          }

          .sidebar-item span {
            display: none;
          }

          .sidebar-footer {
            padding: 15px 8px;
          }
        }

        @media (max-width: 480px) {
          .sidebar {
            width: 60px;
          }

          .sidebar.collapsed {
            width: 60px;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default Sidebar;
