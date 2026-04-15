import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Trash2, Edit, Plus, Waves, Coffee, Trophy, Star, X, ChevronRight } from 'lucide-react';

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '', price: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await api.get('/services');
      setServices(response.data);
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await api.put(`/services/${currentId}`, formData);
        setIsEditing(false);
      } else {
        await api.post('/services', formData);
      }
      setFormData({ name: '', description: '', price: '' });
      setShowForm(false);
      fetchServices();
    } catch (error) {
      console.error('Error saving service:', error);
    }
  };

  const handleEdit = (service) => {
    setFormData(service);
    setIsEditing(true);
    setCurrentId(service.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this service?')) {
      try {
        await api.delete(`/services/${id}`);
        fetchServices();
      } catch (error) {
        console.error('Error deleting service:', error);
      }
    }
  };

  const getIcon = (name) => {
    const n = name.toLowerCase();
    if (n.includes('pool')) return <Waves size={32} />;
    if (n.includes('food') || n.includes('dining')) return <Coffee size={32} />;
    if (n.includes('sport')) return <Trophy size={32} />;
    if (n.includes('spa')) return <Star size={32} />;
    return <Star size={32} />;
  };

  return (
    <div className="animate-fade">
      {/* Header Section */}
      <section style={{ 
        padding: '120px 0 60px', 
        background: 'var(--secondary-dark)', 
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <p style={{ letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '16px' }}>
            Tailored For You
          </p>
          <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>Exclusive Services & Amenities</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
            Indulge in our curated selection of world-class services designed to make your stay unforgettable.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '32px' }}>Browse Our Services</h2>
            <button 
              onClick={() => { setShowForm(true); setIsEditing(false); setFormData({name:'', description:'', price:''}); }}
              className="btn-primary"
            >
              <Plus size={20} /> Add New Service
            </button>
          </div>

          {/* Service Management Modal/Form */}
          {showForm && (
            <div style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(15, 23, 42, 0.8)',
              backdropFilter: 'blur(8px)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}>
              <div className="glass-card animate-fade" style={{ background: 'white', width: '100%', maxWidth: '500px', padding: '40px', position: 'relative' }}>
                <button 
                  onClick={() => setShowForm(false)}
                  style={{ position: 'absolute', top: '20px', right: '20px', color: 'var(--text-muted)' }}
                >
                  <X size={24} />
                </button>
                
                <h3 style={{ fontSize: '28px', marginBottom: '30px', textAlign: 'center' }}>
                  {isEditing ? 'Update service' : 'Add New Service'}
                </h3>
                
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Service Name</label>
                    <input 
                      placeholder="e.g. Skyline Pool Access" 
                      className="form-input"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea 
                      placeholder="Briefly describe the service..." 
                      className="form-input"
                      rows="3"
                      value={formData.description}
                      onChange={e => setFormData({...formData, description: e.target.value})}
                      style={{ resize: 'none' }}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Price ($)</label>
                    <input 
                      type="number"
                      placeholder="0.00" 
                      className="form-input"
                      value={formData.price}
                      onChange={e => setFormData({...formData, price: e.target.value})}
                      required
                    />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                    {isEditing ? 'Apply Changes' : 'Create Service'}
                  </button>
                </form>
              </div>
            </div>
          )}

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '30px'
          }}>
            {services.map(service => (
              <div key={service.id} className="card" style={{ 
                display: 'flex', 
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: '1px solid #f1f5f9',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  background: 'var(--primary)',
                  color: 'white',
                  padding: '10px 20px',
                  borderRadius: '0 0 0 20px',
                  fontWeight: '700',
                  fontSize: '20px'
                }}>
                  ${service.price}
                </div>
                
                <div>
                  <div style={{ 
                    width: '60px', height: '60px', 
                    background: 'var(--bg-soft)', 
                    borderRadius: '12px', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: '24px', color: 'var(--primary)'
                  }}>
                    {getIcon(service.name)}
                  </div>
                  <h3 style={{ fontSize: '24px', marginBottom: '12px' }}>{service.name}</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '30px', fontSize: '15px' }}>
                    {service.description || "Standard luxury service provided by Grand Luxe professionals."}
                  </p>
                </div>

                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  paddingTop: '20px',
                  borderTop: '1px solid #f1f5f9'
                }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                      onClick={() => handleEdit(service)} 
                      style={{ color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px' }}
                    >
                      <Edit size={16} /> Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(service.id)} 
                      style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px' }}
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                  <ChevronRight size={20} color="var(--primary)" />
                </div>
              </div>
            ))}
            
            {services.length === 0 && (
              <div style={{ 
                gridColumn: '1 / -1', 
                textAlign: 'center', 
                padding: '100px 40px',
                background: 'var(--bg-soft)',
                borderRadius: '20px'
              }}>
                <Star size={48} color="var(--primary)" style={{ marginBottom: '20px', opacity: 0.5 }} />
                <h3 style={{ marginBottom: '10px' }}>No services available</h3>
                <p className="text-muted">Start by adding a new service to showcase your hotel's amenities.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;

