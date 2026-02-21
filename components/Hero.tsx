import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const technologies = [
    { icon: 'fas fa-microchip', color: 'hover:text-[#4ade80]', shadow: 'hover:shadow-[0_0_20px_rgba(74,222,128,0.4)]' },
    { icon: 'fas fa-bolt', color: 'hover:text-[#fbbf24]', shadow: 'hover:shadow-[0_0_20px_rgba(251,191,36,0.4)]' },
    { icon: 'fas fa-tools', color: 'hover:text-[#94a3b8]', shadow: 'hover:shadow-[0_0_20px_rgba(148,163,184,0.4)]' },
    { icon: 'fas fa-plug', color: 'hover:text-[#60a5fa]', shadow: 'hover:shadow-[0_0_20px_rgba(96,165,250,0.4)]' },
    { icon: 'fas fa-car-battery', color: 'hover:text-[#f87171]', shadow: 'hover:shadow-[0_0_20px_rgba(248,113,113,0.4)]' },
    { icon: 'fas fa-wave-square', color: 'hover:text-[#c084fc]', shadow: 'hover:shadow-[0_0_20px_rgba(192,132,252,0.4)]' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-4 overflow-hidden pt-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
        <div className="mb-8 relative inline-block">
          <div className="w-32 h-32 rounded-full border-4 border-purple-500/30 overflow-hidden glow-purple relative">
             <img 
               src="https://picsum.photos/seed/marcial/200/200" 
               alt="Marcial Jiménez" 
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
             />
             <div className="absolute inset-0 bg-purple-500/20 mix-blend-overlay"></div>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-purple-600 px-3 py-1 rounded-full text-[10px] mono font-bold text-white uppercase tracking-widest shadow-lg">
            Online
          </div>
        </div>

        <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight text-white mb-4">
          Marcial <span className="text-transparent bg-clip-text bg-gradient-to-br from-purple-400 via-blue-400 to-purple-600">Jiménez</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-slate-400 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
          {t('hero_subtitle')}
        </p>

        <p className="text-slate-500 mb-10 max-w-xl mx-auto leading-relaxed text-sm md:text-base">
          {t('hero_welcome')}
        </p>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-14">
           {technologies.map((tech, index) => (
             <div 
               key={index} 
               className={`text-3xl md:text-4xl text-slate-600 transition-all duration-500 transform hover:scale-125 ${tech.color} cursor-default`}
             >
               <i className={`${tech.icon} drop-shadow-sm transition-all duration-300`}></i>
             </div>
           ))}
        </div>

        <div className="flex justify-center w-full">
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-black px-8 md:px-10 py-3 md:py-4 rounded-full font-bold hover:bg-purple-500 hover:text-white transition-all transform hover:scale-105 shadow-xl flex items-center gap-2"
          >
            {t('view_work')}
            <i className="fas fa-arrow-down text-xs opacity-50"></i>
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 inset-x-0 flex justify-center pointer-events-none">
        <div className="animate-bounce opacity-40">
          <i className="fas fa-chevron-down text-2xl text-white"></i>
        </div>
      </div>
    </div>
  );
};

export default Hero;