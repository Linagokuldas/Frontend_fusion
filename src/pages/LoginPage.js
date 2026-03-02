import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import GalaxyBackground from '../components/GalaxyBackground';
import Globe from '../components/Globe';
import '../styles/theme.css';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate authentication delay
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="login-container">
      <GalaxyBackground />
      
      <div className="login-split">
        {/* Left Side - Login Form */}
        <motion.div 
          className="login-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="login-content">
            {/* Logo and Title */}
            <motion.div 
              className="logo-section"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="logo">
                <Shield size={48} className="logo-icon" />
              </div>
              <h1 className="app-title">AI Scam Defender</h1>
              <p className="app-tagline">Your AI Shield Against Digital Fraud</p>
            </motion.div>

            {/* Login Card */}
            <motion.div 
              className="glass-card login-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="login-title">Welcome Back</h2>
              <p className="login-subtitle">Sign in to protect your digital life</p>

              <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group">
                  <Mail size={20} className="form-icon" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <Lock size={20} className="form-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Password"
                    className="form-input"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                <div className="form-options">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                    />
                    <span className="checkmark"></span>
                    Remember me
                  </label>
                  <a href="#" className="forgot-link">Forgot password?</a>
                </div>

                <button 
                  type="submit" 
                  className="btn-primary login-btn"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="loading-spinner"></div>
                  ) : (
                    <>
                      Sign In
                      <ArrowRight size={20} />
                    </>
                  )}
                </button>
              </form>

              <div className="signup-link">
                <p>Don't have an account? <a href="/signup">Sign up</a></p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side - Globe */}
        <motion.div 
          className="login-right"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Globe />
        </motion.div>
      </div>

      <style jsx>{`
        .login-container {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
        }

        .login-split {
          display: flex;
          min-height: 100vh;
          position: relative;
          z-index: 1;
        }

        .login-left {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
          max-width: 600px;
        }

        .login-right {
          flex: 1;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-content {
          width: 100%;
          max-width: 400px;
        }

        .logo-section {
          text-align: center;
          margin-bottom: 40px;
        }

        .logo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 20px;
          margin-bottom: 20px;
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        }

        .logo-icon {
          color: white;
        }

        .app-title {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 8px;
          background: linear-gradient(135deg, #667eea, #00d4ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .app-tagline {
          color: rgba(255, 255, 255, 0.7);
          font-size: 16px;
        }

        .login-card {
          padding: 40px;
          text-align: center;
        }

        .login-title {
          font-size: 28px;
          font-weight: 600;
          margin-bottom: 8px;
          color: white;
        }

        .login-subtitle {
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 32px;
        }

        .login-form {
          text-align: left;
        }

        .form-group {
          position: relative;
          margin-bottom: 24px;
        }

        .form-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255, 255, 255, 0.5);
        }

        .form-input {
          padding-left: 48px;
          padding-right: 48px;
        }

        .password-toggle {
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.5);
          cursor: pointer;
          padding: 4px;
        }

        .password-toggle:hover {
          color: white;
        }

        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 8px;
          color: rgba(255, 255, 255, 0.7);
          font-size: 14px;
          cursor: pointer;
        }

        .checkbox-label input[type="checkbox"] {
          display: none;
        }

        .checkmark {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 4px;
          position: relative;
          transition: all 0.3s ease;
        }

        .checkbox-label input[type="checkbox"]:checked + .checkmark {
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-color: #667eea;
        }

        .checkbox-label input[type="checkbox"]:checked + .checkmark::after {
          content: '✓';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: white;
          font-size: 12px;
        }

        .forgot-link {
          color: #00d4ff;
          text-decoration: none;
          font-size: 14px;
        }

        .forgot-link:hover {
          text-decoration: underline;
        }

        .login-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px;
          font-size: 16px;
        }

        .login-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .signup-link {
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .signup-link p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 14px;
        }

        .signup-link a {
          color: #00d4ff;
          text-decoration: none;
          font-weight: 600;
        }

        .signup-link a:hover {
          text-decoration: underline;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .login-split {
            flex-direction: column;
          }

          .login-left {
            max-width: 100%;
            padding: 20px;
          }

          .login-right {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0.3;
            pointer-events: none;
          }

          .login-right > div {
            position: absolute !important;
            top: 50% !important;
            left: 50% !important;
            right: auto !important;
            transform: translate(-50%, -50%) !important;
            width: 300px !important;
            height: 300px !important;
          }

          .app-title {
            font-size: 24px;
          }

          .login-card {
            padding: 24px;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
