import { useNavigate } from 'react-router-dom';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{ 
      backgroundColor: '#ffffff', 
      color: '#000000',
      width: '100%',
      minHeight: '100vh',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        backgroundColor: '#ffffff',
        color: '#000000'
      }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          marginBottom: '20px',
          color: '#FF8C42'
        }}>
          THREATIX
        </h1>
        <h2 style={{
          fontSize: '28px',
          fontWeight: '600',
          marginBottom: '30px',
          color: '#4A90E2'
        }}>
          AI-Powered Malware Detection Platform
        </h2>
        <p style={{
          fontSize: '18px',
          lineHeight: '1.8',
          marginBottom: '40px',
          color: '#333333',
          maxWidth: '900px'
        }}>
          Welcome to THREATIX, an intelligent detection system powered by advanced machine learning algorithms. 
          Analyze files and detect cyber threats with industry-leading accuracy.
        </p>

        <div style={{
          display: 'flex',
          gap: '20px',
          marginBottom: '60px'
        }}>
          <button 
            onClick={() => navigate('/scanner')}
            style={{
              padding: '12px 30px',
              fontSize: '16px',
              backgroundColor: '#FF8C42',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600'
            }}>
            Scan a File
          </button>
          <button 
            onClick={() => navigate('/analytics')}
            style={{
              padding: '12px 30px',
              fontSize: '16px',
              backgroundColor: '#4A90E2',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600'
            }}>
            View Analytics
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '60px'
        }}>
          <div style={{
            padding: '20px',
            backgroundColor: '#f5f5f5',
            borderRadius: '8px',
            border: '2px solid #FFD4A3'
          }}>
            <h3 style={{ fontSize: '24px', color: '#FF8C42', marginBottom: '10px' }}>99.8%</h3>
            <p style={{ fontSize: '14px', color: '#666666' }}>Detection Accuracy</p>
          </div>
          <div style={{
            padding: '20px',
            backgroundColor: '#f5f5f5',
            borderRadius: '8px',
            border: '2px solid #B3D9FF'
          }}>
            <h3 style={{ fontSize: '24px', color: '#4A90E2', marginBottom: '10px' }}>&lt;2s</h3>
            <p style={{ fontSize: '14px', color: '#666666' }}>Scan Time</p>
          </div>
          <div style={{
            padding: '20px',
            backgroundColor: '#f5f5f5',
            borderRadius: '8px',
            border: '2px solid #9EE09E'
          }}>
            <h3 style={{ fontSize: '24px', color: '#2ECC71', marginBottom: '10px' }}>24/7</h3>
            <p style={{ fontSize: '14px', color: '#666666' }}>Protection</p>
          </div>
        </div>

        <hr style={{ border: '1px solid #FFD4A3', margin: '60px 0' }} />

        <h2 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          marginBottom: '40px',
          color: '#333333',
          textAlign: 'center'
        }}>
          Key Features
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '30px'
        }}>
          <div style={{
            padding: '30px',
            backgroundColor: '#f9f9f9',
            borderRadius: '8px',
            border: '2px solid #FFD4A3'
          }}>
            <h3 style={{ fontSize: '20px', color: '#FF8C42', marginBottom: '15px' }}>AI-Based Detection</h3>
            <p style={{ fontSize: '14px', color: '#666666', lineHeight: '1.6' }}>
              Advanced machine learning algorithms analyze file patterns and behaviors to detect sophisticated threats.
            </p>
          </div>
          <div style={{
            padding: '30px',
            backgroundColor: '#f9f9f9',
            borderRadius: '8px',
            border: '2px solid #B3D9FF'
          }}>
            <h3 style={{ fontSize: '20px', color: '#4A90E2', marginBottom: '15px' }}>High Accuracy</h3>
            <p style={{ fontSize: '14px', color: '#666666', lineHeight: '1.6' }}>
              Industry-leading detection rates with minimal false positives, ensuring reliable protection.
            </p>
          </div>
          <div style={{
            padding: '30px',
            backgroundColor: '#f9f9f9',
            borderRadius: '8px',
            border: '2px solid #9EE09E'
          }}>
            <h3 style={{ fontSize: '20px', color: '#2ECC71', marginBottom: '15px' }}>Web-Based Protection</h3>
            <p style={{ fontSize: '14px', color: '#666666', lineHeight: '1.6' }}>
              Access threat analysis and detection reports from anywhere, anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
