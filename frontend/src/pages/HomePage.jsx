import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Star, MapPin, Coffee, Trophy, Waves, Clock } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="animate-fade">
      {/* Hero Section */}
      <section style={{
        height: '100vh',
        background: 'linear-gradient(rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 0.6)), url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center',
        position: 'relative'
      }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <p style={{ 
              letterSpacing: '5px', 
              textTransform: 'uppercase', 
              marginBottom: '20px',
              fontSize: '14px',
              color: 'var(--primary)',
              fontWeight: '600'
            }}>Welcome to Grand Luxe</p>
            <h1 style={{ 
              fontSize: 'min(72px, 12vw)', 
              marginBottom: '24px',
              fontStyle: 'italic'
            }}>Where Dreams Meet Elegance</h1>
            <p style={{ 
              fontSize: '20px', 
              maxWidth: '600px', 
              margin: '0 auto 40px',
              opacity: '0.9',
              lineHeight: '1.8'
            }}>
              Discover a world of unparalleled luxury, world-class service, and refined 
              sophistication in the heart of the city's most prestigious district.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <Link to="/booking" className="btn-primary" style={{ padding: '16px 40px' }}>
                Book Your Stay <ChevronRight size={20} />
              </Link>
              <Link to="/services" className="btn-secondary" style={{ padding: '16px 40px', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(5px)' }}>
                Explore Services
              </Link>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          animation: 'bounce 2s infinite'
        }}>
          <Clock size={24} style={{ opacity: 0.6 }} />
        </div>
      </section>

      {/* Featured Section */}
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ fontSize: '48px', marginBottom: '20px' }}>The Grand Experience</h2>
            <div style={{ width: '80px', height: '3px', background: 'var(--primary)', margin: '0 auto' }}></div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '50px',
            alignItems: 'center'
          }}>
            <div>
              <h3 style={{ fontSize: '32px', marginBottom: '24px', color: 'var(--secondary)' }}>Uncompromising Standards of Excellence</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '30px', fontSize: '18px', lineHeight: '1.8' }}>
                Every corner of Grand Luxe is a testament to our commitment to perfection. 
                From our bespoke furniture to our curated art collections, we ensure that 
                your stay is more than just a visit—it's a journey into the extraordinary.
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <div style={{ color: 'var(--primary)' }}><Star fill="var(--primary)" size={18} /></div>
                  <span style={{ fontWeight: '500' }}>5-Star Excellence</span>
                </div>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <div style={{ color: 'var(--primary)' }}><MapPin size={18} /></div>
                  <span style={{ fontWeight: '500' }}>Prime District</span>
                </div>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <div style={{ color: 'var(--primary)' }}><Star size={18} /></div>
                  <span style={{ fontWeight: '500' }}>Wellness Spa</span>
                </div>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <div style={{ color: 'var(--primary)' }}><Trophy size={18} /></div>
                  <span style={{ fontWeight: '500' }}>Award Winning</span>
                </div>
              </div>
            </div>
            
            <div style={{ position: 'relative' }}>
              <div style={{
                background: 'url("https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80")',
                backgroundSize: 'cover',
                borderRadius: '30px 100px 30px 30px',
                minHeight: '500px',
                boxShadow: 'var(--shadow-xl)'
              }}></div>
              <div style={{
                position: 'absolute',
                top: '-30px',
                right: '-30px',
                background: 'var(--gold-gradient)',
                padding: '40px',
                borderRadius: '20px',
                color: 'white',
                zIndex: 1,
                boxShadow: 'var(--shadow-lg)'
              }} className="glass-card">
                <h4 style={{ fontSize: '40px', marginBottom: '5px' }}>25+</h4>
                <p style={{ fontSize: '14px', textTransform: 'uppercase', opacity: 0.9 }}>Years of Luxury</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="bg-soft section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '42px', marginBottom: '15px' }}>Bespoke Offerings</h2>
            <p style={{ color: 'var(--text-muted)' }}>Everything you need for a perfect stay</p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '30px'
          }}>
            {[
              { icon: Coffee, title: 'Gourmet Dining', desc: 'World-class chefs serving global delicacies.' },
              { icon: Waves, title: 'Infinity Pool', desc: 'Relax with a panoramic view of the skyline.' },
              { icon: Star, title: 'Luxury Spa', desc: 'Rejuvenate your senses with expert treatments.' },
              { icon: Clock, title: '24/7 Concierge', desc: 'Personalized service at your fingertips.' }
            ].map((s, i) => (
              <div key={i} className="card" style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '70px', 
                  height: '70px', 
                  background: 'var(--bg-soft)', 
                  borderRadius: '15px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                  color: 'var(--primary)'
                }}>
                  <s.icon size={32} />
                </div>
                <h4 style={{ fontSize: '20px', marginBottom: '12px' }}>{s.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {transform: translateY(0) translateX(-50%);}
          40% {transform: translateY(-10px) translateX(-50%);}
          60% {transform: translateY(-5px) translateX(-50%);}
        }
      `}} />
    </div>
  );
};

export default HomePage;

