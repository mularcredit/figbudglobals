import { Link } from 'react-router-dom';
import data from '../../Data/services1.json';

const Services1 = () => {
    return (
        <section className="service-section section-padding fix">
            <div className="service-container-wrapper style1">
                <div className="container">
                    <div className="section-title text-center mxw-685 mx-auto mb-5 wow fadeInUp" data-wow-delay=".2s">
                        <div className="subtitle">
                            What we do <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
                        </div>
                        <h2 className="title">Everything your business needs, in one place</h2>
                        <p className="section-desc">From sending a bulk SMS to building a full enterprise platform — we cover the whole spectrum. Pick what you need, or let us help you figure it out.</p>
                    </div>
                    <div className="service-wrapper style1">
                        <div className="row gy-4">
                            {data.map((item, index) => (
                                <div key={index} className="col-xl-4 col-md-6">
                                    <div className="service-box style3 wow fadeInUp" data-wow-delay={`.${(index % 3 + 2)}s`}>
                                        <div className="icon-box style3">
                                            <img src={item.icon} alt="icon" />
                                        </div>
                                        <div className="content">
                                            <h3><Link to="/contact">{item.title}</Link></h3>
                                            <p className="text">{item.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services1;