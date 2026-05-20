'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="custom-navbar">
      <div className="navbar-container">
        
        {/* 1. Perfect SVG Logo Integration */}
        <div className="brand-logo-container">
          <Image 
            src="/logo.png" 
            alt="Caryaati Logo" 
            width={160} 
            height={45} 
            className="navbar-logo-img"
            priority
          />
        </div>

        {/* 2. PC / Laptop Links (Desktop view) */}
        <div className="desktop-links-wrapper">
          <Link href="#" className="nav-item-link">Demo Video</Link>
          <Link href="#" className="nav-item-link">Features</Link>
          <Link href="#" className="nav-item-link">Videos</Link>
          <Link href="#" className="nav-item-link">Pricing</Link>
          <Link href="#" className="nav-item-link">Contact Us</Link>
          <Link href="#" className="nav-item-link rent-car-desktop">Rent a Car</Link>
        </div>

        {/* 3. Right Controls */}
        <div className="right-side-controls">
          {/* Custom Yellow Button */}
          <button className="yellow-demo-btn">
            <span className="cart-icon">🛒</span> Get Demo
          </button>

          {/* Responsive Hamburger Icon */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="menu-toggle-icon"
            aria-label="Toggle Menu"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* 4. Mobile Open/Close Dropdown Overlay */}
      {isOpen && (
        <div className="custom-dropdown">
          <div className="dropdown-links-grid">
            <Link href="#" onClick={() => setIsOpen(false)} className="dropdown-link">Demo Video</Link>
            <Link href="#" onClick={() => setIsOpen(false)} className="dropdown-link">Features</Link>
            <Link href="#" onClick={() => setIsOpen(false)} className="dropdown-link">Videos</Link>
            <Link href="#" onClick={() => setIsOpen(false)} className="dropdown-link">Pricing</Link>
            <Link href="#" onClick={() => setIsOpen(false)} className="dropdown-link">Contact Us</Link>
            <Link href="#" onClick={() => setIsOpen(false)} className="dropdown-link rent-car-link">Rent a Car</Link>
          </div>
        </div>
      )}
    </nav>
  );
}