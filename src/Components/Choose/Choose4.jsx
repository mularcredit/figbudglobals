import { Link } from "react-router-dom";

const Choose4 = () => {
    return (
<section className="wcu-section section-padding pt-0 fix">
        <div className="wcu-container-wrapper style3">
            <div className="container">
                <div className="wcu-wrapper style3">
                    <div className="row gy-5 gx-60">
                        <div className="col-xl-6">
                            <div className="wcu-content">
                                <div className="section-title">
                                    <div className="subtitle wow fadeInUp" data-wow-delay=".2s">
                                        Institutional Compliance <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
                                    </div>
                                    <h2 className="title wow fadeInUp" data-wow-delay=".4s">Built to Meet Kenya's Regulatory Standards</h2>
                                    <p className="text1 wow fadeInUp" data-wow-delay=".6s">Our platform is engineered around Kenya's statutory framework — KRA iTax, NSSF Act 2013, NHIF/SHIF, Affordable Housing Levy, and Safaricom M-Pesa security protocols. Every calculation is automatically validated against current regulatory scales.</p>
                                    <p className="text2 wow fadeInUp" data-wow-delay=".8s">Data residency is confined to sovereign-aligned cloud environments, compliant with the Kenya Data Protection Act (2019) and ODPC regulations.</p>
                                </div>
                                <Link className="theme-btn rounded-5 wow fadeInUp" data-wow-delay=".4s" to="/contact">Request a Demo
                                    <svg className="ms-2" xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                        viewBox="0 0 16 16" fill="none">
                                        <g clipPath="url(#clip0_190_64)">
                                            <path
                                                d="M11.6118 3.61182L10.8991 4.32454L14.0706 7.49603H0V8.50398H14.0706L10.8991 11.6754L11.6118 12.3882L16 7.99997L11.6118 3.61182Z"
                                                fill="white" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_190_64">
                                                <rect width="16" height="16" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </Link>
                                <div className="counter-box-wrapper style3">
                                    <div className="counter-box style3 wow fadeInUp" data-wow-delay=".2s">
                                        <div className="counter">
                                            <span className="counter-nubmer">20</span> <span>+</span>
                                        </div>
                                        <p className="text">Enterprise Clients</p>
                                    </div>
                                    <div className="counter-box style3 wow fadeInUp" data-wow-delay=".4s">
                                        <div className="counter">
                                            <span className="counter-nubmer">99</span> <span>%</span>
                                        </div>
                                        <p className="text">Uptime Guarantee</p>
                                    </div>
                                    <div className="counter-box style3 wow fadeInUp" data-wow-delay=".6s">
                                        <div className="counter">
                                            <span className="counter-nubmer">72</span> <span>hrs</span>
                                        </div>
                                        <p className="text">Deployment Time</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6">
                            <div className="wcu-thumb">
                                <div className="main-thumb img-custom-anim-left wow fadeInUp" data-wow-delay=".4s">
                                    <img src="/assets/images/zira.png" alt="Figbud dashboard" style={{width:'100%',height:'auto',borderRadius:'12px'}} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
};

export default Choose4;