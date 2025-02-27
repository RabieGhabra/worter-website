'use client'
import Link from 'next/link';
import React, { useState } from 'react';
import Image from 'next/image';
import logo from '../assets/images/worter-logo.png';
import '../assets/css/--component-navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <nav>
      <div className="navbar-container">
        {/* Hamburger button */}
        <button onClick={toggleMenu} className="hamburger-btn">
          ☰
        </button>

        <div className="logo">
          <Image src={logo} width={117} height={70} alt="worter logo" />
        </div>
        <div className={`nav-items ${isMenuOpen ? 'open' : ''}`}>
          {/* Close button for mobile menu */}
          {isMenuOpen && (
            <button className="close-btn" onClick={toggleMenu}>
              ×
            </button>
          )}

          <Link href="/">Home</Link>
          <Link href="/aboutus">About Us</Link>
          <Link href="/solutions">Solutions</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/testimonals">Testimonals</Link>
          <Link href="/pricing">Pricing</Link>
        </div>
      </div>
      {/* Apply blurred background to hero section when menu is open */}
      <div className={`hero-section ${isMenuOpen ? 'blurred-background' : ''}`}>
        {/* Hero section content goes here */}
      </div>
    </nav>
  );
};

export default Navbar;
