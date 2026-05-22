import About1 from "../Components/About/About1";
import FromIdea from "../Components/FromIdea/FromIdea";
import AllFeatures from "../Components/AllFeatures/AllFeatures";
import Brand1 from "../Components/Brand/Brand1";
import Choose1 from "../Components/Choose/Choose1";
import Counter1 from "../Components/Counter/Counter1";
import Cta1 from "../Components/Cta/Cta1";
import Faq1 from "../Components/Faq/Faq1";
import Feature1 from "../Components/Feature/Feature1";
import Feature2 from "../Components/Feature/Feature2";
import HeroBanner1 from "../Components/HeroBanner/HeroBanner1";
import HowWork from "../Components/HowWork/HowWork";
import Pricing1 from "../Components/Pricing/Pricing1";
import Services1 from "../Components/Services/Services1";


const Home = () => {
    return (
        <div>
            <HeroBanner1
                subtitle="<span>Built for African business</span>"
                title="Technology that actually works for your business"
                content="From bulk SMS and web design to enterprise software and AI — we help businesses across East Africa work smarter, communicate better, and grow with confidence."
                btnname="Talk to us"
                btnurl="/contact"
                btntwo="See our services"
                btn2url="/contact"
                cusnumber="20+"
                cuscontent="Happy clients"
                rating="4.9/5"
                ratingcon="Client rating"
                img="/assets/images/intro/introThumb1_1.png"
            ></HeroBanner1>
            <Services1></Services1>
            <Brand1></Brand1>
            <About1
                img1="/assets/images/zira.png"
                subtitle="About Figbud"
                title="Your technology partner in East Africa"
                content="We're a team of builders, designers, consultants, and problem-solvers based in Nairobi. We help businesses of all sizes use technology effectively — from a small business that needs a great website to an enterprise running complex software systems."
                FeatureList={[
                    "Native M-Pesa, Pesalink, and payment integrations.",
                    "Most solutions are live in days, not months.",
                    "Support that's actually there when you need it.",
                ]}
                btnname="Learn more about us"
                btnurl="/about"
            ></About1>
            <HowWork></HowWork>
            <Choose1
                subtitle="Why Figbud"
                title="We understand how business works here"
                content="We're not importing solutions from somewhere else and hoping they fit. Everything we do is shaped around how business actually runs in Kenya and East Africa — the payments, the regulations, the people."
                FeatureList={[
                    "KRA & NSSF Compliant",
                    "M-Pesa Native",
                ]}
                FeatureList2={[
                    "Local data hosting",
                    "24/7 support",
                ]}
                btnname="Work with us"
                btnurl="/contact"
            ></Choose1>
            <Feature1></Feature1>
            <FromIdea></FromIdea>
            <AllFeatures></AllFeatures>
            <Counter1></Counter1>
            <Faq1></Faq1>
            <Feature2></Feature2>
            <Pricing1></Pricing1>
            <Cta1
                subtitle="Ready to start?"
                title="Let's get your business running better."
                content="Whether you need a quick SMS setup or a full enterprise deployment — book a free consultation and we'll figure out the right fit together. No pressure, no jargon."
                btnurl1="/contact"
                btnurl2="/service"
                img="/assets/images/zira.png"
            ></Cta1>
        </div>
    );
};

export default Home;
