import { useState } from "react";
import { FaGlobe, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar({ t, toggleLang }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="topnav">
        <div className="nav-left">
          <a href="#hero" className="logo">
            <img src="images/courto.png" alt="courto-logo" height={60} width={50} />
          </a>
          <div className="links">
            <a href="#hero">{t.navHome}</a>
            <a href="#apps">{t.navApps}</a>
            <a href="#register-field">{t.navRegisterField}</a>
          </div>
        </div>
        <div className="nav-right">
          <button className="lang-btn" onClick={toggleLang}>
            <FaGlobe size={18} />
          </button>
          <button className="menu-btn" onClick={() => setMenuOpen((prev) => !prev)} aria-label="Toggle menu">
            {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <a href="#hero" onClick={closeMenu}>{t.navHome}</a>
          <a href="#apps" onClick={closeMenu}>{t.navApps}</a>
          <a href="#register-field" onClick={closeMenu}>{t.navRegisterField}</a>
        </div>
      )}

      <style>{`
        .topnav { display: flex; align-items: center; justify-content: space-between; padding: 5px 80px; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.05); position: sticky; top: 0; z-index: 100; }
        .nav-left { display: flex; align-items: center; gap: 40px; }
        .links { display: flex; gap: 25px; }
        .links a { text-decoration: none; color: var(--text-light); font-size: 15px; font-weight: 500; transition: 0.3s ease; position: relative; }
        .links a:hover { color: var(--primary); }
        .links a::after { content: ''; position: absolute; width: 0; height: 2px; bottom: -4px; left: 0; background-color: var(--primary); transition: width 0.3s; }
        [dir="rtl"] .links a::after { left: auto; right: 0; } /* Fix underline for RTL */
        .links a:hover::after { width: 100%; }
        .nav-right { display: flex; align-items: center; gap: 12px; }
        .lang-btn { background: transparent; border: 1px solid #eee; color: var(--text-dark); cursor: pointer; display: flex; align-items: center; gap: 8px; transition: 0.3s; padding: 6px; border-radius: 20px; font-weight: 600; font-size: 14px; }
        .lang-btn:hover { background: var(--accent); color: var(--primary); border-color: var(--primary); }
        .menu-btn { display: none; background: transparent; border: 1px solid #eee; color: var(--text-dark); cursor: pointer; align-items: center; justify-content: center; padding: 8px; border-radius: 10px; transition: 0.3s; }
        .menu-btn:hover { background: var(--accent); color: var(--primary); border-color: var(--primary); }
        .mobile-menu { display: none; }
        @media (max-width: 1024px) { .topnav { padding: 5px 40px; } .nav-left { gap: 25px; } }
        @media (max-width: 850px) {
          .links { display: none; }
          .menu-btn { display: flex; }
          .mobile-menu { display: flex; flex-direction: column; position: sticky; top: 71px; background: white; box-shadow: 0 10px 20px rgba(0,0,0,0.08); z-index: 99; padding: 10px 20px 16px; }
          .mobile-menu a { text-decoration: none; color: var(--text-dark); font-weight: 600; font-size: 16px; padding: 12px 0; border-bottom: 1px solid #f2f2f2; }
          .mobile-menu a:last-child { border-bottom: none; }
        }
      `}</style>
    </>
  );
}
