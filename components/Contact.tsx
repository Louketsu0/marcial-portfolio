import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const links = [
    { label: 'Email', value: 'marcjimenezing@gmail.com', href: 'mailto:marcjimenezing@gmail.com', icon: 'fa-envelope', color: 'text-blue-400' },
    { label: 'Location', value: 'Costa Rica', href: '#', icon: 'fa-location-dot', color: 'text-emerald-400' },
    { label: 'GitHub', value: 'github.com/Louketsu0', href: 'https://github.com/Louketsu0', icon: 'fa-github', color: 'text-purple-400' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 text-center">
      <h2 className="text-5xl font-extrabold mb-8 text-white">{t('contact_title')}</h2>
      <p className="text-slate-400 text-lg mb-16 max-w-2xl mx-auto font-light">
        {t('contact_desc')}
      </p>

      <div className="grid gap-6">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col md:flex-row items-center justify-between p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-purple-600/10 hover:border-purple-500/50 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <div className={`w-12 h-12 flex items-center justify-center rounded-xl bg-black/50 ${link.color} group-hover:scale-110 transition-transform`}>
                <i className={`fas ${link.icon} text-xl`}></i>
              </div>
              <div className="text-left">
                <span className="block text-xs uppercase tracking-widest text-slate-500 font-bold">{link.label}</span>
                <span className="text-lg font-medium text-slate-200 group-hover:text-white transition-colors">{link.value}</span>
              </div>
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity text-purple-400">
              <i className="fas fa-arrow-right"></i>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Contact;