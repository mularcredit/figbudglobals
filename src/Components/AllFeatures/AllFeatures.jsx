const rows = [
    {
        left:  { title: 'Bulk SMS & Automation',      desc: 'Send thousands of messages instantly and automate repetitive workflows — so your team spends time on what actually matters.' },
        right: { title: 'Web Design & Digital Presence', desc: 'Websites that look sharp and convert. Clean, fast, mobile-ready — built to make your first impression count.' },
        isCenter: false,
    },
    {
        left:  { title: 'Enterprise Software',         desc: 'Custom-built platforms for HR, payroll, lending, and fleet — designed around how your business actually operates.' },
        right: { title: 'Agentic AI & MCP Solutions',  desc: 'AI that works for you around the clock — handling queries, making decisions, and completing tasks without constant human input.' },
        isCenter: true,   // logo lives on this row
    },
    {
        left:  { title: 'M-Pesa & API Integrations',  desc: 'Connect your tools, payment systems, and platforms. M-Pesa, bank APIs, third-party software — everything talking to each other.' },
        right: { title: 'ISP & Digital Infrastructure', desc: 'Reliable business-grade internet, cloud setup, and the technical backbone your operations need to run confidently at scale.' },
        isCenter: false,
    },
];

const dot = (side) => (
    <div style={{
        position: 'absolute',
        [side]: 0, top: '50%',
        width: 8, height: 8, borderRadius: '50%',
        background: '#7444FD',
        transform: side === 'left' ? 'translate(-50%, -50%)' : 'translate(50%, -50%)',
        boxShadow: '0 0 8px rgba(116,68,253,0.7)',
        zIndex: 3,
    }} />
);

const FeatureCell = ({ item, align }) => (
    <div style={{
        display: 'flex',
        flexDirection: align === 'right' ? 'row-reverse' : 'row',
        gap: 16,
        alignItems: 'flex-start',
        padding: '28px 0',
        textAlign: align,
    }}>
        <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: 'rgba(116,68,253,0.07)', border: '1px solid rgba(116,68,253,0.18)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="3" fill="#7444FD"/>
                <circle cx="7" cy="7" r="6" stroke="#7444FD" strokeWidth="1" strokeOpacity="0.35"/>
            </svg>
        </div>
        <div>
            <h6 style={{ fontWeight: 500, fontSize: 15, marginBottom: 5, color: '#1a1a2e' }}>{item.title}</h6>
            <p  style={{ fontSize: 13.5, lineHeight: 1.65, color: '#6b6b80', margin: 0 }}>{item.desc}</p>
        </div>
    </div>
);

/* Spine cell — vertical line + horizontal branch + optional logo */
const SpineCell = ({ isCenter, isFirst, isLast }) => (
    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>

        {/* Vertical spine — full height of cell */}
        <div style={{
            position: 'absolute',
            left: '50%', top: 0, bottom: 0,
            width: 1,
            background: isFirst
                ? 'linear-gradient(to bottom, transparent 0%, rgba(116,68,253,0.35) 40%)'
                : isLast
                ? 'linear-gradient(to bottom, rgba(116,68,253,0.35) 60%, transparent 100%)'
                : 'rgba(116,68,253,0.35)',
            transform: 'translateX(-50%)',
            zIndex: 1,
        }} />

        {/* Horizontal branch — full width, at vertical centre */}
        <div style={{
            position: 'absolute',
            left: 0, right: 0, top: '50%',
            height: 1,
            background: 'linear-gradient(to right, rgba(116,68,253,0.55), rgba(116,68,253,0.15) 35%, rgba(116,68,253,0.15) 65%, rgba(116,68,253,0.55))',
            transform: 'translateY(-50%)',
            zIndex: 2,
        }}>
            {dot('left')}
            {dot('right')}
        </div>

        {/* Logo — only on middle row */}
        {isCenter && (
            <div style={{
                position: 'relative', zIndex: 4,
                width: 76, height: 76, borderRadius: '50%',
                border: '1.5px solid rgba(116,68,253,0.3)',
                background: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 24px rgba(116,68,253,0.15), 0 0 0 8px rgba(116,68,253,0.05)',
                alignSelf: 'center',
                margin: 'auto',
            }}>
                <img src="/assets/images/logo/logo.png" alt="Figbud"
                    style={{ width: 44, height: 44, objectFit: 'contain' }} />
            </div>
        )}
    </div>
);

const AllFeatures = () => (
    <section className="all-features-section section-padding fix" style={{ background: '#fafafa' }}>
        <div className="container">
            <div className="section-title text-center mxw-685 mx-auto mb-5 wow fadeInUp" data-wow-delay=".2s">
                <div className="subtitle">
                    What we offer <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
                </div>
                <h2 className="title">All our capabilities, in one place</h2>
                <p className="section-desc">
                    From a single SMS campaign to a full enterprise platform — every capability you need to run and grow your business is here.
                </p>
            </div>

            {/* Row-by-row grid so spine cells are exactly as tall as feature cells */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 110px 1fr' }}>
                {rows.map((row, i) => (
                    <>
                        {/* Left feature */}
                        <div key={`l${i}`} className="wow fadeInUp" data-wow-delay=".2s"
                            style={{ borderBottom: i < 2 ? '1px solid rgba(0,0,0,0.05)' : 'none', paddingRight: 24 }}>
                            <FeatureCell item={row.left} align="left" />
                        </div>

                        {/* Centre spine */}
                        <SpineCell key={`s${i}`} isCenter={row.isCenter} isFirst={i === 0} isLast={i === rows.length - 1} />

                        {/* Right feature */}
                        <div key={`r${i}`} className="wow fadeInUp" data-wow-delay=".3s"
                            style={{ borderBottom: i < 2 ? '1px solid rgba(0,0,0,0.05)' : 'none', paddingLeft: 24 }}>
                            <FeatureCell item={row.right} align="right" />
                        </div>
                    </>
                ))}
            </div>
        </div>
    </section>
);

export default AllFeatures;
