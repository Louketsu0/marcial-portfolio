import React from 'react';

const BackgroundEffect: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      {/* Floating Blobs */}
      <div className="absolute top-[10%] left-[10%] w-[400px] h-[400px] bg-purple-600/5 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] bg-blue-600/5 blur-[100px] rounded-full animate-bounce duration-[10000ms]"></div>
      
      {/* Particles (CSS only simple implementation) */}
      {[...Array(20)].map((_, i) => (
        <div 
          key={i}
          className="absolute bg-purple-500/20 rounded-full"
          style={{
            width: Math.random() * 4 + 1 + 'px',
            height: Math.random() * 4 + 1 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            animation: `float ${Math.random() * 10 + 10}s linear infinite`,
            opacity: Math.random() * 0.5
          }}
        ></div>
      ))}

      <style>{`
        @keyframes float {
          0% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-100px) translateX(20px); }
          100% { transform: translateY(0) translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default BackgroundEffect;