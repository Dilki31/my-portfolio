import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #1799f0 0%, #e962e9 100%)',
      padding: '15px 0',
      boxShadow: '0 5px 25px rgba(0,0,0,0.2)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: 'auto',
        display: 'flex',
        justifyContent: 'center',
        gap: '25px',
        flexWrap: 'wrap'
      }}>
        <Link 
          to="/" 
          style={{
            color: isActive('/') ? '#f5f4f1' : 'white',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '18px',
            padding: '10px 25px',
            borderRadius: '40px',
            transition: 'all 0.3s ease',
            background: isActive('/') ? 'rgba(255,255,255,0.2)' : 'transparent'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.2)';
            e.target.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            if (!isActive('/')) {
              e.target.style.background = 'transparent';
            }
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Home
        </Link>

        <Link 
          to="/about" 
          style={{
            color: isActive('/about') ? '#f5f4f1' : 'white',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '18px',
            padding: '10px 25px',
            borderRadius: '40px',
            transition: 'all 0.3s ease',
            background: isActive('/about') ? 'rgba(255,255,255,0.2)' : 'transparent'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.2)';
            e.target.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            if (!isActive('/about')) {
              e.target.style.background = 'transparent';
            }
            e.target.style.transform = 'translateY(0)';
          }}
        >
          About
        </Link>

        <Link 
          to="/projects" 
          style={{
            color: isActive('/projects') ? '#f5f4f1' : 'white',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '18px',
            padding: '10px 25px',
            borderRadius: '40px',
            transition: 'all 0.3s ease',
            background: isActive('/projects') ? 'rgba(255,255,255,0.2)' : 'transparent'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.2)';
            e.target.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            if (!isActive('/projects')) {
              e.target.style.background = 'transparent';
            }
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Projects
        </Link>

        <Link 
          to="/contact" 
          style={{
            color: isActive('/contact') ? '#f5f4f1' : 'white',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '18px',
            padding: '10px 25px',
            borderRadius: '40px',
            transition: 'all 0.3s ease',
            background: isActive('/contact') ? 'rgba(255,255,255,0.2)' : 'transparent'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.2)';
            e.target.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            if (!isActive('/contact')) {
              e.target.style.background = 'transparent';
            }
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;