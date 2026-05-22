import About4 from "../Components/About/About4";
import Choose2 from "../Components/Choose/Choose2";
import Choose4 from "../Components/Choose/Choose4";
import BreadCumb from "../Components/Common/BreadCumb";
import HowWork from "../Components/HowWork/HowWork";

const AboutPage = () => {
    return (
        <div>
            <BreadCumb
                bgimg="/assets/images/bg/breadcumgBg.png"
                Title="About Us"
            ></BreadCumb>
            <About4
                img1="/assets/inspired-african-student-glasses-holding-white-laptop-carefree-black-male-freelancer-smiling.png"
                subtitle="About Figbud Global"
                title="Kenya's Leading Integrated Enterprise Software Provider"
                content="Located at St. George's House, Parliament Road, 1st Floor Room 104, Nairobi, we specialize in automation and digital transformation — delivering the compliance infrastructure and operational intelligence that African businesses depend on to scale."
                FeatureList={[
                    "Native M-Pesa, Pesalink, and KRA integrations.",
                    "Trusted by 20+ enterprises across East Africa.",
                    "Core systems deployed and live within 72 hours.",
                ]}
                btnname="Request a Demo"
                btnurl="/contact"
            ></About4>
            <Choose2
               img1="/assets/images/wcu/wcuThumb2_1.png"
               img2="/assets/images/wcu/wcuThumb2_2.png"
               img3="/assets/images/wcu/wcuThumb2_3.png"
               subtitle="Why Figbud Global"
               title="Integrated Ecosystem Built for African Enterprises."
               content="We provide comprehensive systems that work together seamlessly — eliminating data silos between payroll, lending, CRM, and payment infrastructure."
               boximg1="/assets/images/icon/wcuIcon2_1.svg"
               boxtitle1="Integrated Ecosystem"
               boxcontent1="All modules — HCM, lending, CRM, and payments — share a unified data layer, eliminating costly manual reconciliation."
               boximg2="/assets/images/icon/wcuIcon2_2.svg"
               boxtitle2="Local Market Expertise"
               boxcontent2="Native integrations for M-Pesa, KRA iTax, NSSF, NHIF, and Pesalink — built specifically for Kenyan regulatory requirements."
            ></Choose2>
            <HowWork></HowWork>
            <Choose4></Choose4>
        </div>
    );
};

export default AboutPage;
