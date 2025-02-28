'use client';

import dynamic from 'next/dynamic';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Image from 'next/image';

const Slider = dynamic(() => import('react-slick'), { ssr: false });

const TestimonialsSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2, // Show 3 cards per slide
    slidesToScroll: 1, // Scroll 1 card at a time
    responsive: [
      {
        breakpoint: 1024, // Adjust for medium screens
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768, // Adjust for small screens
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const cards = [
    { image: require('../assets/images/client-img.png'), heading: 'Worter has been a game-changer for our team! Its intuitive interface and powerful features make content management a breeze. ', text: 'David Arthur', subtext: "CEO, AB Solutions" },
    { image: require('../assets/images/client-img.png'), heading: 'Worter has been a game-changer for our team! Its intuitive interface and powerful features make content management a breeze. ', text: 'David Arthur',subtext: "CEO, AB Solutions" },
    { image: require('../assets/images/client-img.png'), heading: 'Worter has been a game-changer for our team! Its intuitive interface and powerful features make content management a breeze. ', text: 'David Arthur',subtext: "CEO, AB Solutions" },
    { image: require('../assets/images/client-img.png'), heading: 'Worter has been a game-changer for our team! Its intuitive interface and powerful features make content management a breeze. ', text: 'David Arthur',subtext: "CEO, AB Solutions" },
    { image: require('../assets/images/client-img.png'), heading: 'Worter has been a game-changer for our team! Its intuitive interface and powerful features make content management a breeze. ', text: 'David Arthur',subtext: "CEO, AB Solutions" },
    { image: require('../assets/images/client-img.png'), heading: 'Worter has been a game-changer for our team! Its intuitive interface and powerful features make content management a breeze. ', text: 'David Arthur',subtext: "CEO, AB Solutions" },
  ];

  return (
    <section id="testimonials">
      <div className="wrapper">
        <div className="card-heading text-center">
          <h2 className='fs-54 fw-500 text-dark'>Voices from Our Valued <span className='linear'>Customers</span></h2>
        </div>
        <Slider {...settings}>
          {cards.map((card, index) => (
            <div key={index} className="card">
              <div className="test-container">
                <div className="test-img">
                  <Image
                    src={card.image}
                    alt={card.heading}
                    width={210}
                    height={280}
                    className="card-image"
                    priority
                    />
                </div>
                <div className="test-content">
                  <h3 className="fs-18 fw-300">{card.heading}</h3>
                  <div className="box-text">
                    <p className="fs-16 fw-300 mb-1 m-0">{card.text}</p>
                    <p className='fs-16 fw-600 m-0'>{card.subtext}</p>
                  </div>
                </div>
                </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default TestimonialsSlider;
