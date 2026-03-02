import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, Mail, File, MessageSquare, Shield, Scan, CheckCircle, XCircle, AlertTriangle, Zap } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import TopNavbar from '../components/TopNavbar';
import GalaxyBackground from '../components/GalaxyBackground';
import '../styles/theme.css';
import '../styles/Dashboard.css';

const DashboardPage = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [scanModal, setScanModal] = useState({ isOpen: false, tool: '', result: null });

  const tools = [
    {
      id: 'url-scanner',
      name: 'URL Scanner',
      description: 'Analyze and detect malicious URLs, phishing attempts, and dangerous websites',
      icon: Link,
      color: '#667eea'
    },
    {
      id: 'email-scanner',
      name: 'Email Scanner',
      description: 'Scan emails for phishing, spam, and malicious attachments',
      icon: Mail,
      color: '#00d4ff'
    },
    {
      id: 'file-scanner',
      name: 'File Scanner',
      description: 'Detect malware, viruses, and suspicious files before they harm your system',
      icon: File,
      color: '#ff6b6b'
    },
    {
      id: 'message-scanner',
      name: 'Message Scanner',
      description: 'Analyze text messages for scams, fraud, and suspicious content',
      icon: MessageSquare,
      color: '#ffa726'
    },
    {
      id: 'fraud-detector',
      name: 'Fraud Scheme Detector',
      description: 'Identify common fraud patterns and scam techniques in communications',
      icon: Shield,
      color: '#ab47bc'
    }
  ];

  const generateScanResult = (toolName) => {
    const results = [
      { type: 'safe', label: 'Safe', confidence: 85 + Math.floor(Math.random() * 15), color: '#00b09b' },
      { type: 'scam', label: 'Scam Detected', confidence: 90 + Math.floor(Math.random() * 10), color: '#ff6b6b' },
      { type: 'phishing', label: 'Phishing Attempt', confidence: 75 + Math.floor(Math.random() * 20), color: '#ffa726' },
      { type: 'malicious', label: 'Malicious', confidence: 80 + Math.floor(Math.random() * 15), color: '#ab47bc' }
    ];

    const randomResult = results[Math.floor(Math.random() * results.length)];
    
    const explanations = {
      safe: [
        'No threats detected. This content appears to be safe and legitimate.',
        'Analysis complete. No suspicious patterns or malicious indicators found.',
        'Clean scan result. This content passes all security checks.'
      ],
      scam: [
        'Multiple scam indicators detected. This appears to be a fraudulent attempt.',
        'Warning: Classic scam pattern identified. Exercise extreme caution.',
        'High scam probability detected. Do not engage with this content.'
      ],
      phishing: [
        'Phishing characteristics detected. This may be attempting to steal sensitive information.',
        'Suspicious links and formatting indicate potential phishing activity.',
        'Phishing attempt identified. Verify the source before proceeding.'
      ],
      malicious: [
        'Malicious content detected. This contains harmful elements.',
        'Security threat identified. This content may compromise your system.',
        'Malware indicators found. Immediate action recommended.'
      ]
    };

    return {
      ...randomResult,
      explanation: explanations[randomResult.type][Math.floor(Math.random() * 3)]
    };
  };

  const handleScan = (tool) => {
    setScanModal({ isOpen: true, tool: tool.name, result: null });

    // Simulate scanning process
    setTimeout(() => {
      const result = generateScanResult(tool.name);
      setScanModal({ isOpen: true, tool: tool.name, result });
    }, 2000);
  };

  const closeModal = () => {
    setScanModal({ isOpen: false, tool: '', result: null });
  };

  const getResultIcon = (type) => {
    switch (type) {
      case 'safe':
        return <CheckCircle size={24} />;
      case 'scam':
        return <XCircle size={24} />;
      case 'phishing':
        return <AlertTriangle size={24} />;
      case 'malicious':
        return <Zap size={24} />;
      default:
        return <Shield size={24} />;
    }
  };

  return (
    <div className="dashboard-container">
      <GalaxyBackground />
      
      <Sidebar />
      
      <div className={`main-content ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <TopNavbar />
        
        <div className="dashboard-content">
          {/* Welcome Section */}
          <motion.div 
            className="welcome-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="welcome-title">Welcome back, Lina 👋</h1>
            <p className="welcome-subtitle">Your AI-powered security shield is ready to protect you</p>
          </motion.div>

          {/* Tool Cards Grid */}
          <div className="tools-grid">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <motion.div
                  key={tool.id}
                  className="tool-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="tool-icon" style={{ background: `linear-gradient(135deg, ${tool.color}, ${tool.color}dd)` }}>
                    <Icon size={28} color="white" />
                  </div>
                  
                  <h3 className="tool-name">{tool.name}</h3>
                  <p className="tool-description">{tool.description}</p>
                  
                  <button 
                    className="scan-button"
                    onClick={() => handleScan(tool)}
                  >
                    <Scan size={16} />
                    Scan Now
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scan Result Modal */}
      {scanModal.isOpen && (
        <motion.div 
          className="scan-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
        >
          <motion.div 
            className="scan-modal-content"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="modal-title">{scanModal.tool} Scan</h2>
            
            {!scanModal.result ? (
              <div className="scan-loading">
                <div className="loading-spinner"></div>
                <p className="loading-text">Analyzing content...</p>
              </div>
            ) : (
              <div className="scan-result">
                <div className={`result-badge result-${scanModal.result.type}`}>
                  {getResultIcon(scanModal.result.type)}
                  <span>{scanModal.result.label}</span>
                </div>
                
                <div className="confidence-score">
                  Confidence: {scanModal.result.confidence}%
                </div>
                
                <div className="risk-meter">
                  <div 
                    className="risk-progress"
                    style={{ 
                      width: `${scanModal.result.confidence}%`,
                      background: scanModal.result.color
                    }}
                  ></div>
                </div>
                
                <p className="threat-explanation">
                  {scanModal.result.explanation}
                </p>
                
                <button className="close-modal" onClick={closeModal}>
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}

      <style jsx>{`
        .dashboard-content {
          padding: 0;
        }

        .modal-title {
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 30px;
          color: white;
          text-align: center;
        }

        .scan-loading {
          margin: 40px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .loading-text {
          color: rgba(255, 255, 255, 0.7);
          font-size: 16px;
        }

        .result-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border-radius: 25px;
          font-weight: 600;
          margin-bottom: 20px;
          text-transform: uppercase;
          font-size: 14px;
          color: white;
        }

        .confidence-score {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 20px;
          color: white;
          text-align: center;
        }

        .threat-explanation {
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.6;
          margin-bottom: 30px;
          text-align: center;
          font-size: 16px;
        }

        .close-modal {
          width: 100%;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
          padding: 12px 24px;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 16px;
          font-weight: 600;
        }

        .close-modal:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .dashboard-content {
            padding: 0;
          }

          .welcome-title {
            font-size: 24px;
          }

          .welcome-subtitle {
            font-size: 16px;
          }

          .modal-title {
            font-size: 20px;
          }

          .confidence-score {
            font-size: 24px;
          }

          .threat-explanation {
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
};

export default DashboardPage;
