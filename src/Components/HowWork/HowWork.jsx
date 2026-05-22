import SectionTitle from "../Common/SectionTitle";

const HowWork = () => {
    return (
        <section className="work-process-section section-padding fix">
            <div className="work-process-container-wrapper style1">
                <div className="container">
                    <div className="section-title text-center mxw-565 mx-auto">
                        <SectionTitle
                            SubTitle="How we work"
                            Title="Here's how we get you started"
                        ></SectionTitle>
                    </div>
                    <div className="work-process-wrapper style1">
                        <div className="shape"><img src="/assets/images/shape/workProcessShape1_1.png" alt="shape" /></div>
                        <div className="row">
                            <div className="col-xl-4">
                                <div className="work-process-box style1 wow fadeInUp" data-wow-delay=".2s">
                                    <div className="step">Step 01</div>
                                    <div className="title">We understand your business</div>
                                    <div className="text">A quick conversation where we learn what you do, what's not working, and exactly what you need. No assumptions.</div>
                                </div>
                            </div>
                            <div className="col-xl-4">
                                <div className="work-process-box style1 child2 wow fadeInUp" data-wow-delay=".4s">
                                    <div className="step">Step 02</div>
                                    <div className="title">We build and set up</div>
                                    <div className="text">Our team gets to work. Most solutions are live in days. We keep you in the loop the whole way through.</div>
                                </div>
                            </div>
                            <div className="col-xl-4">
                                <div className="work-process-box style1 wow fadeInUp" data-wow-delay=".6s">
                                    <div className="step">Step 03</div>
                                    <div className="title">You run, we stay with you</div>
                                    <div className="text">After launch, we don't go quiet. Training, support, and ongoing improvements — we're here for the long run.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowWork;