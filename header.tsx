import { Shield } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const location = useLocation();
  
  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Scanner', path: '/scanner' },
    { label: 'Dashboard', path: '/analytics' },
    { label: 'Models', path: '/models' },
  ];

  const headerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    backgroundColor: '#ffffff',
    borderBottom: '2px solid #FFD4A3',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    padding: '15px 0'
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    textDecoration: 'none',
    color: 'inherit'
  };

  const brandStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  };

  const titleStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#FF8C42',
    margin: '0'
  };

  const taglineStyle = {
    fontSize: '12px',
    color: '#4A90E2',
    margin: '0'
  };

  const navStyle = {
    display: 'flex',
    gap: '30px',
    listStyle: 'none',
    margin: '0',
    padding: '0'
  };

  return (
    <header style={headerStyle}>
      <div style={containerStyle}>
        {/* Logo and Brand */}
        <Link to="/" style={logoStyle}>
          <Shield size={32} style={{ color: '#FF8C42' }} />
          <div style={brandStyle}>
            <h1 style={titleStyle}>Threatix</h1>
            <p style={taglineStyle}>Intelligent Detection</p>
          </div>
        </Link>

        {/* Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center' }}>
          <ul style={navStyle}>
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    style={{
                      textDecoration: 'none',
                      fontSize: '14px',
                      fontWeight: '500',
                      color: isActive ? '#FF8C42' : '#666666',
                      transition: 'color 0.3s',
                      borderBottom: isActive ? '3px solid #FF8C42' : 'none',
                      paddingBottom: '5px',
                      display: 'block'
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) e.target.style.color = '#FF8C42';
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) e.target.style.color = '#666666';
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
