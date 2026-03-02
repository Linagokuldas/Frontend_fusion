import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Mail, Lock, User, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import GalaxyBackground from '../components/GalaxyBackground';
import Globe from '../components/Globe';
import '../styles/theme.css';

const SignupPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate signup delay
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="signup-container">
      <GalaxyBackground />
      
      <div className="signup-split">
        {/* Left Side - Signup Form */}
        <motion.div 
          className="signup-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="signup-content">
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

            {/* Signup Card */}
            <motion.div 
              className="glass-card signup-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="signup-title">Create Account</h2>
              <p className="signup-subtitle">Join us to protect your digital life</p>

              <form onSubmit={handleSubmit} className="signup-form">
                <div className="form-group">
                  <User size={20} className="form-icon" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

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

                <div className="form-group">
                  <Lock size={20} className="form-icon" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm password"
                    className="form-input"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                <button 
                  type="submit" 
                  className="btn-primary signup-btn"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="loading-spinner"></div>
                  ) : (
                    <>
                      Create Account
                      <ArrowRight size={20} />
                    </>
                  )}
                </button>
              </form>

              <div className="login-link">
                <p>Already have an account? <a href="/login">Sign in</a></p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side - Globe */}
        <motion.div 
          className="signup-right"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Globe />
        </motion.div>
      </div>

      <style jsx>{`
        .signup-container {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
        }

        .signup-split {
          display: flex;
          min-height: 100vh;
          position: relative;
          z-index: 1;
        }

        .signup-left {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
          max-width: 600px;
        }

        .signup-right {
          flex: 1;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .signup-content {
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

        .signup-card {
          padding: 40px;
          text-align: center;
        }

        .signup-title {
          font-size: 28px;
          font-weight: 600;
          margin-bottom: 8px;
          color: white;
        }

        .signup-subtitle {
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 32px;
        }

        .signup-form {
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

        .signup-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px;
          font-size: 16px;
        }

        .signup-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .login-link {
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .login-link p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 14px;
        }

        .login-link a {
          color: #00d4ff;
          text-decoration: none;
          font-weight: 600;
        }

        .login-link a:hover {
          text-decoration: underline;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .signup-split {
            flex-direction: column;
          }

          .signup-left {
            max-width: 100%;
            padding: 20px;
          }

          .signup-right {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0.3;
            pointer-events: none;
          }

          .signup-right > div {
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

          .signup-card {
            padding: 24px;
          }
        }
      `}</style>
    </div>
  );
};

export default SignupPage;
