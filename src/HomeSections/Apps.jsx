import { FaApple, FaGooglePlay, FaArrowRight, FaArrowLeft } from "react-icons/fa";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Apps({ t, lang }) {
  // Ensure these keys exist in your App.jsx content object
  const steps = [
    t.appsSignUp,
    t.appsChargeWallet,
    t.appsBookField,
    t.appsPlay,
    t.appsReview
  ];

  const isRtl = lang === 'ar';
  const [userRowRef, userRowVisible] = useScrollReveal();
  const [ownerRowRef, ownerRowVisible] = useScrollReveal();

  return (
    <>
      <section className="apps-section" id="apps">
        {/* User App Section */}
        <div ref={userRowRef} className={`app-row ${isRtl ? 'row-reverse' : ''} ${userRowVisible ? 'is-visible' : ''}`}>
          <div className="phone-demo user-phone">
            <img src="images/courtoPhoneDemo.png" alt="User App Demo" />
          </div>
          <div className="app-details">
            <span className="badge">{t.appsBadge}</span>
            <h2 className="highlight">{t.appName}</h2>
            <p>{t.appsHighlight}</p>
            <div className="steps-container">
              {steps.map((step, i) => (
                <div key={i} className="step-item">
                  <div className="step-number">{i + 1}</div>
                  <span className="step-text">{step}</span>
                  {/* Vertical line between numbers */}
                  {i < steps.length - 1 && <div className="step-line"></div>}
                </div>
              ))}
            </div>
            <div className="store-buttons">
              <a href="https://apps.apple.com/us/app/courto-%D9%83%D9%88%D8%B1%D8%AA%D9%88/id6756411738" className="store-btn apple"><FaApple /> App Store</a>
              <a href="https://play.google.com/store/apps/details?id=ly.courto.user&pcampaignid=web_share" className="store-btn google"><FaGooglePlay /> Play Store</a>
            </div>
          </div>
        </div>

        {/* Owner App Section */}
        <div ref={ownerRowRef} className={`app-row reverse-mobile ${isRtl ? '' : 'row-reverse'} ${ownerRowVisible ? 'is-visible' : ''}`}>
          <div className="app-details">
            <span className="badge">{t.appsManagerBadge}</span>
            <h2 className="manager-title">{t.appsManagerName}</h2>
            <div className="owner-card">
              <p>{t.appsManagerHighlight}</p>
            </div>
            <div className="action-buttons">
              <div className="store-buttons">
                <a href="https://apps.apple.com/us/app/courto-manager-%D9%85%D8%AF%D9%8A%D8%B1-%D9%83%D9%88%D8%B1%D8%AA%D9%88/id6756442373" className="store-btn apple"><FaApple /> App Store</a>
                <a href="https://play.google.com/store/apps/details?id=ly.courto.client&pcampaignid=web_share" className="store-btn google"><FaGooglePlay /> Play Store</a>
              </div>
              <a href="#register-field" className="register-link">
                {t.appsRegister} {isRtl ? <FaArrowLeft /> : <FaArrowRight />}
              </a>
            </div>
          </div>
          <div className="phone-demo manager-phone">
            <img src="images/courtoManagerPhoneDemo.png" alt="Owner App Demo" />
          </div>
        </div>
      </section>

      <style>{`
        .apps-section { padding: 100px 80px; background: #fdfdfd; display: flex; flex-direction: column; gap: 120px; overflow: hidden; }
        .app-row { display: flex; align-items: center; gap: 80px; max-width: 1200px; margin: 0 auto; opacity: 0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .app-row.is-visible { opacity: 1; transform: translateY(0); }
        .app-row.row-reverse { flex-direction: row-reverse; }
        .phone-demo img { width: 100%; height: auto; filter: drop-shadow(0 20px 40px rgba(0,0,0,0.1)); }
        .user-phone { width: 340px; }
        .manager-phone { width: 480px; }
        .app-details { flex: 1; text-align: start; }
        .badge { display: inline-block; padding: 6px 18px; background: var(--accent); color: var(--primary); border-radius: 20px; font-size: 14px; font-weight: 800; margin-bottom: 20px; }
        .app-details h2 { font-size: clamp(32px, 4vw, 48px); margin-bottom: 20px; color: var(--text-dark); line-height: 1.2; }
        .highlight { color: var(--primary); text-transform: capitalize; }
        .manager-title { color: #333; }
        .app-details p { line-height: 1.7; color: var(--text-light); font-size: 1.1rem; }
        .owner-card { background: white; padding: 30px; border-radius: 24px; box-shadow: 0 15px 40px rgba(0,0,0,0.06); border-inline-start: 6px solid var(--primary); margin: 30px 0; }
        .steps-container { display: flex; flex-direction: column; gap: 20px; margin: 35px 0; }
        .step-item { display: flex; align-items: center; gap: 18px; position: relative; }
        .step-number { width: 34px; height: 34px; background: var(--primary); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px; z-index: 2; flex-shrink: 0; }
        .step-text { font-size: 17px; color: var(--text-dark); font-weight: 600; }
        .step-line { position: absolute; inset-inline-start: 16px; top: 34px; width: 2px; height: 20px; background: #eee; }
        .action-buttons { display: flex; flex-direction: column; gap: 25px; }
        .store-buttons { display: flex; gap: 15px; flex-wrap: wrap; }
        .store-btn { display: flex; align-items: center; gap: 10px; padding: 12px 24px; border-radius: 12px; text-decoration: none; color: white; font-weight: 600; font-size: 15px; transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .store-btn:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(0,0,0,0.15); }
        .store-btn.apple { background: #000; }
        .store-btn.google { background: #34a853; }
        .register-link { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--primary); font-weight: 800; font-size: 18px; transition: 0.3s; width: fit-content; }
        .register-link:hover { gap: 18px; opacity: 0.8; }
        
        @media (max-width: 1024px) { .app-row { gap: 40px; } .padding: 80px 40px; }
        @media (max-width: 900px) { 
          .apps-section { padding: 60px 20px; gap: 100px; } 
          .app-row, .app-row.row-reverse { flex-direction: column !important; text-align: center; } 
          .app-details { display: flex; flex-direction: column; align-items: center; }
          .owner-card { border-inline-start: none; border-top: 6px solid var(--primary); }
          .user-phone, .manager-phone { width: 100%; max-width: 320px; margin: 0 auto; } 
          .store-buttons { justify-content: center; } 
          .step-line { display: none; }
        }
      `}</style>
    </>
  );
}