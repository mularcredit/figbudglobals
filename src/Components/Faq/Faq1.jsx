import { useRef } from "react";
import SectionTitle from "../Common/SectionTitle";
import { useState } from "react";
import { useEffect } from "react";
import data from '../../Data/faq1.json';

const Faq1 = () => {

    const accordionContentRef = useRef(null);
    const [openItemIndex, setOpenItemIndex] = useState(-1);
    const [firstItemOpen, setFirstItemOpen] = useState(true);
  
    const handleItemClick = index => {
      if (index === openItemIndex) {
        setOpenItemIndex(-1);
      } else {
        setOpenItemIndex(index);
      }
    };
    useEffect(() => {
      if (firstItemOpen) {
        setOpenItemIndex(0);
        setFirstItemOpen(false);
      }
    }, [firstItemOpen]);

    const FaqContent = {
        Content:'Real questions, straight answers. Here\'s what businesses usually ask us before getting started — no jargon, no runaround.',
        img1:'/assets/images/faq/faqThumb1_2.png',
        img2:'/assets/images/faq/faqThumb1_1.png'
      }

    return (
        
        <section className="faq-section section-padding fix">
            <div className="container">
                <div className="faq-wrapper style1">
                    <div className="row gy-5 gy-xl-0 gx-60 d-flex align-items-start">
                        <div className="col-xl-6">
                            <div className="faq-content style1">
                                <div className="section-title">
                                    <SectionTitle
                                        SubTitle="FAQs"
                                        Title="Questions we get asked a lot"
                                    ></SectionTitle>                                    
                                    <p className="section-desc wow fadeInUp" data-wow-delay=".6s">{FaqContent.Content}</p>
                                </div>
                                <div className="faq-accordion">
                                    <div className="accordion" id="accordion">
                                    {data.slice(0,3).map((item, index)=>(
                                        <div key={index} className={`accordion-item mb-3 wow fadeInUp ${index === openItemIndex ? "active" : "" }`} data-wow-delay=".3s">
                                            <h5 onClick={() => handleItemClick(index)} className="accordion-header">
                                                <button className="accordion-button collapsed" type="button"
                                                    data-bs-toggle="collapse" data-bs-target="#faq1" aria-expanded="true"
                                                    aria-controls="faq1">
                                                    {item.title}
                                                </button>
                                            </h5>
                                            <div ref={accordionContentRef} id="faq1" className="accordion-collapse collapse" data-bs-parent="#accordion">
                                                <div className="accordion-body">
                                                {item.desc}
                                                </div>
                                            </div>
                                        </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6">
                            <div className="faq-thumb" style={{
                                position:'relative',
                                marginRight:'0',
                                marginLeft:'0'
                            }}>
                                <img className="main-thumb wow fadeInUp" data-wow-delay=".2s"
                                    src="/assets/young-african-american-woman-holding-mobile-phone-isolated-pink-background-looking-sideways-with-doubtful-skeptical-expression.png"
                                    alt="Got questions?"
                                    style={{
                                        width:'100%',
                                        height:'auto',
                                        display:'block',
                                        marginLeft:'0',
                                        borderRadius:'0',
                                        WebkitMaskImage:'linear-gradient(to bottom, black 50%, transparent 100%)',
                                        maskImage:'linear-gradient(to bottom, black 50%, transparent 100%)'
                                    }} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Faq1;