"use client";

import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { motion } from 'framer-motion';
import { Scissors, Sparkles, Droplet, Heart } from 'lucide-react';
import styles from './page.module.css';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <Image
          src="/hero.png"
          alt="Luxury Beauty Parlour"
          fill
          className={styles.heroBg}
          priority
        />
        <motion.div 
          className={styles.heroContent}
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          <h1 className={styles.heroTitle}>Discover Your Elegance</h1>
          <p className={styles.heroSubtitle}>
            Premium beauty services tailored for you at Harvi Beauty Parlour. 
            Experience luxury, relax, and let us reveal your true glow.
          </p>
          <div className={styles.heroButtons}>
            <Link href="/book" className="btn-primary">Book Appointment</Link>
            <Link href="/shop" className="btn-secondary glass">Shop Products</Link>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className={`section ${styles.services}`}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
        >
          <h2 className="section-title">Our Premium Services</h2>
          
          <motion.div className={styles.servicesGrid} variants={staggerContainer}>
            
            <motion.div className={styles.serviceCard} variants={fadeIn}>
              <Scissors size={40} className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>Hair Styling</h3>
              <p className={styles.serviceDesc}>From elegant cuts to vibrant colors, our expert stylists bring your vision to life.</p>
            </motion.div>

            <motion.div className={styles.serviceCard} variants={fadeIn}>
              <Sparkles size={40} className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>Bridal Makeup</h3>
              <p className={styles.serviceDesc}>Look absolutely stunning on your special day with our signature bridal packages.</p>
            </motion.div>

            <motion.div className={styles.serviceCard} variants={fadeIn}>
              <Droplet size={40} className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>Skin Care</h3>
              <p className={styles.serviceDesc}>Rejuvenating facials and treatments that leave your skin glowing and refreshed.</p>
            </motion.div>

            <motion.div className={styles.serviceCard} variants={fadeIn}>
              <Heart size={40} className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>Nail Art</h3>
              <p className={styles.serviceDesc}>Express yourself with our premium manicures, pedicures, and intricate nail art.</p>
            </motion.div>

          </motion.div>
        </motion.div>
      </section>

      {/* Instagram Feed Section */}
      <section className={`section ${styles.instagram}`}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <h2 className="section-title">Follow @harvi_beauty_parlour</h2>
          <p style={{marginBottom: '30px', color: '#555'}}>Stay updated with our latest transformations and offers.</p>
          
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
            <div className="elfsight-app-728c34f5-bcc4-425d-837d-86ccdc7987d6" data-elfsight-app-lazy></div>
          </div>
          
          <button className="btn-primary" style={{marginTop: '40px'}} onClick={() => window.open('https://www.instagram.com/harvi_beauty_parlour/', '_blank')}>
            View on Instagram
          </button>
        </motion.div>
      </section>

    </main>
  );
}
