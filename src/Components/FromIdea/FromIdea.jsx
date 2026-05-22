import { Link } from 'react-router-dom';

const FromIdea = () => {
    return (
        <section className="from-idea-section section-padding fix" style={{background: '#0a0a0f'}}>
            <div className="container">
                <div className="from-idea-wrapper">
                    <div className="row gy-5 align-items-center justify-content-between">
                        <div className="col-xl-5 col-lg-6">
                            <div className="from-idea-content">
                                <div className="subtitle wow fadeInUp" data-wow-delay=".2s" style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                                    background: 'rgba(116,68,253,0.15)', border: '1px solid rgba(116,68,253,0.3)',
                                    borderRadius: '100px', padding: '6px 16px', marginBottom: '24px',
                                    color: '#a07cfe', fontSize: '14px', fontWeight: 500
                                }}>
                                    <span style={{width: 8, height: 8, borderRadius: '50%', background: '#7444FD', flexShrink: 0, display:'inline-block'}}></span>
                                    How we work
                                </div>
                                <h2 className="wow fadeInUp" data-wow-delay=".3s" style={{
                                    color: '#ffffff', fontSize: 'clamp(32px, 4vw, 52px)',
                                    fontWeight: 400, lineHeight: 1.15, marginBottom: '20px'
                                }}>
                                    From idea<br />
                                    <span style={{color: '#7444FD'}}>to production</span>
                                </h2>
                                <p className="wow fadeInUp" data-wow-delay=".4s" style={{
                                    color: 'rgba(255,255,255,0.55)', fontSize: '17px',
                                    lineHeight: 1.7, marginBottom: '36px', maxWidth: '440px'
                                }}>
                                    We take your business problem and turn it into working software — fast. Most of our clients are live within days, not months.
                                </p>
                                <Link to="/contact" className="theme-btn wow fadeInUp" data-wow-delay=".5s">
                                    Start a project
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M11.6118 3.61182L10.8991 4.32454L14.0706 7.49603H0V8.50398H14.0706L10.8991 11.6754L11.6118 12.3882L16 7.99997L11.6118 3.61182Z" fill="white" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                        <div className="col-xl-6 col-lg-6">
                            <div className="from-idea-steps wow fadeInUp" data-wow-delay=".3s">
                                {[
                                    {
                                        num: '01',
                                        title: 'We listen first',
                                        desc: 'A focused conversation about your business, your problems, and what success looks like. No assumptions.'
                                    },
                                    {
                                        num: '02',
                                        title: 'We scope and design',
                                        desc: 'We define exactly what to build, how long it takes, and what it costs — clearly, before any work starts.'
                                    },
                                    {
                                        num: '03',
                                        title: 'We build and deploy',
                                        desc: 'Our team ships fast. You see progress weekly. Most solutions go live within days of sign-off.'
                                    },
                                    {
                                        num: '04',
                                        title: 'We stay with you',
                                        desc: 'After launch we handle support, improvements, and scaling. You focus on running your business.'
                                    },
                                ].map((step, i) => (
                                    <div key={i} className="from-idea-step" style={{
                                        display: 'flex', gap: '20px', alignItems: 'flex-start',
                                        padding: '20px 0',
                                        borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.07)' : 'none'
                                    }}>
                                        <div style={{
                                            minWidth: '40px', height: '40px', borderRadius: '50%',
                                            border: '1px solid rgba(116,68,253,0.4)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: '#7444FD', fontSize: '13px', fontWeight: 600, flexShrink: 0
                                        }}>
                                            {step.num}
                                        </div>
                                        <div>
                                            <h6 style={{color: '#ffffff', fontWeight: 500, marginBottom: '6px', fontSize: '16px'}}>{step.title}</h6>
                                            <p style={{color: 'rgba(255,255,255,0.45)', fontSize: '14px', lineHeight: 1.65, margin: 0}}>{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FromIdea;
