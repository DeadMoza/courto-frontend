import {  FaUser, FaMapMarkerAlt, FaPhoneAlt, FaFutbol, FaSearchLocation, FaEnvelope } from "react-icons/fa";
import useScrollReveal from "../hooks/useScrollReveal";

export default function RegisterField({ t }) {
  const [containerRef, visible] = useScrollReveal();

  return (
    <>
      <section className="register-section" id="register-field">
        <div ref={containerRef} className={`register-container ${visible ? 'is-visible' : ''}`}>
          <div className="register-header">
            <h2> {t.registerHeader} <span className="highlight">{t.appName}</span></h2>
            <p>{t.registerHighlight}</p>
          </div>

          <form
  className="register-form"
  onSubmit={(e) => {
    e.preventDefault();

    const form = e.target;

    const data = {
      name: form[0].value,
      fieldName: form[1].value,
      address: form[2].value,
      phone: form[3].value,
      email: form[4].value,
      fieldType: form[5].value,
    };

    const body = `
الاسم: ${data.name}
اسم الملعب: ${data.fieldName}
العنوان: ${data.address}
رقم الهاتف: ${data.phone}
البريد الإلكتروني: ${data.email}
نوع الملعب: ${data.fieldType}
    `;

    window.location.href = `mailto:courtolibya@gmail.com?subject=طلب تسجيل ملعب جديد&body=${encodeURIComponent(body)}`;
  }}
>

            <div className="input-group">
              <label><FaUser /> {t.registerFullName}</label>
              <input type="text" placeholder="ادخل الاسم بالكامل" required />
            </div>
            

            <div className="input-group">
              <label> <FaSearchLocation/>{t.registerFieldName}</label>
              <input type="text" placeholder="ادخل اسم الملعب" required />
            </div>

            <div className="input-group">
              <label><FaMapMarkerAlt /> {t.registerAddress}</label>
              <input type="text" placeholder="ادخل موقع الملعب" required />
            </div>

            <div className="input-group">
              <label><FaPhoneAlt /> {t.registerPhoneNumber}</label>
              <input type="tel" placeholder="ادخل رقم الهاتف" required />
            </div>

            <div className="input-group full-width">
  <label><FaEnvelope /> {t.registerEmail}</label>
  <input type="email" placeholder="ادخل البريد الإلكتروني" required />
</div>
            <div className="input-group full-width">
              <label><FaFutbol /> {t.registerFieldType}</label>
              <select required>
                <option value="">اختر نوع الملعب</option>
                <option value="football">{t.football}</option>
                <option value="basketball">{t.basketball}</option>
                <option value="tennis">{t.tennis}</option>
                <option value="padel">{t.padel}</option>
                <option value="vollyball">{t.vollyball}</option>
                <option value="paintball">{t.paintball}</option>
                <option value="golf">{t.golf}</option>
                <option value="other">{t.other}</option>
              </select>
            </div>



            <button type="submit" className="submit-btn">{t.registerSubmit}</button>
          </form>
        </div>
      </section>

      <style>{`
        .register-section { padding: 60px 20px; background-image:url(/images/courtoPatternBackground.png); display: flex; justify-content: center; }
        .register-container { max-width: 800px; width: 100%; opacity: 0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .register-container.is-visible { opacity: 1; transform: translateY(0); }
        .register-header { text-align: center; margin-bottom: 50px; }
        .register-header h2 { font-size: 36px; margin: 15px 0; color: var(--text-dark); }
        .register-header p { color: var(--text-light); max-width: 600px; margin: 0 auto; line-height: 1.6; }
        .register-form { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; background: #fff; padding: 40px; border-radius: 24px; box-shadow: 0 20px 60px rgba(0,0,0,0.08); border: 1px solid #eee; }
        .input-group { display: flex; flex-direction: column; gap: 8px; }
        .input-group.full-width { grid-column: span 2; }
        .input-group label { display: flex; align-items: center; gap: 10px; font-weight: 600; color: var(--text-dark); font-size: 14px; }
        .input-group input, .input-group select { padding: 14px; border-radius: 10px; border: 2px solid #f0f0f0; font-family: inherit; font-size: 15px; transition: 0.3s; background: #fdfdfd; }
        .input-group input:focus, .input-group select:focus { border-color: var(--primary); outline: none; background: white; }
        .submit-btn { grid-column: span 2; background: var(--primary); color: white; border: none; padding: 16px; border-radius: 12px; font-size: 16px; font-weight: 700; cursor: pointer; transition: 0.3s; margin-top: 10px; }
        .submit-btn:hover { opacity: 0.9; transform: translateY(-2px); box-shadow: 0 10px 20px rgba(255, 91, 91, 0.2); }
        @media (max-width: 768px) { .register-form { grid-template-columns: 1fr; padding: 25px; } .input-group.full-width { grid-column: span 1; } .submit-btn { grid-column: span 1; } }
      `}</style>
    </>
  );
}