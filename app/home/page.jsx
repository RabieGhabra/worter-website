import Image from 'next/image'
import HeroSec from '../assets/images/hero-secondary.png'
import RightIcon from '../assets/images/right-icon.png'
import '../assets/css/--page-home.css'
const HeroSection = () => {
  return (
    <div className="hero-container">
        <div className="hero-bg-img">
          <div className="wrapper">
            <div className="hero-box">
              <div className="hero-heading">
                <h3 className='fs-70 fw-400 text-light m-0'>Let your Content <span className='linear'>Speak</span> for You</h3>
                <p> Empower your voice and let your content speak volumes – harness the true potential of your message with impactful storytelling at its core. </p>
                <button className='btn'>Get Started Now <Image src={RightIcon} width={28} height={28} alt="" /></button>
              </div>
              <div className="hero-img">
                <Image src={HeroSec} alt="" />
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default HeroSection