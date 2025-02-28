'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import logo from '../assets/images/worter-logo.png';
import '../assets/css/--component-navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false); // Close menu after clicking
    }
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

          <a onClick={() => scrollToSection('home')}>Home</a>
          <a onClick={() => scrollToSection('about-us')}>About Us</a>
          <a onClick={() => scrollToSection('solutions')}>Solutions</a>
          <a onClick={() => scrollToSection('contact')}>Contact Us</a>
          <a onClick={() => scrollToSection('testimonials')}>Testimonials</a>
          <a onClick={() => scrollToSection('pricing')}>Pricing</a>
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
