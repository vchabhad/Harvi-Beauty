"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <Link href="/" className={styles.logo} onClick={closeMenu}>
        Harvi Beauty
      </Link>
      
      <div className={styles.menuIcon} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </div>

      <div className={`${styles.navLinks} ${menuOpen ? styles.mobileOpen : ''}`}>
        <Link href="/" className={styles.link} onClick={closeMenu}>Home</Link>
        <Link href="/shop" className={styles.link} onClick={closeMenu}>Shop</Link>
        <Link href="/book" className={styles.link} onClick={closeMenu}>Book Appointment</Link>
        <Link href="/admin" className={styles.link} onClick={closeMenu}>Admin Panel</Link>
      </div>
    </nav>
  );
}
