"use client";

import { useState } from 'react';
import { bookAppointment } from '../actions';
import styles from './page.module.css';
import { motion } from 'framer-motion';

export default function BookAppointment() {
  const [formData, setFormData] = useState({
    client_name: '',
    client_email: '',
    client_phone: '',
    service_type: '',
    appointment_date: '',
    appointment_time: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccess(false);

    try {
      // Mock validation
      if (!formData.client_name || !formData.service_type || !formData.appointment_date) {
        throw new Error("Please fill in all required fields.");
      }

      // Supabase insert via Server Action
      await bookAppointment(formData);

      setSuccess(true);
      setFormData({
        client_name: '',
        client_email: '',
        client_phone: '',
        service_type: '',
        appointment_date: '',
        appointment_time: ''
      });
      
    } catch (err) {
      console.error("Booking error:", err);
      setErrorMsg(err.message || 'An error occurred while booking.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.bookContainer}>
      <motion.div 
        className={styles.bookFormCard}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className={styles.bookTitle}>Book an Appointment</h1>
        <p className={styles.bookSubtitle}>Reserve your spot for a premium beauty experience.</p>

        {success && (
          <div className={styles.successMessage}>
            <strong>Success!</strong> Your appointment request has been received. We will confirm shortly.
          </div>
        )}
        
        {errorMsg && (
          <div style={{ color: 'red', marginBottom: '20px', textAlign: 'center' }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Full Name *</label>
            <input type="text" name="client_name" value={formData.client_name} onChange={handleChange} className={styles.formInput} required />
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Email</label>
              <input type="email" name="client_email" value={formData.client_email} onChange={handleChange} className={styles.formInput} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Phone Number *</label>
              <input type="tel" name="client_phone" value={formData.client_phone} onChange={handleChange} className={styles.formInput} required />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Service Type *</label>
            <select name="service_type" value={formData.service_type} onChange={handleChange} className={styles.formSelect} required>
              <option value="" disabled>Select a service...</option>
              <option value="Hair Styling">Hair Styling</option>
              <option value="Bridal Makeup">Bridal Makeup</option>
              <option value="Skin Care">Skin Care & Facials</option>
              <option value="Nail Art">Manicure & Nail Art</option>
              <option value="Other">Other (Please discuss upon confirmation)</option>
            </select>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Date *</label>
              <input type="date" name="appointment_date" value={formData.appointment_date} onChange={handleChange} className={styles.formInput} required />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Preferred Time *</label>
              <input type="time" name="appointment_time" value={formData.appointment_time} onChange={handleChange} className={styles.formInput} required />
            </div>
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? 'Booking...' : 'Confirm Booking'}
          </button>
        </form>
      </motion.div>
    </main>
  );
}
