import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const { language, setLanguage, t } = useLanguage();
  const [showLangMenu, setShowLangMenu] = useState(false);

  const navItems = [
    { id: 'home', label: t('nav_home') },
    { id: 'about', label: t('nav_about') },
    { id: 'interests', label: t('nav_interests') },
    { id: 'projects', label: t('nav_projects') },
    { id: 'contact', label: t('nav_contact') },
  ];

  const languages = [
    { id: 'es', label: 'ES', flag: '🇪🇸' },
    { id: 'en', label: 'EN', flag: '🇺🇸' },
    { id: 'fr', label: 'FR', flag: '🇫🇷' },
    { id: 'ru', label: 'RU', flag: '🇷🇺' },
    { id: 'jp', label: 'JP', flag: '🇯🇵' },
  ];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-4 md:px-6 py-3 rounded-full flex items-center gap-3 md:gap-8 shadow-2xl">
        <div className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent hidden lg:block">
          MJ
        </div>
        
        <ul className="flex items-center gap-3 md:gap-6">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollTo(item.id)}
                className={`text-[10px] md:text-sm font-medium transition-all hover:text-purple-400 uppercase tracking-wider ${
                  activeSection === item.id ? 'text-purple-400' : 'text-slate-400'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="h-4 w-[1px] bg-white/10 hidden md:block"></div>

        <div className="relative">
          <button 
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="flex items-center gap-1 text-[10px] md:text-xs font-bold text-slate-300 hover:text-white bg-white/5 px-2 py-1 rounded-md transition-colors"
          >
            {languages.find(l => l.id === language)?.flag} {language.toUpperCase()}
          </button>

          {showLangMenu && (
            <div className="absolute top-full mt-2 right-0 bg-[#16161a] border border-white/10 rounded-xl overflow-hidden shadow-2xl min-w-[100px] animate-in fade-in slide-in-from-top-2 duration-200">
              {languages.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => {
                    setLanguage(lang.id as any);
                    setShowLangMenu(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs flex items-center gap-3 hover:bg-purple-500/20 transition-colors ${
                    language === lang.id ? 'text-purple-400 bg-purple-500/10' : 'text-slate-400'
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span className="font-mono">{lang.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;