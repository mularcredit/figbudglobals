import FeatureCard from "../Card/FeatureCard";
import SectionTitle from "../Common/SectionTitle";

const Feature1 = () => {
    return (
        <section className="wcu-section section-padding fix">
            <div className="wcu-container-wrapper style1">
                <div className="container">
                    <div className="section-title text-center mxw-685 mx-auto wow fadeInUp" data-wow-delay=".2s">
                        <SectionTitle
                            SubTitle="Why businesses trust us"
                            Title="We get it right — and we stay to make sure it keeps working"
                        ></SectionTitle>
                    </div>
                    <div className="wcu-wrapper style1">
                        <div className="row gy-5 d-flex justify-content-center">
                            <div className="col-xl-4 d-flex justify-content-center">
                                <div className="wcu-content">
                                    <FeatureCard
                                        img="/assets/images/icon/wcuIcon1_1.svg"
                                        title="Always available"
                                        content="Your systems stay up and running. We monitor everything so you never lose business because of downtime."
                                    ></FeatureCard>
                                     <FeatureCard
                                        img="/assets/images/icon/wcuIcon1_2.svg"
                                        title="Fast to deploy"
                                        content="Most of our solutions are live in days, not months. We move quickly because your business cannot afford to wait."
                                    ></FeatureCard>
                                      <FeatureCard
                                        img="/assets/images/icon/wcuIcon1_3.svg"
                                        title="Grows with you"
                                        content="Start where you are. Our systems handle more users, transactions, and complexity as your business grows."
                                    ></FeatureCard>
                                </div>
                            </div>
                            <div className="col-xl-4 d-flex justify-content-center">
                                <div className="wcu-thumb wow fadeInUp" data-wow-delay=".2s">
                                    <div className="main-thumb wow bounceInUp" data-wow-delay=".6s">
                                        <img src="/assets/images/zira.png" alt="Zira dashboard" style={{width:'100%',height:'auto',borderRadius:'12px'}} />
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-4 d-flex justify-content-center justify-content-xl-end">
                                <div className="wcu-content">
                                    <FeatureCard
                                        img="/assets/images/icon/wcuIcon1_4.svg"
                                        title="Built for this market"
                                        content="Designed around how business works in Kenya and East Africa — M-Pesa, local banks, compliance, all covered natively."
                                    ></FeatureCard>
                                    <FeatureCard
                                        img="/assets/images/icon/wcuIcon1_5.svg"
                                        title="Simple to use"
                                        content="We don't build systems that need a manual. Clean interfaces, clear workflows, and proper training for your team."
                                    ></FeatureCard>
                                    <FeatureCard
                                        img="/assets/images/icon/wcuIcon1_6.svg"
                                        title="Real support"
                                        content="You get a real team behind you. We're a phone call away — not just a help ticket number."
                                    ></FeatureCard>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Feature1;