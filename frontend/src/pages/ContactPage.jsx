import React, { useState } from 'react';
import api from '../api/axios';
import { Mail, Phone, User, Send, CheckCircle, MapPin, Globe, Clock, MessageSquare } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/contacts', formData);
      setSubmitted(true);
      setFormData({ name: '', phoneNumber: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div className="animate-fade">
      {/* Header */}
      <section style={{ 
        padding: '120px 0 60px', 
        background: 'var(--secondary-dark)', 
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <p style={{ letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '16px' }}>
            Concierge
          </p>
          <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>Get In Touch</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
            Our dedicated team is available around the clock to ensure your stay exceeds every expectation.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '80px'
          }}>
            {/* Contact Details Column */}
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: '32px', marginBottom: '30px' }}>Connect with Us</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '40px', lineHeight: '1.8' }}>
                Whether you're planning a corporate event, a romantic getaway, or simply have a question, 
                we're here to help. Reach out through any of the channels below.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {[
                  { icon: MapPin, title: 'Our Address', detail: '123 Luxury Lane, Elite Estate, Metropolis 54321' },
                  { icon: Phone, title: 'Reservations', detail: '+1 (800) LUX-STAY (Toll Free)\n+1 (234) 567-890 (Local)' },
                  { icon: Mail, title: 'Email Support', detail: 'concierge@grandluxe.com\nevents@grandluxe.com' }
                ].map((item, i) => (
                  <div key={i} className="card" style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', padding: '30px' }}>
                    <div style={{ 
                      background: 'var(--bg-soft)', 
                      padding: '15px', 
                      borderRadius: '12px',
                      color: 'var(--primary)'
                    }}>
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '20px', marginBottom: '8px' }}>{item.title}</h4>
                      <p style={{ color: 'var(--text-muted)', whiteSpace: 'pre-line', fontSize: '15px' }}>{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Column */}
            <div style={{ flex: 1 }}>
              <div className="glass-card" style={{ padding: '40px', background: 'white', border: '1px solid #f1f5f9' }}>
                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '60px 0' }}>
                    <div style={{ 
                      width: '80px', height: '80px', 
                      background: '#ecfdf5', 
                      borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto 24px',
                      color: '#10b981'
                    }}>
                      <CheckCircle size={48} />
                    </div>
                    <h3 style={{ fontSize: '28px', marginBottom: '12px' }}>Inquiry Received</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>
                      Thank you for reaching out. A member of our concierge team will respond within 24 hours.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)} 
                      className="btn-primary"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 style={{ fontSize: '28px', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <MessageSquare className="text-gold" /> Send a Message
                    </h3>
                    <form onSubmit={handleSubmit}>
                      <div className="form-group">
                        <label className="form-label"><User size={16} /> Full Name</label>
                        <input 
                          type="text" 
                          className="form-input"
                          value={formData.name}
                          onChange={e => setFormData({...formData, name: e.target.value})}
                          placeholder="Abbas Khan"
                          required
                        />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div className="form-group">
                          <label className="form-label"><Phone size={16} /> Phone</label>
                          <input 
                            type="tel" 
                            className="form-input"
                            value={formData.phoneNumber}
                            onChange={e => setFormData({...formData, phoneNumber: e.target.value})}
                            placeholder="+1 (234) 567"
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label"><Mail size={16} /> Email</label>
                          <input 
                            type="email" 
                            className="form-input"
                            value={formData.email}
                            onChange={e => setFormData({...formData, email: e.target.value})}
                            placeholder="abbas@example.com"
                            required
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Message (Optional)</label>
                        <textarea 
                          rows="5"
                          className="form-input"
                          value={formData.message}
                          onChange={e => setFormData({...formData, message: e.target.value})}
                          placeholder="How can we assist you today?"
                          style={{ resize: 'none' }}
                        />
                      </div>
                      <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                        <Send size={20} /> Submit Inquiry
                      </button>
                    </form>
                  </>
                )}
              </div>
              
              {/* Additional Info */}
              <div style={{ 
                marginTop: '30px', 
                display: 'flex', 
                justifyContent: 'center', 
                gap: '40px',
                color: 'var(--text-muted)',
                fontSize: '14px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Clock size={16} /> 24/7 Support
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Globe size={16} /> Multi-lingual Staff
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;

