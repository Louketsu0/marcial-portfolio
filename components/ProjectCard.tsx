import React, { useState } from 'react';
import { ProjectData } from './Projects';
import { useLanguage } from '../context/LanguageContext';

interface ProjectCardProps {
  project: ProjectData;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const { t } = useLanguage();

  return (
    <div 
      className="perspective-1000 h-[450px] w-full cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full transition-transform duration-700 preserve-3d shadow-2xl rounded-2xl ${isFlipped ? 'rotate-y-180' : ''}`}
           style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
        
        {/* Front Face */}
        <div className="absolute inset-0 backface-hidden bg-[#16161a] border border-white/5 rounded-2xl overflow-hidden flex flex-col p-6 shadow-inner">
          <div className={`h-2 w-16 rounded-full bg-gradient-to-r ${project.gradient} mb-6`}></div>
          <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-purple-400 transition-colors">{project.title}</h3>
          <p className="text-slate-400 text-sm mb-6 leading-relaxed grow">{project.description}</p>
          
          <div className="bg-black/50 rounded-xl p-4 mono text-[11px] overflow-hidden mb-6 border border-white/5 relative group-hover:border-purple-500/30 transition-colors">
            <div className="flex gap-1 mb-2">
              <div className="w-2 h-2 rounded-full bg-red-500/40"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-500/40"></div>
              <div className="w-2 h-2 rounded-full bg-green-500/40"></div>
            </div>
            <pre className="text-purple-300">
              <code>{project.codeSnippet}</code>
            </pre>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 pointer-events-none"></div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="text-[10px] uppercase tracking-wider font-bold text-slate-500 bg-white/5 px-2 py-1 rounded">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Back Face */}
        <div className="absolute inset-0 backface-hidden bg-[#1a1a20] border border-purple-500/20 rounded-2xl p-8 flex flex-col justify-center items-center text-center shadow-[0_0_50px_rgba(139,92,246,0.1)]"
             style={{ transform: 'rotateY(180deg)' }}>
          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-6`}>
            <i className="fas fa-terminal text-2xl text-white"></i>
          </div>
          <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">{project.title} {t('details')}</h3>
          <p className="text-slate-400 mb-8 leading-relaxed">
            {project.fullInfo}
          </p>
          <div className="mono text-xs text-purple-500 animate-pulse">
            &gt; {t('back_click')}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;