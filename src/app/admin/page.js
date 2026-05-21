"use client";

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import { motion } from 'framer-motion';
import { fetchAdminData, deleteAppointment, deleteProduct, addProduct, updateAppointment, updateProduct, updateSeoMetadata } from '../actions';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  const [activeTab, setActiveTab] = useState('appointments'); // 'appointments' or 'products'
  
  const [appointments, setAppointments] = useState([]);
  const [products, setProducts] = useState([]);
  const [seoData, setSeoData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Modals State
  const [editingProduct, setEditingProduct] = useState(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  
  const [editingAppointment, setEditingAppointment] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (password === 'harvi123') { 
      setIsAuthenticated(true);
      loadDashboard();
    } else {
      alert('Incorrect password');
    }
  };

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminData();
      setProducts(data.products);
      setAppointments(data.appointments);
      setSeoData(data.seo);
    } catch (err) {
      console.error(err);
      alert("Error loading dashboard data.");
    }
    setLoading(false);
  };

  // --- APPOINTMENT ACTIONS ---
  const handleUpdateAppointment = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      appointment_date: formData.get('appointment_date'),
      appointment_time: formData.get('appointment_time'),
      status: formData.get('status')
    };

    try {
      await updateAppointment(editingAppointment.id, data);
      setAppointments(appointments.map(a => a.id === editingAppointment.id ? { ...a, ...data } : a));
      setEditingAppointment(null);
    } catch (err) {
      alert("Error updating appointment");
    }
  };

  const handleDeleteAppointment = async (id) => {
    if (confirm("Are you sure you want to delete this appointment?")) {
      try {
        await deleteAppointment(id);
        setAppointments(appointments.filter(a => a.id !== id));
      } catch (err) {
        alert("Error deleting appointment");
      }
    }
  };

  // --- PRODUCT ACTIONS ---
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, formData);
        const updated = {
          ...editingProduct,
          title: formData.get('title'),
          price: parseFloat(formData.get('price')),
          description: formData.get('description'),
          image_url: formData.get('image_url')
        };
        setProducts(products.map(p => p.id === editingProduct.id ? updated : p));
        setEditingProduct(null);
      } else {
        const newProduct = await addProduct(formData);
        setProducts([newProduct, ...products]);
        setIsAddingProduct(false);
      }
    } catch (err) {
      alert("Error saving product");
    }
  };

  const handleDeleteProduct = async (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct(id);
        setProducts(products.filter(p => p.id !== id));
      } catch (err) {
        alert("Error deleting product");
      }
    }
  };

  // --- SEO ACTIONS ---
  const handleSaveSeo = async (e, route) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      title: formData.get('title'),
      description: formData.get('description'),
      keywords: formData.get('keywords'),
      og_image: formData.get('og_image')
    };
    try {
      await updateSeoMetadata(route, data);
      setSeoData(seoData.map(s => s.page_route === route ? { ...s, ...data } : s));
      alert("SEO updated successfully!");
    } catch (err) {
      alert("Error updating SEO");
    }
  };

  // --- FILTERING LOGIC ---
  const filteredAppointments = appointments.filter(appt => {
    const matchesSearch = appt.client_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          appt.client_email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || appt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredProducts = products.filter(prod => 
    prod.title.toLowerCase().includes(searchTerm.toLowerCase())
  );


  // --- RENDERS ---
  if (!isAuthenticated) {
    return (
      <div className={styles.loginWrapper}>
        <motion.div className={styles.loginCard} initial={{opacity:0, y:20}} animate={{opacity:1, y:0}}>
          <h2 style={{textAlign: 'center', marginBottom: '20px', color: 'var(--secondary-color)'}}>Admin Login</h2>
          <form onSubmit={handleLogin}>
            <div className={styles.formGroup}>
              <input type="password" placeholder="Enter Admin Password" className={styles.formInput} value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn-primary" style={{width: '100%'}}>Secure Login</button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={styles.adminWrapper}>
      {/* SIDEBAR */}
      <div className={styles.sidebar}>
        <div 
          className={`${styles.sidebarItem} ${activeTab === 'appointments' ? styles.active : ''}`}
          onClick={() => { setActiveTab('appointments'); setSearchTerm(''); }}
        >
          📅 Appointments
        </div>
        <div 
          className={`${styles.sidebarItem} ${activeTab === 'products' ? styles.active : ''}`}
          onClick={() => { setActiveTab('products'); setSearchTerm(''); }}
        >
          🛍️ Products Listing
        </div>
        <div 
          className={`${styles.sidebarItem} ${activeTab === 'seo' ? styles.active : ''}`}
          onClick={() => { setActiveTab('seo'); setSearchTerm(''); }}
        >
          🔍 SEO Manager
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className={styles.adminContent}>
        <div className={styles.adminHeader}>
          <h1 className={styles.adminTitle}>
            {activeTab === 'appointments' ? 'Appointments Dashboard' : activeTab === 'products' ? 'Product Manager' : 'SEO Manager'}
          </h1>
          <div>
            <button className="btn-secondary" onClick={loadDashboard} style={{marginRight: '10px'}}>Refresh Sync</button>
            <button className="btn-secondary" onClick={() => setIsAuthenticated(false)}>Logout</button>
          </div>
        </div>

        {/* --- APPOINTMENTS TAB --- */}
        {activeTab === 'appointments' && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}}>
            <div className={styles.controlsRow}>
              <input 
                type="text" 
                placeholder="Search by name or email..." 
                className={styles.searchBar}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <select 
                className={styles.filterSelect}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div className={styles.tableContainer}>
              <table className={styles.adminTable}>
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Service</th>
                    <th>Date & Time</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.length > 0 ? filteredAppointments.map(appt => (
                    <tr key={appt.id}>
                      <td>
                        <strong>{appt.client_name}</strong><br/>
                        <small style={{color: '#666'}}>{appt.client_phone}</small>
                      </td>
                      <td>{appt.service_type}</td>
                      <td>{appt.appointment_date} <br/> <small>{appt.appointment_time}</small></td>
                      <td>
                        <span className={`${styles.statusPill} ${styles['status-' + (appt.status || 'pending')]}`}>
                          {appt.status || 'pending'}
                        </span>
                      </td>
                      <td>
                        <button className={`${styles.btnAction} ${styles.btnEdit}`} onClick={() => setEditingAppointment(appt)}>Edit</button>
                        <button className={`${styles.btnAction} ${styles.btnDelete}`} onClick={() => handleDeleteAppointment(appt.id)}>Delete</button>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan="5" style={{textAlign: 'center'}}>No appointments found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* --- PRODUCTS TAB --- */}
        {activeTab === 'products' && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}}>
            <div className={styles.controlsRow}>
              <input 
                type="text" 
                placeholder="Search products..." 
                className={styles.searchBar}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="btn-primary" onClick={() => setIsAddingProduct(true)}>+ Add New Product</button>
            </div>

            <div className={styles.tableContainer}>
              <table className={styles.adminTable}>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Product Name</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.length > 0 ? filteredProducts.map(prod => (
                    <tr key={prod.id}>
                      <td>
                        <img src={prod.image_url} alt={prod.title} style={{width: '50px', height: '50px', objectFit: 'cover', borderRadius: '5px'}} />
                      </td>
                      <td>
                        <strong>{prod.title}</strong><br/>
                        <small style={{color: '#666'}}>{prod.description.substring(0, 50)}...</small>
                      </td>
                      <td>${Number(prod.price).toFixed(2)}</td>
                      <td>
                        <button className={`${styles.btnAction} ${styles.btnEdit}`} onClick={() => setEditingProduct(prod)}>Edit</button>
                        <button className={`${styles.btnAction} ${styles.btnDelete}`} onClick={() => handleDeleteProduct(prod.id)}>Delete</button>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan="4" style={{textAlign: 'center'}}>No products found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* --- SEO TAB --- */}
        {activeTab === 'seo' && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}}>
            <p style={{marginBottom: '20px', color: '#666'}}>Manage the meta titles, descriptions, and keywords for each page to improve Google search rankings.</p>
            
            <div className={styles.dashboardGrid}>
              {seoData.map(seo => (
                <div key={seo.page_route} className={styles.card}>
                  <h2 className={styles.cardTitle}>Page: {seo.page_route === '/' ? 'Home' : seo.page_route}</h2>
                  <form onSubmit={(e) => handleSaveSeo(e, seo.page_route)}>
                    <div className={styles.formGroup}>
                      <label className={styles.formLabel}>Meta Title</label>
                      <input name="title" defaultValue={seo.title} className={styles.formInput} required />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.formLabel}>Meta Description</label>
                      <textarea name="description" defaultValue={seo.description} className={styles.formInput} rows="3"></textarea>
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.formLabel}>Keywords</label>
                      <input name="keywords" defaultValue={seo.keywords} className={styles.formInput} placeholder="beauty, salon, makeup..." />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.formLabel}>Social Share Image (URL)</label>
                      <input name="og_image" defaultValue={seo.og_image || ''} className={styles.formInput} placeholder="https://..." />
                      <small style={{color: '#888'}}>Image that appears when link is shared on WhatsApp/Facebook</small>
                    </div>
                    <button type="submit" className="btn-primary" style={{width: '100%'}}>Save SEO</button>
                  </form>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* --- MODALS --- */}
      
      {/* Add/Edit Product Modal */}
      {(isAddingProduct || editingProduct) && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h2 className={styles.modalTitle}>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSaveProduct}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Product Title</label>
                <input name="title" defaultValue={editingProduct?.title || ''} className={styles.formInput} required />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Price ($)</label>
                <input name="price" type="number" step="0.01" defaultValue={editingProduct?.price || ''} className={styles.formInput} required />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Description</label>
                <textarea name="description" defaultValue={editingProduct?.description || ''} className={styles.formInput} rows="3" required></textarea>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Image Upload (Optional)</label>
                <input type="file" name="image_file" accept="image/*" className={styles.formInput} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Or Image URL</label>
                <input name="image_url" defaultValue={editingProduct?.image_url || ''} className={styles.formInput} />
              </div>
              <div className={styles.modalActions}>
                <button type="button" className="btn-secondary" onClick={() => { setIsAddingProduct(false); setEditingProduct(null); }}>Cancel</button>
                <button type="submit" className="btn-primary">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Appointment Modal */}
      {editingAppointment && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h2 className={styles.modalTitle}>Modify Appointment</h2>
            <p style={{marginBottom: '15px'}}><strong>Client:</strong> {editingAppointment.client_name}</p>
            <form onSubmit={handleUpdateAppointment}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Date</label>
                <input type="date" name="appointment_date" defaultValue={editingAppointment.appointment_date} className={styles.formInput} required />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Time</label>
                <input type="time" name="appointment_time" defaultValue={editingAppointment.appointment_time} className={styles.formInput} required />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Status</label>
                <select name="status" defaultValue={editingAppointment.status || 'pending'} className={styles.formInput}>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div className={styles.modalActions}>
                <button type="button" className="btn-secondary" onClick={() => setEditingAppointment(null)}>Cancel</button>
                <button type="submit" className="btn-primary">Update Appointment</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
