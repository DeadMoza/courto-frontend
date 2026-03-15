import { useState, useEffect } from "react";
import Navbar from "./Layout/Navbar";
import Hero from "./HomeSections/Hero";
import Apps from "./HomeSections/Apps";
import RegisterField from "./HomeSections/RegisterField";
import Footer from "./Layout/Footer";
import { Routes, Route } from "react-router-dom";
import Privacy from "./Privacy";
import Delete from "./Delete";
import "./App.css";

const content = {
  ar: {
    appName: "كورتو",
    navHome: "الرئيسية",
    navApps: "التطبيقات",
    navRegisterField: "سجل ملعبك",

    heroTitle: "احجز ملعبك مع",
    heroDescription: "تطبيق حديث لحجز الملاعب الرياضية (كرة القدم، التنس، البادل، كرة السلة، البينتبول... إلخ) بكل سهولة وسلاسة.",
    heroButton: "عرض التطبيقات",

    appsBadge: "للاعبين",
    appsHighlight: "الرفيق الأمثل للرياضيين ومحبين الرياضة. اكتشف أفضل ملاعب كرة القدم، ملاعب البادل، ومراكز كرة السلة وغيرها في مدينتك. تحقق من التوفر في الوقت الفعلي و نادي فريقك،  كل ذلك بلمسات بسيطة.",
    appsManagerBadge: "لأصحاب الملاعب",
    appsManagerName: "مدير كورتو",
    appsManagerHighlight: "تحكم بالكامل في منشأتك الرياضية. تتيح لك مجموعة أدوات الإدارة لدينا أتمتة الحجوزات، ومنع التضارب فيها، وتتبع نمو إيراداتك. أدر ملاعب متعددة وجداول الموظفين من خلال واجهة واحدة بديهية مصممة للملاك المشغولين.",
    appsRegister: "سجل ملعبك الآن",
    appsSignUp: "كون حسابك",
    appsChargeWallet: "اشحن المحفظة",
    appsBookField: "احجز ملعبك",
    appsPlay: "العب",
    appsReview: "قيم الملعب",

    registerHeader: "أضف ملعبك على",
    registerHighlight: "انضم إلى المئات من أصحاب المرافق وابدأ في استقبال الحجوزات المؤتمتة اليوم. قم بتعبئة النموذج وسيتواصل معك فريقنا للتحقق.",
    registerFullName: "الاسم الكامل",
    registerFieldName: "اسم الملعب",
    registerAddress: "عنوان الملعب",
    registerPhoneNumber: "رقم التواصل",
    registerFieldType: "نوع الملعب",
    registerEmail:"البريد الالكتروني",
    registerSubmit: "إرسال طلب التسجيل",

    footerHeader: "الطريقة الأذكى لحجز وإدارة المرافق الرياضية. نربط الرياضيين بأفضل الملاعب في المدينة.",
    footerQuickLinks: "روابط سريعة",
    footerSupport: "الدعم",

    football: "ملعب كرة قدم",
    tennis: "ملعب تنس",
    padel: "ملعب بادل",
    vollyball: "ملعب كرة طائرة",
    basketball: "ملعب كرة سلة",
    golf: "ملعب جولف",
    paintball: "مساحة بينتبول",
    other: "أخرى",

    privacyPolicy: "سياسة الخصوصية",
    contact: "اتصل بنا",
    rights: "كورتو. جميع الحقوق محفوظة.",

    countdownTitle: "بقي علي الاطلاق..",
    days: "ايام",
    hours: "ساعات",
    minutes: "دقائق",
    seconds: "ثواني"
  },
  en: {
    appName: "courto",
    navHome: "Home",
    navApps: "Apps",
    navRegisterField: "Register Field",

    heroTitle: "Book your field with",
    heroDescription: "A modern platform to book sports fields/courts for (football, tennis, padel, basketball, paintball....etc) with seamless ease.",
    heroButton: "Explore Apps",

    appsBadge: "For Players",
    appsHighlight: "The ultimate companion for athletes. Discover top-rated football pitches, padel courts, and basketball hubs in your city. Check real-time availability, invite your team, and split the cost—all within a few taps.",
    appsManagerBadge: "For Field Owners",
    appsManagerName: "courto manager",
    appsManagerHighlight: "Take full control of your sports facility. Our management suite allows you to automate bookings, eliminate double-bookings, and track your revenue growth. Manage multiple courts and staff schedules through a single, intuitive interface designed for busy owners.",
    appsRegister: "Register Your Field",
    appsSignUp: "Sign up",
    appsChargeWallet: "Charge wallet",
    appsBookField: "Book field",
    appsPlay: "Play",
    appsReview: "Review",

    registerHeader: "List Your Field on",
    registerHighlight: "Join hundreds of facility owners and start receiving automated bookings today. Fill out the form and our team will contact you for verification.",
    registerFullName: "Full Name",
    registerFieldName: "Field/Court Name",
    registerAddress: "Field Address",
    registerPhoneNumber: "Contact Number",
    registerFieldType: "Field / Court Type",
    registerEmail: "Email Address",
    registerSubmit: "Send Registration Request",

    footerHeader: "The smartest way to book and manage sports facilities. Connecting athletes with the best fields in the city.",
    footerQuickLinks: "Quick Links",
    footerSupport: "Support",

    football: "Football Pitch",
    tennis: "Tennis Court",
    padel: "Padel Court",
    vollyball: "Vollyball Court",
    basketball: "Basketball Court",
    golf: "Golf Course",
    paintball: "Paintball Space",
    other: "Other",

    privacyPolicy: "Privacy Policy",
    contact: "Contact Us",
    rights: "courto. All rights reserved.",

    countdownTitle: "Time Until Launch",
  }
};

function App() {
  // Set Arabic as default
  const [lang, setLang] = useState("ar");
  const t = content[lang];

  useEffect(() => {
    // Automatically switch text direction based on language
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  };

return (
    <Routes>
      {/* Home */}
      <Route
        path="/"
        element={
          <>
            <Navbar t={t} lang={lang} toggleLang={() => setLang(lang === "ar" ? "en" : "ar")} />
            <Hero t={t} lang={lang} />
            <Apps t={t} lang={lang} />
            <RegisterField t={t} />
            <Footer t={t} lang={lang} />
          </>
        }
      />

      {/* Privacy */}
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/delete" element={<Delete />} />

    </Routes>
  );
}

export default App;