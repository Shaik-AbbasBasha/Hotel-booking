import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Trash2, Edit, Calendar, Mail, Phone, Plus, CheckCircle, Info, ArrowRight } from 'lucide-react';

const BookingPage = () => {
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    fromDate: '',
    toDate: '',
    email: '',
    mobileNumber: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await api.get('/bookings');
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await api.put(`/bookings/${currentId}`, formData);
        setIsEditing(false);
        setCurrentId(null);
      } else {
        await api.post('/bookings', formData);
      }
      setFormData({ fromDate: '', toDate: '', email: '', mobileNumber: '' });
      fetchBookings();
    } catch (error) {
      console.error('Error saving booking:', error);
    }
  };

  const handleEdit = (booking) => {
    setFormData(booking);
    setIsEditing(true);
    setCurrentId(booking.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        await api.delete(`/bookings/${id}`);
        fetchBookings();
      } catch (error) {
        console.error('Error deleting booking:', error);
      }
    }
  };

  return (
    <div className="animate-fade">
      {/* Header */}
      <section style={{ 
        padding: '120px 0 60px', 
        background: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.8)), url("https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <p style={{ letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '16px' }}>
            Reservations
          </p>
          <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>Secure Your Stay</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
            Join us for an unforgettable experience. Use the form below to book your luxury suite.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '60px'
          }}>
            {/* Form Column */}
            <div style={{ flex: 1 }}>
              <div className="card" style={{ padding: '40px', borderTop: '5px solid var(--primary)' }}>
                <h2 style={{ fontSize: '28px', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Calendar className="text-gold" /> {isEditing ? 'Update Stay' : 'New Reservation'}
                </h2>
                
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="form-group">
                      <label className="form-label"><Calendar size={16} /> Check-in</label>
                      <input 
                        type="date" 
                        name="fromDate"
                        className="form-input"
                        value={formData.fromDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label"><Calendar size={16} /> Check-out</label>
                      <input 
                        type="date" 
                        name="toDate"
                        className="form-input"
                        value={formData.toDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label"><Mail size={16} /> Guest Email</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="luxury@grandluxe.com"
                      className="form-input"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label"><Phone size={16} /> Mobile Number</label>
                    <input 
                      type="tel" 
                      name="mobileNumber"
                      placeholder="+1 (234) 567-890"
                      className="form-input"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <div style={{ 
                    padding: '20px', 
                    background: 'var(--bg-soft)', 
                    borderRadius: '12px', 
                    marginBottom: '30px',
                    display: 'flex',
                    gap: '15px',
                    alignItems: 'flex-start'
                  }}>
                    <Info size={20} color="var(--primary)" style={{ marginTop: '2px' }} />
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                      All reservations include complementary breakfast and access to the health club.
                    </p>
                  </div>
                  
                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    {isEditing ? 'Apply Changes' : 'Confirm Your Stay'} <ArrowRight size={20} />
                  </button>
                  
                  {isEditing && (
                    <button 
                      type="button" 
                      onClick={() => { setIsEditing(false); setFormData({fromDate:'', toDate:'', email:'', mobileNumber:''}); }}
                      style={{ width: '100%', marginTop: '15px', color: 'var(--text-muted)' }}
                    >
                      Cancel Editing
                    </button>
                  )}
                </form>
              </div>
            </div>

            {/* List Column */}
            <div style={{ flex: 1.5 }}>
              <h2 style={{ fontSize: '32px', marginBottom: '30px' }}>Current Reservations</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {bookings.map((booking) => (
                  <div key={booking.id} className="card" style={{ 
                    padding: '25px', 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '20px'
                  }}>
                    <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
                      <div style={{ 
                        background: 'var(--bg-soft)', 
                        padding: '15px', 
                        borderRadius: '15px',
                        textAlign: 'center',
                        minWidth: '100px'
                      }}>
                        <p style={{ fontSize: '12px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Date range</p>
                        <p style={{ fontWeight: '700', color: 'var(--secondary)' }}>{booking.fromDate}</p>
                        <p style={{ fontSize: '12px' }}>to</p>
                        <p style={{ fontWeight: '700', color: 'var(--secondary)' }}>{booking.toDate}</p>
                      </div>
                      <div>
                        <p style={{ fontWeight: '600', fontSize: '18px', marginBottom: '5px' }}>{booking.email}</p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <Phone size={14} /> {booking.mobileNumber}
                        </p>
                        <div style={{ 
                          display: 'inline-flex', 
                          alignItems: 'center', 
                          gap: '5px', 
                          marginTop: '10px',
                          color: '#10b981',
                          fontSize: '12px',
                          fontWeight: '700',
                          textTransform: 'uppercase',
                          background: '#ecfdf5',
                          padding: '4px 10px',
                          borderRadius: '20px'
                        }}>
                          <CheckCircle size={14} /> Confirmed
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '15px' }}>
                      <button onClick={() => handleEdit(booking)} style={{ color: 'var(--primary)', padding: '10px', borderRadius: '10px', background: 'var(--bg-soft)' }}>
                        <Edit size={20} />
                      </button>
                      <button onClick={() => handleDelete(booking.id)} style={{ color: '#ef4444', padding: '10px', borderRadius: '10px', background: 'var(--bg-soft)' }}>
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
                
                {bookings.length === 0 && (
                  <div style={{ 
                    textAlign: 'center', 
                    padding: '60px', 
                    background: 'var(--bg-soft)', 
                    borderRadius: '20px',
                    border: '2px dashed #e2e8f0'
                  }}>
                    <Calendar size={48} color="#cbd5e1" style={{ marginBottom: '20px' }} />
                    <p style={{ color: 'var(--text-muted)' }}>No reservations found. Be the first to book!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookingPage;

