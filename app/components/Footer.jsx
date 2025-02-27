import React from "react";
import Image from "next/image";
import '../assets/css/--component-footer.css'
import footerlogo from '../assets/images/footer-icon.png'
import fb from '../assets/images/fb.png'
import insta from '../assets/images/insta.png'
import link from '../assets/images/link.png'
import x from '../assets/images/x.png'
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <Image src={footerlogo} width={200} height={70} alt="" />
          <p>
            Worter is a comprehensive content management tool designed to
            streamline your workflow, enhance collaboration, and support global
            reach with multi-language capabilities.
          </p>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <h3>Product</h3>
            <ul>
              <li>What is Worter?</li>
              <li>Use Cases</li>
              <li>What&apos;s New?</li>
              <li>Pricing</li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Docs & Help</h3>
            <ul>
              <li>Documentation</li>
              <li>Training</li>
              <li>FAQs</li>
              <li>Help Center</li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>About Us</h3>
            <ul>
              <li>About Us</li>
              <li>Careers</li>
              <li>Blog</li>
              <li>Newsroom</li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <Image src={fb} width={40} height={40} alt="" />
              <Image src={insta} width={40} height={40} alt="" />
              <Image src={link} width={40} height={40} alt="" />
              <Image src={x} width={40} height={40} alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 Worter. All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
