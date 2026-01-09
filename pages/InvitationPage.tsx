
import React from 'react';
import { Participant } from '../types';

interface InvitationPageProps {
  participants: Participant[];
  onStart: () => void;
  onReset?: () => void;
}

const InvitationPage: React.FC<InvitationPageProps> = ({ participants, onStart, onReset }) => {
  const row1 = participants.slice(0, 5);
  const row2 = participants.slice(5, 10);

  return (
    <div 
      className="min-h-[calc(100vh-140px)] flex flex-col items-center justify-center bg-[#020617] relative overflow-hidden font-inter select-none"
    >
      {/* --- CINEMATIC BACKGROUND --- */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Dynamic Gradient Base */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0A0A] via-[#020617] to-[#000000]"></div>
        
        {/* Animated Light Beams - Rose Gold Tinted */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#B76E79]/10 blur-[140px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/5 blur-[140px] rounded-full animate-pulse [animation-delay:1s]"></div>
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[40%] h-[40%] bg-[#E0BFB8]/5 blur-[120px] rounded-full animate-pulse [animation-delay:2s]"></div>
        
        {/* Particle/Grid Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ 
          backgroundImage: `linear-gradient(to right, #ffffff05 1px, transparent 1px), linear-gradient(to bottom, #ffffff05 1px, transparent 1px)`,
          backgroundSize: '40px 40px' 
        }}></div>
      </div>

      {/* --- HEADER SECTION --- */}
      <div className="z-10 text-center mb-8 flex flex-col items-center">
        {/* Floating Logo Badge */}
        <div className="relative mb-4 animate-bounce-slow">
           <div className="w-16 h-16 bg-gradient-to-br from-[#E0BFB8] to-[#B76E79] rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(183,110,121,0.2)] ring-4 ring-[#B76E79]/20">
             <span className="text-[#2D1B1E] font-black text-4xl italic drop-shadow-sm">I</span>
           </div>
           <div className="absolute -inset-2 rounded-full border border-[#B76E79]/20 animate-ping opacity-20"></div>
        </div>

        {/* Title Group */}
        <div className="space-y-1 mb-6 animate-in fade-in slide-in-from-top-10 duration-1000">
           <h1 className="text-4xl md:text-8xl font-black italic tracking-tighter text-white uppercase leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
             IPL <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white/80 to-[#E0BFB8]/40 not-italic tracking-normal ml-2">AUCTION</span>
           </h1>
           <div className="flex items-center justify-center gap-3">
              <div className="h-px w-10 bg-gradient-to-l from-[#B76E79] to-transparent"></div>
              <span className="text-xl md:text-3xl font-black text-[#E0BFB8] tracking-[0.2em] italic uppercase">2026</span>
              <div className="h-px w-10 bg-gradient-to-r from-[#B76E79] to-transparent"></div>
           </div>
        </div>
        
        <div className="px-5 py-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-md mb-6 flex items-center gap-4">
           <p className="text-[9px] md:text-xs font-black text-[#E0BFB8]/40 uppercase tracking-[0.4em]">Exclusive Franchise Owners Roster</p>
           {onReset && (
             <button 
              onClick={(e) => { e.stopPropagation(); onReset(); }}
              className="bg-rose-950/40 hover:bg-rose-600/40 text-rose-500 px-3 py-1 rounded-full border border-rose-500/20 text-[8px] font-black tracking-widest uppercase transition-all hover:scale-105 active:scale-95"
             >
               Restart Session
             </button>
           )}
        </div>
      </div>

      {/* --- PARTICIPANT GRID (5 UP, 5 DOWN) --- */}
      <div className="z-10 w-full max-w-5xl px-6 flex flex-col gap-4 md:gap-6 cursor-pointer" onClick={onStart}>
        
        {/* Row 1 */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 animate-in slide-in-from-left-20 fade-in duration-700">
          {row1.map((p, idx) => (
            <ParticipantCard key={p.id} name={p.name} index={idx + 1} />
          ))}
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 animate-in slide-in-from-right-20 fade-in duration-700 [animation-delay:200ms]">
          {row2.map((p, idx) => (
            <ParticipantCard key={p.id} name={p.name} index={idx + 6} />
          ))}
        </div>
      </div>

      {/* --- CALL TO ACTION --- */}
      <div className="z-10 mt-12 flex flex-col items-center gap-4">
          <button 
            onClick={onStart}
            className="group/btn relative px-12 py-5 bg-gradient-to-br from-white to-[#E0BFB8] text-black font-black text-2xl italic tracking-tighter uppercase rounded-[30px] shadow-[0_20px_60px_rgba(224,191,184,0.3)] hover:scale-110 active:scale-95 transition-all"
          >
            Enter The Arena →
            <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-r from-transparent via-white/50 to-transparent animate-shine pointer-events-none opacity-0 group-hover/btn:opacity-100"></div>
          </button>
          <span className="text-[#E0BFB8]/10 text-[8px] font-bold uppercase tracking-[0.4em]">Official Virtual Simulation 1.1.0 • Rose Gold Edition</span>
      </div>

      {/* Global CSS for custom animations */}
      <style>{`
        @keyframes shine {
          0% { transform: translateX(-150%) skewX(-15deg); }
          50%, 100% { transform: translateX(150%) skewX(-15deg); }
        }
        .animate-shine {
          animation: shine 4s infinite linear;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

// Sub-component for clean Participant Card - Rose Gold Edition
const ParticipantCard: React.FC<{ name: string; index: number }> = ({ name, index }) => {
  return (
    <div className="group/card relative">
      <div className="relative p-4 md:p-5 bg-gradient-to-br from-white/10 to-transparent border border-white/10 rounded-[24px] backdrop-blur-xl shadow-xl transition-all duration-500 group-hover/card:scale-105 group-hover/card:border-[#B76E79]/50 group-hover/card:-translate-y-1.5 overflow-hidden flex flex-col items-center justify-center min-h-[120px] md:min-h-[150px]">
        
        {/* Glow Effect on Hover (Rose Gold) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#B76E79]/10 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"></div>
        
        {/* Shine Animation Overlay */}
        <div className="absolute inset-0 w-[50%] h-full bg-gradient-to-r from-transparent via-[#E0BFB8]/10 to-transparent skew-x-[-15deg] translate-x-[-150%] group-hover/card:animate-shine pointer-events-none"></div>

        {/* Corner Index Number */}
        <div className="absolute top-2.5 right-4 text-[9px] font-black text-white/20 group-hover/card:text-[#E0BFB8]/60 transition-colors">
          #{index.toString().padStart(2, '0')}
        </div>

        {/* Decorative Badge Element (Rose Gold) */}
        <div className="w-8 h-0.5 md:w-10 md:h-1 bg-white/5 rounded-full mb-4 group-hover/card:bg-[#B76E79]/40 transition-colors"></div>

        {/* Owner Name */}
        <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-tighter text-center drop-shadow-lg group-hover/card:text-white group-hover/card:drop-shadow-[0_0_12px_rgba(224,191,184,0.4)] transition-all">
          {name}
        </h3>

        {/* Status/Label */}
        <div className="mt-3 flex flex-col items-center gap-0.5 opacity-20 group-hover/card:opacity-100 transition-all transform group-hover/card:translate-y-0 translate-y-1">
           <div className="flex items-center gap-1.5">
              <div className="w-0.5 h-0.5 rounded-full bg-[#B76E79]"></div>
              <span className="text-[7px] font-black text-[#E0BFB8] uppercase tracking-[0.2em]">FRANCHISE OWNER</span>
              <div className="w-0.5 h-0.5 rounded-full bg-[#B76E79]"></div>
           </div>
        </div>

        {/* Card Frame (only visible on hover) */}
        <div className="absolute inset-0 border border-[#B76E79]/0 rounded-[24px] group-hover/card:border-[#B76E79]/20 transition-all duration-500 pointer-events-none"></div>
      </div>
    </div>
  );
};

export default InvitationPage;
