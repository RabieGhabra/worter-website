'use-client'
import React from 'react'
import Image from 'next/image'
import aboutUs from '../assets/images/about-img.png'

const AboutUs = () => {
  return (
    <section id="about-us">
      <div className="about-us-container">
        <div className="wrapper">
          <div className="about-us-heading">
            <h2 className="fs-60 fw-500 text-center">What is <span className="linear">Worter?</span></h2>
          </div>
          <div className="about-us-content-container">
            <div className="about-left">
              <p className="fs-20">Welcome to Worter, your ultimate content management solution! At Worter, we are dedicated to revolutionizing the way you handle and showcase your content.</p>
              <p className="fs-20">Whether you&apos;re a business seeking efficient content organization or an individual looking to effortlessly manage your creative projects, we&apos;ve got you covered. </p>
            </div>
            <div className="about-right">
              <Image src={aboutUs} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs