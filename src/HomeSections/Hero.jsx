// export default function Hero({ t, lang }) {
//   const bgImage = lang === 'ar' ? 'images/courtoDefaultHeaderAr.jpg' : 'images/courtoDefaultHeaderEn.jpg';

//   return (
//     <>
//       <section className="hero" id="hero">
//         <div className="content-box">
//           <h1>{t.heroTitle} <span className="highlight">{t.appName}</span></h1>
//           <p>{t.heroDescription}</p>
//           <a href="#apps" className="hero-btn">{t.heroButton}</a>
//         </div>
//       </section>

//       <style>{`
//         .hero { min-height: 90vh; display: flex; align-items: center; padding: 0 80px; background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${bgImage}') no-repeat center center/cover; transition: background 0.5s ease-in-out; }
//         [dir="rtl"] .hero { justify-content: flex-start; }
//         .content-box { background: rgba(255, 255, 255, 0.95); padding: 50px; border-radius: 24px; max-width: 550px; box-shadow: 0 20px 40px rgba(0,0,0,0.2); backdrop-filter: blur(10px); text-align: start; }
//         .highlight { color: var(--primary); }
//         .content-box h1 { font-size: clamp(32px, 5vw, 56px); line-height: 1.1; margin-bottom: 20px; color: var(--text-dark); }
//         .content-box p { font-size: 1.1rem; color: var(--text-light); margin-bottom: 35px; line-height: 1.6; }
//         .hero-btn { display: inline-block; text-decoration: none; background-color: var(--primary); color: white; padding: 12px 24px; font-size: 16px; border-radius: 12px; transition: 0.3s; text-align: center; font-weight: 600; }
//         .hero-btn:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(255, 91, 91, 0.3); opacity: 0.9; }
//         @media (max-width: 900px) {
//           .hero { padding: 20px; justify-content: center !important; text-align: center; }
//           .content-box { padding: 30px; text-align: center; }
//         }
//       `}</style>
//     </>
//   )
// }


import { useEffect, useMemo, useState } from "react";

export default function Hero({ t, lang }) {
  const bgImage =
    lang === "ar"
      ? "images/courtoDefaultHeaderAr.jpg"
      : "images/courtoDefaultHeaderEn.jpg";

  const launchDate = useMemo(() => {
    return new Date("2026-02-06T00:00:00+02:00");
  }, []);

  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(launchDate));

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft(launchDate));
    }, 1000);

    return () => clearInterval(id);
  }, [launchDate]);

  const isLaunched = timeLeft.totalMs <= 0;

  return (
    <>
      <section className="hero" id="hero">
        <div className="content-box">
          <h1>
            {t.heroTitle} <span className="highlight">{t.appName}</span>
          </h1>

          <p>{t.heroDescription}</p>

          <div className="countdown" aria-live="polite">
            {isLaunched ? (
              <div className="launched">{t.launched ?? "We are live!"}</div>
            ) : (
              <>
                <div className="countdown-title">
                  {t.countdownTitle ?? "Launch in"}
                </div>

                <div className="countdown-grid">
                  <CountdownCard label={t.days ?? "Days"} value={timeLeft.days} />
                  <CountdownCard label={t.hours ?? "Hours"} value={timeLeft.hours} />
                  <CountdownCard label={t.minutes ?? "Minutes"} value={timeLeft.minutes} />
                  <CountdownCard label={t.seconds ?? "Seconds"} value={timeLeft.seconds} />
                </div>
              </>
            )}
          </div>

          <a href="#apps" className="hero-btn">{t.heroButton}</a>
        </div>
      </section>

      <style>{`
        .hero { min-height: 90vh; display: flex; align-items: center; padding: 0 80px; background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${bgImage}') no-repeat center center/cover; transition: background 0.5s ease-in-out; }
        [dir="rtl"] .hero { justify-content: flex-start; }
        .content-box { background: rgba(255, 255, 255, 0.95); padding: 50px; border-radius: 24px; max-width: 650px; box-shadow: 0 20px 40px rgba(0,0,0,0.2); backdrop-filter: blur(10px); text-align: start; }
        .highlight { color: var(--primary); }
        .content-box h1 { font-size: clamp(32px, 5vw, 56px); line-height: 1.1; margin-bottom: 14px; color: var(--text-dark); }
        .content-box p { font-size: 1.1rem; color: var(--text-light); margin-bottom: 22px; line-height: 1.6; }

        /* Countdown */
        .countdown { margin: 20px 0 26px; }
        .countdown-title { font-weight: 800; color: var(--text-dark); font-size: 16px; margin-bottom: 12px; }
        .countdown-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
        .countdown-card { border: 1px solid #eee; border-radius: 18px; padding: 14px 12px; background: #fff; box-shadow: 0 10px 25px rgba(0,0,0,0.06); text-align: center; }
        .countdown-value { font-size: clamp(26px, 4vw, 44px); font-weight: 900; line-height: 1; color: var(--primary); letter-spacing: 0.5px; }
        .countdown-label { margin-top: 8px; font-size: 13px; font-weight: 700; color: var(--text-light); }

        .launched { font-size: clamp(22px, 3.2vw, 34px); font-weight: 900; color: var(--primary); padding: 14px 18px; border-radius: 18px; border: 2px dashed rgba(255,91,91,0.35); background: rgba(255,255,255,0.9); }

        .hero-btn { display: inline-block; text-decoration: none; background-color: var(--primary); color: white; padding: 12px 24px; font-size: 16px; border-radius: 12px; transition: 0.3s; text-align: center; font-weight: 600; }
        .hero-btn:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(255, 91, 91, 0.3); opacity: 0.9; }

        @media (max-width: 900px) {
          .hero { padding: 20px; justify-content: center !important; text-align: center; }
          .content-box { padding: 30px; text-align: center; }
          .countdown-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </>
  );
}

function CountdownCard({ value, label }) {
  const padded = String(value).padStart(2, "0");
  return (
    <div className="countdown-card">
      <div className="countdown-value">{padded}</div>
      <div className="countdown-label">{label}</div>
    </div>
  );
}

function getTimeLeft(targetDate) {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();
  const totalMs = diff;

  if (diff <= 0) {
    return { totalMs: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { totalMs, days, hours, minutes, seconds };
}
