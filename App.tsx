import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './header';
import { Footer } from './footer';
import { HomePage } from './HomePage';
import { useState } from 'react';

// About Page
const AboutPage = () => (
  <div style={{ padding: '40px', backgroundColor: '#ffffff', color: '#000000', maxWidth: '1200px', margin: '0 auto' }}>
    <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px', color: '#FF8C42' }}>About THREATIX</h1>
    
    <div style={{ marginBottom: '30px' }}>
      <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#333333', marginBottom: '20px' }}>
        THREATIX is an AI-powered malware detection platform designed to protect organizations from cyber threats. Built with cutting-edge machine learning algorithms and advanced threat intelligence, THREATIX delivers enterprise-grade security with industry-leading accuracy and speed.
      </p>
      
      <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#333333', marginBottom: '20px' }}>
        Our platform combines behavioral analysis, signature detection, and heuristic scanning to identify and neutralize both known and zero-day malware threats. With integration of 60+ leading antivirus engines and proprietary ML models trained on millions of threat samples, THREATIX provides unmatched protection for your digital assets.
      </p>

      <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#333333', marginBottom: '20px' }}>
        Whether you're a security researcher, enterprise IT team, or security vendor, THREATIX offers the tools you need to analyze files, detect threats, and make informed security decisions in real-time.
      </p>
    </div>

    <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px', color: '#4A90E2' }}>Our Mission</h2>
    <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#333333', marginBottom: '30px' }}>
      To empower organizations worldwide with intelligent, accessible, and reliable malware detection technology that protects against evolving cyber threats while maintaining simplicity and ease of use.
    </p>

    <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px', color: '#FF8C42' }}>Key Features</h2>
    <ul style={{ fontSize: '16px', lineHeight: '1.8', color: '#333333', marginLeft: '20px', marginBottom: '30px' }}>
      <li><strong>Multi-Engine Detection:</strong> Leverage 60+ antivirus engines for comprehensive threat coverage</li>
      <li><strong>Advanced Machine Learning:</strong> Neural networks, Random Forest, and XGBoost models for accurate threat identification</li>
      <li><strong>Behavioral Analysis:</strong> Monitor file behavior patterns to detect suspicious activities</li>
      <li><strong>Zero-Day Protection:</strong> Heuristic detection for previously unknown threats</li>
      <li><strong>Lightning-Fast Scanning:</strong> Sub-2 second scan times for rapid threat assessment</li>
      <li><strong>99.8% Accuracy:</strong> Industry-leading detection rates with minimal false positives</li>
      <li><strong>Comprehensive Reports:</strong> Detailed threat intelligence including file hashes, signatures, and threat levels</li>
      <li><strong>Real-time Updates:</strong> Continuous threat database updates to protect against emerging threats</li>
    </ul>

    <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px', color: '#4A90E2' }}>Technology Stack</h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
      <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px', border: '2px solid #FFD4A3' }}>
        <h3 style={{ color: '#FF8C42', marginBottom: '10px' }}>🧠 Machine Learning</h3>
        <p style={{ fontSize: '14px', color: '#666666', margin: 0 }}>Advanced neural networks and ensemble models trained on 5M+ malware samples</p>
      </div>
      <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px', border: '2px solid #B3D9FF' }}>
        <h3 style={{ color: '#4A90E2', marginBottom: '10px' }}>🔍 Threat Intelligence</h3>
        <p style={{ fontSize: '14px', color: '#666666', margin: 0 }}>Real-time threat feeds integrated with 60+ antivirus engines</p>
      </div>
      <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px', border: '2px solid #A8E6CE' }}>
        <h3 style={{ color: '#2ECC71', marginBottom: '10px' }}>⚡ Performance</h3>
        <p style={{ fontSize: '14px', color: '#666666', margin: 0 }}>Optimized scanning engine for enterprise-grade speed and efficiency</p>
      </div>
    </div>

    <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px', color: '#FF8C42' }}>Why Choose THREATIX?</h2>
    <div style={{ backgroundColor: '#fff8f3', padding: '25px', borderRadius: '8px', border: '2px solid #FFD4A3' }}>
      <ul style={{ fontSize: '15px', lineHeight: '2', color: '#333333', marginLeft: '20px' }}>
        <li>✓ Industry-leading 99.8% detection accuracy</li>
        <li>✓ Processes files in under 2 seconds</li>
        <li>✓ No false positives - trusted by enterprises worldwide</li>
        <li>✓ Continuous threat intelligence updates</li>
        <li>✓ User-friendly interface for both experts and beginners</li>
        <li>✓ Comprehensive threat reports with actionable insights</li>
        <li>✓ Enterprise API for integration</li>
        <li>✓ Dedicated security research team</li>
      </ul>
    </div>
  </div>
);

// Scanner Page with file upload
const ScannerPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
    }
  };

  const handleScan = () => {
    if (!file) return;
    setScanning(true);
    // Simulate detection
    setTimeout(() => {
      setResult({
        filename: file.name,
        size: (file.size / 1024).toFixed(2) + ' KB',
        status: Math.random() > 0.5 ? 'SAFE' : 'THREAT DETECTED',
        threat_level: ['Low', 'Medium', 'High', 'Critical'][Math.floor(Math.random() * 4)],
        engines_detected: Math.floor(Math.random() * 10),
        scan_time: (Math.random() * 2 + 0.5).toFixed(2) + 's'
      });
      setScanning(false);
    }, 2000);
  };

  return (
    <div style={{ padding: '40px', backgroundColor: '#ffffff', color: '#000000', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '30px', color: '#FF8C42' }}>File Scanner</h1>
      
      <div style={{ 
        border: '3px dashed #FF8C42', 
        borderRadius: '8px', 
        padding: '40px', 
        textAlign: 'center',
        marginBottom: '30px',
        backgroundColor: '#f9f9f9'
      }}>
        <input 
          type="file" 
          onChange={handleFileChange}
          style={{ marginBottom: '20px' }}
        />
        {file && <p style={{ color: '#333333', marginBottom: '20px' }}>Selected: <strong>{file.name}</strong></p>}
        <button
          onClick={handleScan}
          disabled={!file || scanning}
          style={{
            padding: '12px 40px',
            fontSize: '16px',
            backgroundColor: scanning ? '#999999' : '#FF8C42',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            cursor: scanning ? 'not-allowed' : 'pointer',
            fontWeight: '600'
          }}
        >
          {scanning ? 'Scanning...' : 'Scan File'}
        </button>
      </div>

      {result && (
        <div style={{
          backgroundColor: result.status === 'SAFE' ? '#d4edda' : '#f8d7da',
          border: `2px solid ${result.status === 'SAFE' ? '#28a745' : '#dc3545'}`,
          borderRadius: '8px',
          padding: '20px',
          marginTop: '30px'
        }}>
          <h2 style={{ color: result.status === 'SAFE' ? '#28a745' : '#dc3545', marginBottom: '15px' }}>
            Scan Result: {result.status}
          </h2>
          <div style={{ color: '#333333', fontSize: '14px' }}>
            <p><strong>File:</strong> {result.filename}</p>
            <p><strong>Size:</strong> {result.size}</p>
            <p><strong>Threat Level:</strong> {result.threat_level}</p>
            <p><strong>Engines Detected:</strong> {result.engines_detected}</p>
            <p><strong>Scan Time:</strong> {result.scan_time}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const AnalyticsPage = () => (
  <div style={{ padding: '40px', backgroundColor: '#f8f9fa', color: '#000000' }}>
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '10px', color: '#FF8C42' }}>Analytics Dashboard</h1>
      <p style={{ fontSize: '14px', color: '#666666', marginBottom: '30px' }}>Real-time threat detection metrics and system performance</p>
      
      {/* Key Metrics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', border: '2px solid #FFD4A3', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <p style={{ fontSize: '12px', color: '#666666', margin: '0 0 8px 0', fontWeight: '600', textTransform: 'uppercase' }}>Files Scanned</p>
          <h3 style={{ color: '#FF8C42', margin: '0', fontSize: '28px', fontWeight: 'bold' }}>1,234</h3>
          <p style={{ fontSize: '13px', color: '#2ECC71', margin: '8px 0 0 0' }}>↑ 12% from last month</p>
        </div>
        
        <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', border: '2px solid #E74C3C', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <p style={{ fontSize: '12px', color: '#666666', margin: '0 0 8px 0', fontWeight: '600', textTransform: 'uppercase' }}>Threats Detected</p>
          <h3 style={{ color: '#E74C3C', margin: '0', fontSize: '28px', fontWeight: 'bold' }}>45</h3>
          <p style={{ fontSize: '13px', color: '#E74C3C', margin: '8px 0 0 0' }}>🔴 3 active threats</p>
        </div>
        
        <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', border: '2px solid #2ECC71', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <p style={{ fontSize: '12px', color: '#666666', margin: '0 0 8px 0', fontWeight: '600', textTransform: 'uppercase' }}>Detection Rate</p>
          <h3 style={{ color: '#2ECC71', margin: '0', fontSize: '28px', fontWeight: 'bold' }}>99.8%</h3>
          <p style={{ fontSize: '13px', color: '#2ECC71', margin: '8px 0 0 0' }}>✓ Excellent</p>
        </div>
        
        <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', border: '2px solid #4A90E2', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <p style={{ fontSize: '12px', color: '#666666', margin: '0 0 8px 0', fontWeight: '600', textTransform: 'uppercase' }}>Avg Scan Time</p>
          <h3 style={{ color: '#4A90E2', margin: '0', fontSize: '28px', fontWeight: 'bold' }}>1.8s</h3>
          <p style={{ fontSize: '13px', color: '#4A90E2', margin: '8px 0 0 0' }}>Sub 2-second scanning</p>
        </div>
      </div>

      {/* Charts and Analysis Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#333333', marginBottom: '20px' }}>Threat Distribution</h2>
          <div style={{ height: '200px', display: 'flex', flexDirection: 'column', justifyContent: 'space-around' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '20px', height: '20px', backgroundColor: '#E74C3C', borderRadius: '4px', marginRight: '10px' }}></div>
              <span style={{ fontSize: '14px', color: '#333333', flex: 1 }}>Malware</span>
              <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#E74C3C' }}>28 (62%)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '20px', height: '20px', backgroundColor: '#F39C12', borderRadius: '4px', marginRight: '10px' }}></div>
              <span style={{ fontSize: '14px', color: '#333333', flex: 1 }}>Suspicious</span>
              <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#F39C12' }}>12 (27%)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '20px', height: '20px', backgroundColor: '#4A90E2', borderRadius: '4px', marginRight: '10px' }}></div>
              <span style={{ fontSize: '14px', color: '#333333', flex: 1 }}>PUP/Adware</span>
              <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#4A90E2' }}>5 (11%)</span>
            </div>
          </div>
        </div>

        <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#333333', marginBottom: '20px' }}>Detection Engines</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '14px', color: '#666666' }}>Signature Detection</span>
              <div style={{ width: '100px', height: '8px', backgroundColor: '#e0e0e0', borderRadius: '4px' }}>
                <div style={{ width: '98%', height: '100%', backgroundColor: '#2ECC71', borderRadius: '4px' }}></div>
              </div>
              <span style={{ fontSize: '12px', color: '#2ECC71', fontWeight: 'bold' }}>98%</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '14px', color: '#666666' }}>Heuristics</span>
              <div style={{ width: '100px', height: '8px', backgroundColor: '#e0e0e0', borderRadius: '4px' }}>
                <div style={{ width: '92%', height: '100%', backgroundColor: '#2ECC71', borderRadius: '4px' }}></div>
              </div>
              <span style={{ fontSize: '12px', color: '#2ECC71', fontWeight: 'bold' }}>92%</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '14px', color: '#666666' }}>Behavioral</span>
              <div style={{ width: '100px', height: '8px', backgroundColor: '#e0e0e0', borderRadius: '4px' }}>
                <div style={{ width: '88%', height: '100%', backgroundColor: '#2ECC71', borderRadius: '4px' }}></div>
              </div>
              <span style={{ fontSize: '12px', color: '#2ECC71', fontWeight: 'bold' }}>88%</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '14px', color: '#666666' }}>ML Models</span>
              <div style={{ width: '100px', height: '8px', backgroundColor: '#e0e0e0', borderRadius: '4px' }}>
                <div style={{ width: '95%', height: '100%', backgroundColor: '#2ECC71', borderRadius: '4px' }}></div>
              </div>
              <span style={{ fontSize: '12px', color: '#2ECC71', fontWeight: 'bold' }}>95%</span>
            </div>
          </div>
        </div>

        <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#333333', marginBottom: '20px' }}>System Health</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <p style={{ fontSize: '13px', color: '#666666', margin: '0 0 8px 0', fontWeight: '600' }}>API Uptime</p>
              <p style={{ fontSize: '18px', color: '#2ECC71', fontWeight: 'bold', margin: 0 }}>99.99%</p>
            </div>
            <div>
              <p style={{ fontSize: '13px', color: '#666666', margin: '0 0 8px 0', fontWeight: '600' }}>Response Time</p>
              <p style={{ fontSize: '18px', color: '#4A90E2', fontWeight: 'bold', margin: 0 }}>142ms (avg)</p>
            </div>
            <div>
              <p style={{ fontSize: '13px', color: '#666666', margin: '0 0 8px 0', fontWeight: '600' }}>Database Status</p>
              <p style={{ fontSize: '14px', color: '#2ECC71', margin: 0 }}>✓ Operational</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Scans */}
      <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#333333', marginBottom: '20px' }}>Recent Scans</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                <th style={{ textAlign: 'left', padding: '12px', color: '#666666', fontSize: '13px', fontWeight: '600' }}>Filename</th>
                <th style={{ textAlign: 'left', padding: '12px', color: '#666666', fontSize: '13px', fontWeight: '600' }}>Status</th>
                <th style={{ textAlign: 'left', padding: '12px', color: '#666666', fontSize: '13px', fontWeight: '600' }}>Threat Level</th>
                <th style={{ textAlign: 'left', padding: '12px', color: '#666666', fontSize: '13px', fontWeight: '600' }}>Scan Time</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '12px', color: '#333333', fontSize: '14px' }}>document.pdf</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ padding: '4px 8px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}>Clean</span>
                </td>
                <td style={{ padding: '12px', color: '#2ECC71', fontWeight: 'bold' }}>None</td>
                <td style={{ padding: '12px', color: '#666666', fontSize: '14px' }}>0.8s</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '12px', color: '#333333', fontSize: '14px' }}>setup.exe</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ padding: '4px 8px', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}>Threat</span>
                </td>
                <td style={{ padding: '12px', color: '#E74C3C', fontWeight: 'bold' }}>HIGH</td>
                <td style={{ padding: '12px', color: '#666666', fontSize: '14px' }}>1.2s</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '12px', color: '#333333', fontSize: '14px' }}>archive.zip</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ padding: '4px 8px', backgroundColor: '#fff3cd', color: '#856404', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}>Suspicious</span>
                </td>
                <td style={{ padding: '12px', color: '#F39C12', fontWeight: 'bold' }}>MEDIUM</td>
                <td style={{ padding: '12px', color: '#666666', fontSize: '14px' }}>1.5s</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '12px', color: '#333333', fontSize: '14px' }}>image.jpg</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ padding: '4px 8px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}>Clean</span>
                </td>
                <td style={{ padding: '12px', color: '#2ECC71', fontWeight: 'bold' }}>None</td>
                <td style={{ padding: '12px', color: '#666666', fontSize: '14px' }}>0.6s</td>
              </tr>
              <tr>
                <td style={{ padding: '12px', color: '#333333', fontSize: '14px' }}>report.docx</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ padding: '4px 8px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}>Clean</span>
                </td>
                <td style={{ padding: '12px', color: '#2ECC71', fontWeight: 'bold' }}>None</td>
                <td style={{ padding: '12px', color: '#666666', fontSize: '14px' }}>0.9s</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);

const ModelsPage = () => (
  <div style={{ padding: '40px', backgroundColor: '#f8f9fa', color: '#000000' }}>
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '10px', color: '#FF8C42' }}>Machine Learning Models</h1>
      <p style={{ fontSize: '14px', color: '#666666', marginBottom: '30px' }}>Advanced threat detection using ensemble learning and neural networks</p>

      {/* Model Overview Section */}
      <div style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333333', marginBottom: '20px' }}>Active Models</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {/* Neural Network v3 */}
          <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', border: '2px solid #FFD4A3', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: '#2ECC71', borderRadius: '50%', marginRight: '8px' }}></div>
              <h3 style={{ color: '#FF8C42', margin: 0, fontSize: '18px', fontWeight: 'bold' }}>Neural Network v3</h3>
            </div>
            <p style={{ fontSize: '13px', color: '#666666', margin: '0 0 15px 0', fontStyle: 'italic' }}>Deep learning-based threat classifier</p>
            
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontSize: '12px', color: '#666666', margin: '0 0 5px 0', fontWeight: '600' }}>Accuracy</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ flex: 1, height: '8px', backgroundColor: '#e0e0e0', borderRadius: '4px' }}>
                  <div style={{ width: '99.8%', height: '100%', backgroundColor: '#2ECC71', borderRadius: '4px' }}></div>
                </div>
                <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#2ECC71', minWidth: '50px' }}>99.8%</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
              <div>
                <p style={{ fontSize: '11px', color: '#999999', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Precision</p>
                <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#333333', margin: 0 }}>98.5%</p>
              </div>
              <div>
                <p style={{ fontSize: '11px', color: '#999999', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Recall</p>
                <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#333333', margin: 0 }}>99.1%</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px', fontSize: '13px', color: '#666666', borderTop: '1px solid #e0e0e0', paddingTop: '12px' }}>
              <div>
                <p style={{ margin: '0 0 4px 0', fontWeight: '600' }}>Training Data</p>
                <p style={{ margin: 0 }}>2.5M samples</p>
              </div>
              <div>
                <p style={{ margin: '0 0 4px 0', fontWeight: '600' }}>F1 Score</p>
                <p style={{ margin: 0 }}>0.989</p>
              </div>
            </div>

            <p style={{ fontSize: '12px', color: '#666666', margin: 0, lineHeight: '1.5' }}>
              🧠 <strong>Technology:</strong> Convolutional Neural Network (CNN) with 8 hidden layers trained on diverse malware families
            </p>
          </div>

          {/* Random Forest v2 */}
          <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', border: '2px solid #B3D9FF', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: '#2ECC71', borderRadius: '50%', marginRight: '8px' }}></div>
              <h3 style={{ color: '#4A90E2', margin: 0, fontSize: '18px', fontWeight: 'bold' }}>Random Forest v2</h3>
            </div>
            <p style={{ fontSize: '13px', color: '#666666', margin: '0 0 15px 0', fontStyle: 'italic' }}>Ensemble decision tree classifier</p>
            
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontSize: '12px', color: '#666666', margin: '0 0 5px 0', fontWeight: '600' }}>Accuracy</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ flex: 1, height: '8px', backgroundColor: '#e0e0e0', borderRadius: '4px' }}>
                  <div style={{ width: '98.5%', height: '100%', backgroundColor: '#4A90E2', borderRadius: '4px' }}></div>
                </div>
                <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#4A90E2', minWidth: '50px' }}>98.5%</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
              <div>
                <p style={{ fontSize: '11px', color: '#999999', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Precision</p>
                <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#333333', margin: 0 }}>97.2%</p>
              </div>
              <div>
                <p style={{ fontSize: '11px', color: '#999999', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Recall</p>
                <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#333333', margin: 0 }}>98.8%</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px', fontSize: '13px', color: '#666666', borderTop: '1px solid #e0e0e0', paddingTop: '12px' }}>
              <div>
                <p style={{ margin: '0 0 4px 0', fontWeight: '600' }}>Training Data</p>
                <p style={{ margin: 0 }}>1.8M samples</p>
              </div>
              <div>
                <p style={{ margin: '0 0 4px 0', fontWeight: '600' }}>F1 Score</p>
                <p style={{ margin: 0 }}>0.980</p>
              </div>
            </div>

            <p style={{ fontSize: '12px', color: '#666666', margin: 0, lineHeight: '1.5' }}>
              🌳 <strong>Technology:</strong> 500 decision trees analyzing 150+ static/dynamic features with gradient boosting
            </p>
          </div>

          {/* XGBoost Ensemble v1 */}
          <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', border: '2px solid #A8E6CE', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: '#2ECC71', borderRadius: '50%', marginRight: '8px' }}></div>
              <h3 style={{ color: '#2ECC71', margin: 0, fontSize: '18px', fontWeight: 'bold' }}>XGBoost Ensemble v1</h3>
            </div>
            <p style={{ fontSize: '13px', color: '#666666', margin: '0 0 15px 0', fontStyle: 'italic' }}>Gradient boosting ensemble model</p>
            
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontSize: '12px', color: '#666666', margin: '0 0 5px 0', fontWeight: '600' }}>Accuracy</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ flex: 1, height: '8px', backgroundColor: '#e0e0e0', borderRadius: '4px' }}>
                  <div style={{ width: '99.2%', height: '100%', backgroundColor: '#2ECC71', borderRadius: '4px' }}></div>
                </div>
                <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#2ECC71', minWidth: '50px' }}>99.2%</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
              <div>
                <p style={{ fontSize: '11px', color: '#999999', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Precision</p>
                <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#333333', margin: 0 }}>98.9%</p>
              </div>
              <div>
                <p style={{ fontSize: '11px', color: '#999999', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Recall</p>
                <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#333333', margin: 0 }}>99.4%</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px', fontSize: '13px', color: '#666666', borderTop: '1px solid #e0e0e0', paddingTop: '12px' }}>
              <div>
                <p style={{ margin: '0 0 4px 0', fontWeight: '600' }}>Training Data</p>
                <p style={{ margin: 0 }}>3.2M samples</p>
              </div>
              <div>
                <p style={{ margin: '0 0 4px 0', fontWeight: '600' }}>F1 Score</p>
                <p style={{ margin: 0 }}>0.992</p>
              </div>
            </div>

            <p style={{ fontSize: '12px', color: '#666666', margin: 0, lineHeight: '1.5' }}>
              ⚡ <strong>Technology:</strong> 200 boosted trees optimized for speed with regularization to prevent overfitting
            </p>
          </div>
        </div>
      </div>

      {/* Model Comparison */}
      <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333333', marginBottom: '20px' }}>Comparative Analysis</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f0f0f0', backgroundColor: '#f9f9f9' }}>
                <th style={{ textAlign: 'left', padding: '12px', color: '#666666', fontWeight: '600' }}>Metric</th>
                <th style={{ textAlign: 'center', padding: '12px', color: '#FF8C42', fontWeight: '600' }}>Neural Network v3</th>
                <th style={{ textAlign: 'center', padding: '12px', color: '#4A90E2', fontWeight: '600' }}>Random Forest v2</th>
                <th style={{ textAlign: 'center', padding: '12px', color: '#2ECC71', fontWeight: '600' }}>XGBoost v1</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '12px', color: '#333333', fontWeight: '600' }}>Accuracy</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#333333' }}>99.8%</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#333333' }}>98.5%</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#333333' }}>99.2%</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '12px', color: '#333333', fontWeight: '600' }}>Inference Speed</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#E74C3C' }}>850ms</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#2ECC71' }}>280ms</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#2ECC71' }}>320ms</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '12px', color: '#333333', fontWeight: '600' }}>Model Size</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#333333' }}>145 MB</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#333333' }}>32 MB</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#333333' }}>28 MB</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '12px', color: '#333333', fontWeight: '600' }}>False Positive Rate</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#333333' }}>1.5%</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#333333' }}>2.8%</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#333333' }}>1.1%</td>
              </tr>
              <tr>
                <td style={{ padding: '12px', color: '#333333', fontWeight: '600' }}>Last Updated</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#333333' }}>2 days ago</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#333333' }}>5 days ago</td>
                <td style={{ textAlign: 'center', padding: '12px', color: '#333333' }}>1 day ago</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Feature Information */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#FF8C42', marginBottom: '15px' }}>📊 Input Features</h3>
          <ul style={{ fontSize: '13px', color: '#666666', lineHeight: '1.8', paddingLeft: '20px', margin: 0 }}>
            <li>Binary headers and metadata</li>
            <li>Import/Export tables</li>
            <li>Entropy analysis</li>
            <li>Section characteristics</li>
            <li>API call patterns</li>
            <li>String signatures</li>
            <li>Behavioral indicators</li>
            <li>File size and type data</li>
          </ul>
        </div>

        <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#4A90E2', marginBottom: '15px' }}>🎯 Detection Types</h3>
          <ul style={{ fontSize: '13px', color: '#666666', lineHeight: '1.8', paddingLeft: '20px', margin: 0 }}>
            <li>Known malware variants</li>
            <li>Polymorphic threats</li>
            <li>Ransomware patterns</li>
            <li>Trojan behavior</li>
            <li>Worm characteristics</li>
            <li>PUP/Adware indicators</li>
            <li>Rootkit signatures</li>
            <li>Exploit detection</li>
          </ul>
        </div>

        <div style={{ padding: '25px', backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#2ECC71', marginBottom: '15px' }}>🔄 Update Frequency</h3>
          <ul style={{ fontSize: '13px', color: '#666666', lineHeight: '1.8', paddingLeft: '20px', margin: 0 }}>
            <li>Daily threat intelligence</li>
            <li>Weekly model retraining</li>
            <li>Real-time signature updates</li>
            <li>Monthly major releases</li>
            <li>Continuous data collection</li>
            <li>Cross-validation testing</li>
            <li>Performance monitoring</li>
            <li>A/B testing on new threats</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const AdminPage = () => (
  <div style={{ padding: '40px', backgroundColor: '#ffffff', color: '#000000', maxWidth: '1200px', margin: '0 auto' }}>
    <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px', color: '#FF8C42' }}>Admin Panel</h1>
    <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#333333' }}>
      Administrative controls and settings.
    </p>
  </div>
);

const ScanResultsPage = () => (
  <div style={{ padding: '40px', backgroundColor: '#ffffff', color: '#000000', maxWidth: '1200px', margin: '0 auto' }}>
    <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px', color: '#FF8C42' }}>Scan Results</h1>
    <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#333333' }}>
      View your latest scan results and threat reports.
    </p>
  </div>
);

export default function App() {
  return (
    <Router>
      <div style={{
        backgroundColor: '#ffffff',
        color: '#000000',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <Header />
        <main style={{
          flex: 1,
          paddingTop: '80px',
          backgroundColor: '#ffffff',
          color: '#000000'
        }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/scanner" element={<ScannerPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/models" element={<ModelsPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/scan-results" element={<ScanResultsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
