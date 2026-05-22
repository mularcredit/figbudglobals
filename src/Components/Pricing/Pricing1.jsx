import { useState } from "react";
import PricingCard from "../Card/PricingCard";

const Pricing1 = () => {

    const [isActive, setIsActive] = useState('monthly');

    return (
        <section className="pricing-section section-padding pt-0 fix">
        <div className="container">
            <div className="section-title text-center mxw-685 mx-auto">
                <div className="subtitle">
                    Pricing <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
                </div>
                <h2 className="title">Transparent Enterprise Pricing</h2>
                <p className="text">All plans include full onboarding, API integrations, and 24/7 support. Contact us for custom enterprise quotes.
                </p>
            </div>
            <div className="pricing-wrapper style1">
                <div className="tab-section d-flex justify-content-center align-items-center">
                    <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
                        <li className={`nav-item ${isActive === 'monthly' ? 'active' : ''}`} onClick={() => setIsActive('monthly')} role="presentation">
                            <button className="nav-link active" id="pills-monthly-tab" data-bs-toggle="pill"
                                data-bs-target="#pills-monthly" type="button" role="tab" aria-controls="pills-monthly"
                                aria-selected="true">Monthly</button>
                        </li>
                        <li className={`nav-item ${isActive === 'yearly' ? 'active' : ''}`} onClick={() => setIsActive('yearly')}  role="presentation">
                            <button className="nav-link" id="pills-yearly-tab" data-bs-toggle="pill"
                                data-bs-target="#pills-yearly" type="button" role="tab" aria-controls="pills-yearly"
                                aria-selected="false" tabIndex="-1">Yearly</button>
                        </li>
                    </ul>
                </div>
                <div className="tab-content" id="pills-tabContent">
                    <div className={`tab-pane ${isActive === 'monthly' ? 'active' : ''}`} id="pills-monthly" role="tabpanel"
                        aria-labelledby="pills-monthly-tab">
                        <div className="row gy-5">

                            <PricingCard
                                name="Starter"
                                price="KES 25,000"
                                monthly="Per Month"
                                content="Ideal for SMEs getting started with enterprise-grade HCM or lending infrastructure."
                                FeatureList={[
                                    "1 core module (HCM, Lending, or CRM)",
                                    "Up to 50 employees or loan accounts",
                                    "M-Pesa integration included",
                                    "KRA statutory compliance",
                                    "Email & chat support",
                                ]}
                                btnname="Request a Demo"
                                btnurl="/contact"
                            ></PricingCard>

                            <PricingCard
                                name="Growth"
                                price="KES 55,000"
                                monthly="Per Month"
                                content="For growing enterprises requiring multiple integrated modules and higher volumes."
                                FeatureList={[
                                    "3 modules (HCM, Lending, CRM, or Payments)",
                                    "Up to 250 employees or accounts",
                                    "M-Pesa + Pesalink integrations",
                                    "Full KRA, NSSF, NHIF compliance",
                                    "Priority support & onboarding",
                                ]}
                                btnname="Request a Demo"
                                btnurl="/contact"
                            ></PricingCard>

                            <PricingCard
                                name="Enterprise"
                                price="Custom"
                                monthly="Contact us"
                                content="Full-suite institutional infrastructure for large enterprises with complex requirements."
                                FeatureList={[
                                    "All modules — unlimited users",
                                    "Custom API integrations",
                                    "Dedicated account manager",
                                    "24/7 phone & SLA support",
                                    "On-premise or cloud deployment",
                                ]}
                                btnname="Talk to Sales"
                                btnurl="/contact"
                            ></PricingCard>

                        </div>
                    </div>
                    <div className={`tab-pane ${isActive === 'yearly' ? 'active' : ''}`} id="pills-yearly" role="tabpanel" aria-labelledby="pills-yearly-tab">
                        <div className="row gy-5">

                            <PricingCard
                                name="Starter"
                                price="KES 250,000"
                                monthly="Per Year (save 17%)"
                                content="Ideal for SMEs getting started with enterprise-grade HCM or lending infrastructure."
                                FeatureList={[
                                    "1 core module (HCM, Lending, or CRM)",
                                    "Up to 50 employees or loan accounts",
                                    "M-Pesa integration included",
                                    "KRA statutory compliance",
                                    "Email & chat support",
                                ]}
                                btnname="Request a Demo"
                                btnurl="/contact"
                            ></PricingCard>

                            <PricingCard
                                name="Growth"
                                price="KES 550,000"
                                monthly="Per Year (save 17%)"
                                content="For growing enterprises requiring multiple integrated modules and higher volumes."
                                FeatureList={[
                                    "3 modules (HCM, Lending, CRM, or Payments)",
                                    "Up to 250 employees or accounts",
                                    "M-Pesa + Pesalink integrations",
                                    "Full KRA, NSSF, NHIF compliance",
                                    "Priority support & onboarding",
                                ]}
                                btnname="Request a Demo"
                                btnurl="/contact"
                            ></PricingCard>

                            <PricingCard
                                name="Enterprise"
                                price="Custom"
                                monthly="Contact us"
                                content="Full-suite institutional infrastructure for large enterprises with complex requirements."
                                FeatureList={[
                                    "All modules — unlimited users",
                                    "Custom API integrations",
                                    "Dedicated account manager",
                                    "24/7 phone & SLA support",
                                    "On-premise or cloud deployment",
                                ]}
                                btnname="Talk to Sales"
                                btnurl="/contact"
                            ></PricingCard>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
};

export default Pricing1;