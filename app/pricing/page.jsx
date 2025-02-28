import Image from "next/image"
import icon1 from '../assets/images/icon-1.png'
import icon2 from '../assets/images/icon-2.png'
import icon3 from '../assets/images/icon-3.png'
import icon4 from '../assets/images/icon-4.png'
import check from '../assets/images/check-mark.png'

const Pricing = () =>{
    return(
        <section id="pricing">
            <div className="pricing-container">
                <div className="wrapper">
                    <div className="pricing-heading">
                        <h3 className="text-light text-center fs-48"><span className="linear">Pricing</span> Plans</h3>
                    </div>
                    <div className="pricing-cards-container">
                        <div className="pricing-cards">
                            <div className="card-top-section">
                                <div className="card-top-header">
                                    <div className="card-icon">
                                        <Image src={icon1} width={46} height={46} alt=""/>
                                    </div>
                                    <div className="card-heading">
                                        <p className="text-light fs-20 fw-300">Basic - Starter</p>
                                    </div>
                                </div>
                                <div className="pricing">
                                    <p className="text-light text-center fs-26"><span className="linear fs-42">$19</span><br />/month per user</p>
                                </div>
                                <div className="pricing-button">
                                    <button className="btn w-100">Choose Plan</button>
                                </div>
                            </div>
                            <div className="card-features">
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Single user</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Organization Creation and Management</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Content Grouping by Organization</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Search Functionality</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">One Organization Limit</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Basic Data Formats: Rich Text, Date Time, Boolean, Text, Location, JSON Object, Number, Reference. No Media supported.</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt=""/></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Single user</p></div>
                                </div>
                            </div>
                        </div>
                        <div className="pricing-cards most-popular">
                            <div className="card-top-section">
                                <div className="card-top-header">
                                    <div className="card-icon">
                                        <Image src={icon2} width={46} height={46} alt="" />
                                    </div>
                                    <div className="card-heading">
                                        <p className="text-light fs-20 fw-300">Standard Plan - Pro</p>
                                    </div>
                                </div>
                                <div className="pricing">
                                    <p className="text-light text-center fs-26"><span className="linear fs-42">$19</span><br />/month per user</p>
                                </div>
                                <div className="pricing-button">
                                    <button className="btn w-100">Choose Plan</button>
                                </div>
                            </div>
                            <div className="card-features">
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Single user</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Organization Creation and Management</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Content Grouping by Organization</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Search Functionality</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">One Organization Limit</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Basic Data Formats: Rich Text, Date Time, Boolean, Text, Location, JSON Object, Number, Reference. No Media supported.</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Single user</p></div>
                                </div>
                            </div>
                        </div>
                        <div className="pricing-cards">
                            <div className="card-top-section">
                                <div className="card-top-header">
                                    <div className="card-icon">
                                        <Image src={icon3} width={46} height={46} alt="" />
                                    </div>
                                    <div className="card-heading">
                                        <p className="text-light fs-20 fw-300">Premium Plan - Enterprise</p>
                                    </div>
                                </div>
                                <div className="pricing">
                                    <p className="text-light text-center fs-26"><span className="linear fs-42">$199</span><br />/month per user</p>
                                </div>
                                <div className="pricing-button">
                                    <button className="btn w-100">Choose Plan</button>
                                </div>
                            </div>
                            <div className="card-features">
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">All features from the Standard Plan</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Unlimited Workplace creation limit</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt=""/></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Up to 50 organization creation possible</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Limited to 100 Content Models</p></div>
                                </div>
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Priority Email Support</p></div>
                                </div>
                            </div>
                        </div>
                        <div className="pricing-cards">
                            <div className="card-top-section">
                                <div className="card-top-header">
                                    <div className="card-icon">
                                        <Image src={icon4} width={46} height={46} alt="" />
                                    </div>
                                    <div className="card-heading">
                                        <p className="text-light fs-20 fw-300">Custom Plan - Tailored</p>
                                    </div>
                                </div>
                                <div className="pricing">
                                    <p className="text-light text-center fs-26"><span className="linear fs-42">Custom Pricing</span></p>
                                </div>
                                <div className="pricing-button">
                                    <button className="btn w-100">Choose Plan</button>
                                </div>
                            </div>
                            <div className="card-features">
                                <div className="card-feature-content">
                                    <div className="check-icon"><Image src={check} width={20} height={20} alt="" /></div>
                                    <div className="feature-text fw-300"><p className="text-light p-0 m-0">Contact our sales team for a customized plan that meets your specific organizational requirements.</p></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Pricing