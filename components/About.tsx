import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="max-w-5xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-4xl font-bold mb-8 flex items-center gap-4">
            <span className="text-purple-500 mono">01.</span> {t('about_title')}
          </h2>
          <div className="space-y-6 text-lg text-slate-300 leading-relaxed font-light">
            <p>{t('about_p1')}</p>
            <p>{t('about_p2')}</p>
            <p>{t('about_p3')}</p>
            <p className="text-sm border-l-2 border-purple-500 pl-4 py-2 bg-purple-500/5 italic text-slate-400">
              "{t('about_quote')}"
            </p>
          </div>
        </div>
        
        <div className="order-1 md:order-2 relative group">
          <div className="absolute inset-0 bg-purple-600/20 rounded-2xl transform rotate-6 scale-95 group-hover:rotate-3 transition-transform duration-500"></div>
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
             <img 
               src="https://picsum.photos/seed/tech/800/800" 
               alt="Tech Setup" 
               className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
             <div className="absolute bottom-6 left-6 mono text-xs text-purple-400">
               // current_working_on: "PCB Reverse Engineering"
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;