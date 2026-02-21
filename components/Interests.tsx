import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Interests: React.FC = () => {
  const { t } = useLanguage();

  const interests = [
    {
      title: t('int_3d_title'),
      description: t('int_3d_desc'),
      icon: "fa-microchip",
      color: "from-orange-500/20 to-red-500/20",
      border: "border-orange-500/30",
      textColor: "text-orange-400"
    },
    {
      title: t('int_pcb_title'),
      description: t('int_pcb_desc'),
      icon: "fa-bolt",
      color: "from-emerald-500/20 to-teal-500/20",
      border: "border-emerald-500/30",
      textColor: "text-emerald-400"
    },
    {
      title: t('int_repair_title'),
      description: t('int_repair_desc'),
      icon: "fa-screwdriver-wrench",
      color: "from-blue-500/20 to-cyan-500/20",
      border: "border-blue-500/30",
      textColor: "text-blue-400"
    },
    {
      title: t('int_scratch_title'),
      description: t('int_scratch_desc'),
      icon: "fa-tools",
      color: "from-purple-500/20 to-pink-500/20",
      border: "border-purple-500/30",
      textColor: "text-purple-400"
    },
    {
      title: t('int_games_title'),
      description: t('int_games_desc'),
      icon: "fa-plug",
      color: "from-indigo-500/20 to-purple-500/20",
      border: "border-indigo-500/30",
      textColor: "text-indigo-400"
    },
    {
      title: t('int_security_title'),
      description: t('int_security_desc'),
      icon: "fa-magnifying-glass",
      color: "from-slate-600/20 to-blue-900/20",
      border: "border-blue-900/50",
      textColor: "text-blue-300"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="text-4xl font-bold mb-4 flex items-center gap-4">
          <span className="text-purple-500 mono">02.</span> {t('interests_title')}
        </h2>
        <div className="w-20 h-1 bg-purple-500 rounded-full mb-6"></div>
        <p className="text-slate-400 max-w-2xl">
          {t('interests_desc')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {interests.map((item, index) => (
          <div 
            key={index}
            className={`group relative p-8 rounded-3xl border ${item.border} bg-gradient-to-br ${item.color} backdrop-blur-sm hover:scale-[1.02] transition-all duration-300 flex flex-col items-start overflow-hidden min-h-[220px]`}
          >
            <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <i className={`fas ${item.icon} text-9xl`}></i>
            </div>
            
            <div className={`w-14 h-14 rounded-2xl bg-black/40 flex items-center justify-center mb-6 ${item.textColor} border border-white/5`}>
              <i className={`fas ${item.icon} text-2xl`}></i>
            </div>

            <h3 className={`text-xl font-bold mb-3 ${item.textColor}`}>{item.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed relative z-10">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Interests;