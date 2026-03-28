import { Heart, Shield } from 'lucide-react';

export function Footer() {
  const footerStyle = {
    backgroundColor: '#f9f9f9',
    borderTop: '2px solid #FFD4A3',
    color: '#333333',
    padding: '40px 20px',
    marginTop: '60px'
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const topSectionStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '30px',
    marginBottom: '30px',
    flexWrap: 'wrap'
  };

  const brandStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  };

  const textSmallStyle = {
    fontSize: '14px',
    color: '#666666',
    margin: '0'
  };

  const linksStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px',
    borderTop: '1px solid #FFD4A3',
    paddingTop: '30px',
    marginTop: '30px',
    flexWrap: 'wrap'
  };

  const linkStyle = {
    textDecoration: 'none',
    color: '#999999',
    fontSize: '12px',
    transition: 'color 0.3s',
    cursor: 'pointer'
  };

  const bottomTextStyle = {
    textAlign: 'center',
    fontSize: '12px',
    color: '#999999',
    marginTop: '30px'
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        {/* Top Section */}
        <div style={topSectionStyle}>
          {/* Brand */}
          <div style={brandStyle}>
            <Shield size={24} style={{ color: '#FF8C42' }} />
            <div>
              <p style={{ ...textSmallStyle, fontWeight: 'bold', color: '#FF8C42' }}>THREATIX</p>
              <p style={{ ...textSmallStyle }}>Intelligent Detection</p>
            </div>
          </div>

          {/* Developer */}
          <p style={textSmallStyle}>Developed by Bhavana Battula</p>

          {/* Attribution */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={textSmallStyle}>Made with</span>
            <Heart size={16} style={{ color: '#e74c3c' }} fill="#e74c3c" />
            <span style={textSmallStyle}>passion</span>
          </div>
        </div>

        {/* Quick Links */}
        <div style={linksStyle}>
          <a href="#" style={linkStyle} onMouseEnter={(e) => e.target.style.color = '#FF8C42'} onMouseLeave={(e) => e.target.style.color = '#999999'}>
            Privacy Policy
          </a>
          <a href="#" style={linkStyle} onMouseEnter={(e) => e.target.style.color = '#FF8C42'} onMouseLeave={(e) => e.target.style.color = '#999999'}>
            Terms of Service
          </a>
          <a href="#" style={linkStyle} onMouseEnter={(e) => e.target.style.color = '#FF8C42'} onMouseLeave={(e) => e.target.style.color = '#999999'}>
            Security
          </a>
          <a href="#" style={linkStyle} onMouseEnter={(e) => e.target.style.color = '#FF8C42'} onMouseLeave={(e) => e.target.style.color = '#999999'}>
            Support
          </a>
        </div>

        {/* Bottom Text */}
        <div style={bottomTextStyle}>
          Powered by Advanced AI &amp; Machine Learning Technology
        </div>
      </div>
    </footer>
  );
}
