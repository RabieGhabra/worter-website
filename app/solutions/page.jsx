import Image from "next/image"
import solutionImg from '../assets/images/solution-right-img.png'
import sIcon1 from '../assets/images/sicon1.png'
import sIcon2 from '../assets/images/sicon2.png'
import sIcon3 from '../assets/images/sicon3.png'
import sIcon4 from '../assets/images/sicon4.png'
import RightIcon from '../assets/images/white-right.png'

const Solutions = () =>{
    return(
       <section id="solutions">
        <div className="solution-main-container">
            <div className="wrapper">
                <div className="solution-heading text-center">
                    <h2 className='fs-54 fw-500 text-light'><span className='linear'>Worter</span> is the only Content Management You Need</h2>
                    <p className="text-light fs-20 fw-300">Discover the unparalleled convenience of our content management tool – the only solution you need for seamless control over your digital assets.</p>
                </div>
                <div className="solution-main-content">
                    <div className="solution-left">
                        <div className="solution-box-container">
                            <div className="solution-box">
                                <div className="s-box-content">
                                    <div className="s-box-img">
                                        <Image src={sIcon2} width={70} height={65} alt="" />
                                    </div>
                                    <div className="s-box-heading">
                                        <h4 className="text-light m-0 fs-20">Content Creation</h4>
                                    </div>
                                    <div className="s-box-text">
                                        <p className="text-light fw-300 fs-14">Create and manage content from anywhere to go everywhere</p>
                                    </div>
                                </div>
                                <div className="s-box-button">
                                    <Image src={RightIcon} width={35} height={35} alt="" />
                                </div>
                            </div>
                            <div className="solution-box">
                                <div className="s-box-content">
                                    <div className="s-box-img">
                                        <Image src={sIcon4} width={70} height={65} alt="" />
                                    </div>
                                    <div className="s-box-heading">
                                        <h4 className="text-light m-0 fs-20">Content Creation</h4>
                                    </div>
                                    <div className="s-box-text">
                                        <p className="text-light fw-300 fs-14">Create and manage content from anywhere to go everywhere</p>
                                    </div>
                                </div>
                                <div className="s-box-button">
                                    <Image src={RightIcon} width={35} height={35} alt="" />
                                </div>
                            </div>
                            <div className="solution-box">
                                <div className="s-box-content">
                                    <div className="s-box-img">
                                        <Image src={sIcon3} width={70} height={65} alt="" />
                                    </div>
                                    <div className="s-box-heading">
                                        <h4 className="text-light m-0 fs-20">Content Creation</h4>
                                    </div>
                                    <div className="s-box-text">
                                        <p className="text-light fw-300 fs-14">Create and manage content from anywhere to go everywhere</p>
                                    </div>
                                </div>
                                <div className="s-box-button">
                                    <Image src={RightIcon} width={35} height={35} alt="" />
                                </div>
                            </div>
                            <div className="solution-box">
                                <div className="s-box-content">
                                    <div className="s-box-img">
                                        <Image src={sIcon1} width={70} height={65} alt="" />
                                    </div>
                                    <div className="s-box-heading">
                                        <h4 className="text-light m-0 fs-20">Content Creation</h4>
                                    </div>
                                    <div className="s-box-text">
                                        <p className="text-light fw-300 fs-14">Create and manage content from anywhere to go everywhere</p>
                                    </div>
                                </div>
                                <div className="s-box-button">
                                    <Image src={RightIcon} width={35} height={35} alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="solution-right">
                        <Image src={solutionImg} width={800} height={450} alt="" />
                    </div>
                </div>
            </div>
        </div>
       </section>
    )
}
export default Solutions