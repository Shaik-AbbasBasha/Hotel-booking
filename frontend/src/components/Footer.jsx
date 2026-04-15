import { Globe2, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--secondary-dark)',
      color: '#94a3b8',
      padding: '80px 0 40px',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '60px',
          marginBottom: '60px'
        }}>
          <div>
            <h3 style={{ color: 'white', fontSize: '24px', marginBottom: '24px', letterSpacing: '1px' }}>GRAND LUXE</h3>
            <p style={{ lineHeight: '1.8', marginBottom: '24px' }}>
              Experience the pinnacle of luxury and comfort in our meticulously designed hotel. 
              Where every stay is a masterpiece of elegance and service.
            </p>
            <div style={{ display: 'flex', gap: '15px' }}>
              {[Globe2, Mail, Phone, MapPin].map((Icon, i) => (
                <a key={i} href="#" style={{ 
                  background: '#1e293b', 
                  padding: '10px', 
                  borderRadius: '10px', 
                  color: 'white',
                  transition: 'var(--transition)'
                }} onMouseOver={e => e.currentTarget.style.background = 'var(--primary)'}
                   onMouseOut={e => e.currentTarget.style.background = '#1e293b'}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: 'white', fontSize: '18px', marginBottom: '24px' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Home', 'Booking', 'Services', 'Contact'].map(link => (
                <li key={link}>
                  <Link to={link === 'Home' ? '/' : `/${link.toLowerCase()}`} style={{ transition: 'var(--transition)' }}
                        onMouseOver={e => e.currentTarget.style.color = 'var(--primary)'}
                        onMouseOut={e => e.currentTarget.style.color = '#94a3b8'}>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', fontSize: '18px', marginBottom: '24px' }}>Contact Info</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <MapPin size={20} color="var(--primary)" />
                <span>123 Luxury Lane, Elite Estate, Metropolis</span>
              </li>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Phone size={20} color="var(--primary)" />
                <span>+1 (234) 567-890</span>
              </li>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Mail size={20} color="var(--primary)" />
                <span>concierge@grandluxe.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', fontSize: '18px', marginBottom: '24px' }}>Newsletter</h4>
            <p style={{ marginBottom: '20px' }}>Subscribe to get latest updates and offers.</p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input 
                type="email" 
                placeholder="Your Email" 
                style={{ 
                  background: '#1e293b', 
                  border: '1px solid #334155', 
                  padding: '12px', 
                  borderRadius: '8px', 
                  color: 'white',
                  flex: 1
                }} 
              />
              <button className="btn-primary" style={{ padding: '12px' }}>Join</button>
            </div>
          </div>
        </div>

        <div style={{
          textAlign: 'center',
          paddingTop: '40px',
          borderTop: '1px solid #1e293b'
        }}>
          <p style={{ fontSize: '14px' }}>
            &copy; {new Date().getFullYear()} Grand Luxe Hotel. All rights reserved. 
            <span style={{ margin: '0 10px' }}>|</span>
            <a href="#" style={{ color: 'white' }}>Privacy Policy</a>
            <span style={{ margin: '0 10px' }}>|</span>
            <a href="#" style={{ color: 'white' }}>Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

