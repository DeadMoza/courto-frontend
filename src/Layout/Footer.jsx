import { useState } from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaTimes, FaTiktok } from "react-icons/fa";

export default function Footer({ t, lang }) {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const isRtl = lang === 'ar';

  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <h2 className="logo">{t.appName}</h2>
            <p>{t.footerHeader}</p>
            <div className="social-links">
              <a href="https://www.facebook.com/profile.php?id=61580518832958" target="_blank" rel="noreferrer"><FaFacebook /></a> 
              <a href="https://www.instagram.com/courto.ly?igsh=NTc4MTIwNjQ2YQ==" target="_blank" rel="noreferrer"><FaInstagram /></a>
              <a href="https://www.linkedin.com/company/courtoly/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
              <a href="#"><FaTiktok/></a>
            </div>
          </div>

          <div className="footer-group">
            <h3>{t.footerQuickLinks}</h3>
            <a href="#hero">{t.navHome}</a> 
            <a href="#apps">{t.navApps}</a> 
            <a href="#register-field">{t.navRegisterField}</a>
          </div>

          <div className="footer-group">
            <h3>{t.footerSupport}</h3>
            <button onClick={() => setShowPrivacy(true)} className="footer-link-btn">{t.privacyPolicy}</button>
            <a href="mailto:courtolibya@gmail.com">{t.contact}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {t.rights}</p>
        </div>
      </footer>

      {showPrivacy && (
        <div className="modal-overlay" onClick={() => setShowPrivacy(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowPrivacy(false)}><FaTimes /></button>
            <div className={`modal-body ${isRtl ? 'rtl-text' : ''}`}>
              {isRtl ? (
                <>
                <h3>سياسة الخصوصية - العربية</h3>
                    <p><strong>كورتو (“نحن” أو “لنا”)</strong> هو تطبيق هاتف محمول مصمم لمساعدة المستخدمين على حجز الملاعب الرياضية مثل كرة القدم والتنس وغيرها. نحن نقدر خصوصيتك وملتزمون بحماية معلوماتك الشخصية.</p>

                    <h4>المعلومات التي نجمعها:</h4>
                    <ul>
                      <li><strong>الاسم الكامل:</strong> يستخدم للتعريف بالحجز والتواصل.</li>
                      <li><strong>رقم الهاتف:</strong> يستخدم لتأكيد الحجز، والتواصل، ومشاركته مع أصحاب الملاعب عند الضرورة.</li>
                      <li><strong>الموقع الجغرافي:</strong> يستخدم لعرض الملاعب القريبة وتحسين صلة الحجوزات.</li>
                      <li><strong>معرف الجهاز / رمز Firebase:</strong> يستخدم فقط لإرسال تنبيهات بخصوص الحجوزات أو التحديثات أو تنبيهات الحساب.</li>
                    </ul>

                    <h4>كيفية استخدام معلوماتك:</h4>
                    <ul>
                      <li>لإنشاء وإدارة حسابك.</li>
                      <li>لتسهيل عمليات حجز الملاعب.</li>
                      <li>لإرسال تأكيدات الحجز والتذكيرات والتحديثات.</li>
                      <li>لتحسين وظائف التطبيق وتجربة المستخدم.</li>
                      <li>لإرسال التنبيهات (باستخدام معرف الجهاز).</li>
                    </ul>

                    <h4>مشاركة البيانات:</h4>
                    <ul>
                      <li>نحن لا نبيع أو نشارك معلوماتك الشخصية لأغراض التسويق.</li>
                      <li>يتم مشاركة اسمك الكامل ورقم هاتفك مع أصحاب الملاعب فقط عند إتمام الحجز.</li>
                      <li>لا يتم مشاركة الموقع الجغرافي أو معرف الجهاز مع أصحاب الملاعب نهائياً.</li>
                    </ul>

                    <h4>أمن البيانات:</h4>
                    <p>يتم استخدام معايير أمنية قياسية لحماية بياناتك.</p>

                    <h4>حقوقك:</h4>
                    <ul>
                      <li>الوصول إلى بياناتك أو تصحيحها أو حذفها.</li>
                      <li>تعطيل أذونات الموقع من إعدادات جهازك.</li>
                      <li>إلغاء الاشتراك في التنبيهات.</li>
                    </ul>
                    <p><em>ملاحظة: قد لا تعمل بعض الميزات إذا تم تعطيل الأذونات.</em></p>

                    <h4>اتصل بنا:</h4>
                    <p>
                      <strong>البريد الإلكتروني:</strong> courtolibya@gmail.com, help@courto.ly<br/>
                      <strong>واتساب:</strong> <p className='rtl'> +218 93-4244425, +218 92-8082025</p> 
                    </p>
                    <p className="agreement-text">باستخدام تطبيق كورتو، فإنك توافق على سياسة الخصوصية هذه.</p>
                  </>
                ) : (
                <>
                  <h3>Privacy Policy - English</h3>
                  <p><strong>Courto (“we”, “us”, or “our”)</strong> is a mobile application designed to help users book sports fields such as football, tennis, and other venues. We value your privacy and are committed to protecting your personal information.</p>

                  <h4>Information We Collect:</h4>
                  <ul>
                    <li><strong>Full Name:</strong> Used for booking identification and communication.</li>
                    <li><strong>Phone Number:</strong> Used for booking confirmations, communication, and shared with field owners when necessary.</li>
                    <li><strong>Location:</strong> Used to display nearby fields and improve booking relevance.</li>
                    <li><strong>Device ID / Firebase Device Token:</strong> Used solely to send push notifications regarding bookings, updates, or account alerts.</li>
                  </ul>

                  <h4>How We Use Your Information:</h4>
                  <ul>
                    <li>To create and manage your account.</li>
                    <li>To facilitate field bookings.</li>
                    <li>To send booking confirmations, reminders, and updates.</li>
                    <li>To improve app functionality and user experience.</li>
                    <li>To send notifications (using device ID).</li>
                  </ul>

                  <h4>Data Sharing:</h4>
                  <ul>
                    <li>We do not sell or share your personal information for marketing.</li>
                    <li>Your full name and phone number are shared with field owners only when you book a field.</li>
                    <li>Location and device ID are never shared with field owners.</li>
                  </ul>

                  <h4>Data Security:</h4>
                  <p>Industry-standard security measures are used to protect your data.</p>

                  <h4>Your Rights:</h4>
                  <ul>
                    <li>Access, correct, or delete your data.</li>
                    <li>Disable location permissions in your device settings.</li>
                    <li>Opt out of push notifications.</li>
                  </ul>
                  <p><em>Note: Some features may not work if permissions are disabled.</em></p>

                  <h4>Contact Us:</h4>
                  <p>
                    <strong>Email:</strong> courtolibya@gmail.com, help@courto.ly<br/>
                    <strong>WhatsApp:</strong> +218 93-4244425, +218 92-8082025
                  </p>
                  <p className="agreement-text">By using the Courto app, you agree to this Privacy Policy.</p>
                </>
              )}  
            </div>
          </div>
        </div>
      )}

      <style>{`
        .footer { background: #1a1a1a; color: white; padding: 80px 20px 20px; }
        .footer-container { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 50px; }
        .footer-brand h2 { color: var(--primary); font-size: 28px; margin-bottom: 20px; }
        .footer-brand p { color: #aaa; line-height: 1.6; max-width: 300px; text-align: start; }
        .social-links { display: flex; gap: 15px; margin-top: 25px; }
        .social-links a { color: white; font-size: 20px; transition: 0.3s; }
        .social-links a:hover { color: var(--primary); }
        .footer-group h3 { font-size: 18px; margin-bottom: 20px; font-weight: 600; text-align: start; }
        .footer-group a, .footer-link-btn { display: block; color: #aaa; text-decoration: none; margin-bottom: 12px; transition: 0.3s; background: none; border: none; padding: 0; font-size: 16px; cursor: pointer; text-align: start; font-family: inherit; }
        .footer-group a:hover, .footer-link-btn:hover { color: white; }
        .footer-bottom { margin-top: 60px; padding-top: 20px; border-top: 1px solid #333; text-align: center; color: #666; font-size: 14px; }
        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 20px; backdrop-filter: blur(5px); }
        .modal-content { background: white; color: var(--text-dark); padding: 40px; border-radius: 24px; max-width: 650px; width: 100%; position: relative; box-shadow: 0 20px 60px rgba(0,0,0,0.3); }
        .modal-body { height: 500px; overflow-y: auto; padding-right: 15px; text-align: left; line-height: 1.6; color: var(--text-light); }
        .modal-body.rtl-text { text-align: right; padding-right: 0; padding-left: 15px; }
        .modal-body h3 { margin-bottom: 15px; color: var(--primary); }
        .modal-body h4 { margin: 20px 0 10px; color: var(--text-dark); font-size: 1.1rem; }
        .modal-body ul { padding: 0 20px; margin-bottom: 15px; }
        .rtl {direction: ltr;}
        .agreement-text { margin-top: 30px; font-weight: 700; color: var(--text-dark) !important; border-top: 1px solid #eee; padding-top: 15px; }
        .close-btn { position: absolute; top: 20px; inset-inline-end: 20px; background: none; border: none; font-size: 24px; cursor: pointer; color: #999; z-index: 10; transition: 0.3s; }
        @media (max-width: 768px) { .footer-container { grid-template-columns: 1fr; text-align: center; } .footer-brand p, .footer-group h3, .footer-group a, .footer-link-btn { text-align: center; margin-inline: auto; } .social-links { justify-content: center; } }
      `}</style>
    </>
  );
}