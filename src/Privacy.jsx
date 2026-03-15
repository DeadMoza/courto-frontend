export default function PrivacyPage() {
  const container = {
    maxWidth: 900,
    margin: "0 auto",
    padding: "40px 16px",
    lineHeight: 1.7,
  };

  return (
    <main style={container}>
      <h1 style={{ color: "var(--primary)", marginBottom: 16 }}>
        Privacy Policy / سياسة الخصوصية
      </h1>

      {/* English */}
      <section
  style={{
    marginBottom: 40,
    textAlign: "left",
    direction: "ltr",
  }}
>

        <h2 style={{ marginBottom: 10 }}>Privacy Policy - English</h2>
        <p>
          <strong>Courto (“we”, “us”, or “our”)</strong> is a mobile application designed to help users
          book sports fields such as football, tennis, and other venues. We value your privacy and
          are committed to protecting your personal information.
        </p>

        <h3>Information We Collect:</h3>
        <ul>
          <li><strong>Full Name:</strong> Used for booking identification and communication.</li>
          <li><strong>Phone Number:</strong> Used for booking confirmations, communication, and shared with field owners when necessary.</li>
          <li><strong>Location:</strong> Used to display nearby fields and improve booking relevance.</li>
          <li><strong>Device ID / Firebase Device Token:</strong> Used solely to send push notifications regarding bookings, updates, or account alerts.</li>
        </ul>

        <h3>How We Use Your Information:</h3>
        <ul>
          <li>To create and manage your account.</li>
          <li>To facilitate field bookings.</li>
          <li>To send booking confirmations, reminders, and updates.</li>
          <li>To improve app functionality and user experience.</li>
          <li>To send notifications (using device ID).</li>
        </ul>

        <h3>Data Sharing:</h3>
        <ul>
          <li>We do not sell or share your personal information for marketing.</li>
          <li>Your full name and phone number are shared with field owners only when you book a field.</li>
          <li>Location and device ID are never shared with field owners.</li>
        </ul>

        <h3>Data Security:</h3>
        <p>Industry-standard security measures are used to protect your data.</p>

        <h3>Your Rights:</h3>
        <ul>
          <li>Access, correct, or delete your data.</li>
          <li>Disable location permissions in your device settings.</li>
          <li>Opt out of push notifications.</li>
        </ul>
        <p><em>Note: Some features may not work if permissions are disabled.</em></p>

        <h3>Contact Us:</h3>
        <p>
          <strong>Email:</strong> courtolibya@gmail.com, help@courto.ly<br />
          <strong>WhatsApp:</strong> +218 93-4244425, +218 92-8082025
        </p>

        <p style={{ marginTop: 20, fontWeight: 700 }}>
          By using the Courto app, you agree to this Privacy Policy.
        </p>
      </section>

      {/* Arabic */}
      <section dir="rtl" style={{ textAlign: "right" }}>
        <h2 style={{ marginBottom: 10 }}>سياسة الخصوصية - العربية</h2>
        <p>
          <strong>كورتو (“نحن” أو “لنا”)</strong> هو تطبيق هاتف محمول مصمم لمساعدة المستخدمين على حجز
          الملاعب الرياضية مثل كرة القدم والتنس وغيرها. نحن نقدر خصوصيتك وملتزمون بحماية معلوماتك الشخصية.
        </p>

        <h3>المعلومات التي نجمعها:</h3>
        <ul style={{ paddingInlineStart: 20 }}>
          <li><strong>الاسم الكامل:</strong> يستخدم للتعريف بالحجز والتواصل.</li>
          <li><strong>رقم الهاتف:</strong> يستخدم لتأكيد الحجز، والتواصل، ومشاركته مع أصحاب الملاعب عند الضرورة.</li>
          <li><strong>الموقع الجغرافي:</strong> يستخدم لعرض الملاعب القريبة وتحسين صلة الحجوزات.</li>
          <li><strong>معرف الجهاز / رمز Firebase:</strong> يستخدم فقط لإرسال تنبيهات بخصوص الحجوزات أو التحديثات أو تنبيهات الحساب.</li>
        </ul>

        <h3>كيفية استخدام معلوماتك:</h3>
        <ul style={{ paddingInlineStart: 20 }}>
          <li>لإنشاء وإدارة حسابك.</li>
          <li>لتسهيل عمليات حجز الملاعب.</li>
          <li>لإرسال تأكيدات الحجز والتذكيرات والتحديثات.</li>
          <li>لتحسين وظائف التطبيق وتجربة المستخدم.</li>
          <li>لإرسال التنبيهات (باستخدام معرف الجهاز).</li>
        </ul>

        <h3>مشاركة البيانات:</h3>
        <ul style={{ paddingInlineStart: 20 }}>
          <li>نحن لا نبيع أو نشارك معلوماتك الشخصية لأغراض التسويق.</li>
          <li>يتم مشاركة اسمك الكامل ورقم هاتفك مع أصحاب الملاعب فقط عند إتمام الحجز.</li>
          <li>لا يتم مشاركة الموقع الجغرافي أو معرف الجهاز مع أصحاب الملاعب نهائياً.</li>
        </ul>

        <h3>أمن البيانات:</h3>
        <p>يتم استخدام معايير أمنية قياسية لحماية بياناتك.</p>

        <h3>حقوقك:</h3>
        <ul style={{ paddingInlineStart: 20 }}>
          <li>الوصول إلى بياناتك أو تصحيحها أو حذفها.</li>
          <li>تعطيل أذونات الموقع من إعدادات جهازك.</li>
          <li>إلغاء الاشتراك في التنبيهات.</li>
        </ul>
        <p><em>ملاحظة: قد لا تعمل بعض الميزات إذا تم تعطيل الأذونات.</em></p>

        <h3>اتصل بنا:</h3>
        <p>
          <strong>البريد الإلكتروني:</strong> courtolibya@gmail.com, help@courto.ly<br />
          <strong>واتساب:</strong> <span dir="ltr">+218 93-4244425, +218 92-8082025</span>
        </p>

        <p style={{ marginTop: 20, fontWeight: 700 }}>
          باستخدام تطبيق كورتو، فإنك توافق على سياسة الخصوصية هذه.
        </p>
      </section>
    </main>
  );
}
