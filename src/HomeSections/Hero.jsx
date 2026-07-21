export default function Hero({ t, lang }) {
  const bgImage = lang === 'ar' ? 'images/courtoDefaultHeaderAr.jpg' : 'images/courtoDefaultHeaderEn.jpg';

  return (
    <>
      <section className="hero" id="hero">
        <div className="content-box">
          <h1>{t.heroTitle} <span className="highlight">{t.appName}</span></h1>
          <p>{t.heroDescription}</p>
          <a href="#apps" className="hero-btn">{t.heroButton}</a>
        </div>
      </section>

      <style>{`
        .hero { min-height: 90vh; display: flex; align-items: center; padding: 0 80px; background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${bgImage}') no-repeat center center/cover; transition: background 0.5s ease-in-out; }
        [dir="rtl"] .hero { justify-content: flex-start; }
        .content-box { background: rgba(255, 255, 255, 0.95); padding: 50px; border-radius: 24px; max-width: 550px; box-shadow: 0 20px 40px rgba(0,0,0,0.2); backdrop-filter: blur(10px); text-align: start; animation: hero-fade-in 0.8s ease both; }
        @keyframes hero-fade-in { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .highlight { color: var(--primary); }
        .content-box h1 { font-size: clamp(32px, 5vw, 56px); line-height: 1.1; margin-bottom: 20px; color: var(--text-dark); }
        .content-box p { font-size: 1.1rem; color: var(--text-light); margin-bottom: 35px; line-height: 1.6; }
        .hero-btn { display: inline-block; text-decoration: none; background-color: var(--primary); color: white; padding: 12px 24px; font-size: 16px; border-radius: 12px; transition: 0.3s; text-align: center; font-weight: 600; }
        .hero-btn:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(255, 91, 91, 0.3); opacity: 0.9; }
        @media (max-width: 900px) {
          .hero { padding: 20px; justify-content: center !important; text-align: center; }
          .content-box { padding: 30px; text-align: center; }
        }
      `}</style>
    </>
  )
}

