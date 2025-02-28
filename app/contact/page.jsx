import Image from "next/image"
import address from '../assets/images/adress-icon.png'
import phone from '../assets/images/phone-icon.png'
import mail from '../assets/images/mail-icon.png'

const Contact = () =>{
    return(
        <section id="contact">
            <div className="contact-container">
                <div className="wrapper">
                    <div className="contact-heading">
                        <h2 className="text-light fs-48 fw-400 text-center">Get In Touch With <span className="linear">Us</span></h2>
                    </div>
                    <div className="contact-info-container">
                        <div className="info-box">
                            <div className="info-box-img">
                                <Image src={phone} width={90} height={90} alt="" />
                            </div>
                            <div className="info-box-content text-center">
                                <p className="linear fs-36 m-0 fw-600">Phone</p>
                                <p className="text-light fs-28">+971 55 327 9516</p>
                            </div>
                        </div>
                        <div className="info-box">
                            <div className="info-box-img">
                                <Image src={mail} width={90} height={90} alt=""/>
                            </div>
                            <div className="info-box-content text-center">
                                <p className="linear fs-36 m-0 fw-600">Mail</p>
                                <p className="text-light fs-28">worter@gmail.com</p>
                            </div>
                        </div>
                        <div className="info-box">
                            <div className="info-box-img">
                                <Image src={address} width={90} height={90} alt="" />
                            </div>
                            <div className="info-box-content text-center">
                                <p className="linear fs-36 m-0 fw-600">Address</p>
                                <p className="text-light fs-28">Unit no 301, Bay Towers, Dubai, UAE</p>
                            </div>
                        </div>
                    </div>
                    <div className="contact-form-map">
                    <div className="contact-box-main">
                        <div className="form-container">
                            <h2>Send Message</h2>
                            <form>
                            <div className="input-group">
                                <input type="text" name="name" placeholder="Name" />
                                <input type="email" name="email" placeholder="Email" />
                            </div>
                            <textarea name="message" rows={15} placeholder="Message"></textarea>
                            <button className="btn btn-linear w-30" type="submit">Send</button>
                            </form>
                        </div>
                        <div className="map-container">
                            <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2906.3794886132973!2d55.27218797913913!3d25.197197364924137!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f432345678901!2sBay%20Tower!5e0!3m2!1sen!2sae!4v1234567890123"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            ></iframe>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Contact