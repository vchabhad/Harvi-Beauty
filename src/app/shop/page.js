"use client";

import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import styles from './page.module.css';
import { motion } from 'framer-motion';

const mockProducts = [
  { id: '1', title: 'Rose Gold Glow Serum', price: 45.00, description: 'Achieve a radiant, youthful glow with our signature rose gold infused face serum.', image_url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop' },
  { id: '2', title: 'Luxury Hydrating Cream', price: 65.00, description: 'Deeply moisturizing night cream with hyaluronic acid and natural botanical extracts.', image_url: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=600&auto=format&fit=crop' },
  { id: '3', title: 'Premium Hair Elixir', price: 35.00, description: 'Repair and protect your hair with our lightweight, nutrient-rich hair oil.', image_url: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=600&auto=format&fit=crop' },
  { id: '4', title: 'Velvet Matte Lipstick', price: 25.00, description: 'Long-lasting, non-drying matte lipstick available in our signature "Nude Blush" shade.', image_url: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600&auto=format&fit=crop' }
];

export default function Shop() {
  const [products, setProducts] = useState(mockProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await supabase.from('products').select('*');
        if (data && data.length > 0) {
          setProducts(data);
        }
      } catch (err) {
        console.error("Error fetching products", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const handleOrder = (product) => {
    // Redirect to WhatsApp with a pre-filled message
    const phoneNumber = "1234567890"; // Replace with actual number
    const message = `Hello Harvi Beauty Parlour! I would like to order: ${product.title} ($${product.price}).`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <main className={styles.shopContainer}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className={styles.shopTitle}>Shop Our Products</h1>
        <p className={styles.shopSubtitle}>Take the luxury of our parlour home with you.</p>

        <div className={styles.productGrid}>
          {products.map((product, index) => (
            <motion.div 
              key={product.id} 
              className={styles.productCard}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <img src={product.image_url || 'https://via.placeholder.com/300x250?text=Product'} alt={product.title} className={styles.productImage} />
              <div className={styles.productInfo}>
                <h2 className={styles.productName}>{product.title}</h2>
                <p className={styles.productPrice}>${Number(product.price).toFixed(2)}</p>
                <p className={styles.productDesc}>{product.description}</p>
                <button className={styles.buyBtn} onClick={() => handleOrder(product)}>
                  Order via WhatsApp
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
