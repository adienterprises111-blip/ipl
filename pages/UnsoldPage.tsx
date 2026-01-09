
import React from 'react';
import { Player } from '../types';

interface UnsoldPageProps {
  unsoldPlayers: Player[];
}

const UnsoldPage: React.FC<UnsoldPageProps> = ({ unsoldPlayers }) => {
  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto bg-[#020617] min-h-screen">
      <div className="bg-purple-950/10 rounded-[32px] shadow-2xl overflow-hidden border border-purple-500/10 backdrop-blur-xl">
        <div className="p-8 bg-black/40 border-b border-purple-500/10 flex justify-between items-center">
          <div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter">
              Skipped <span className="text-purple-500">Assets</span>
            </h2>
            <p className="text-purple-800 font-bold uppercase text-[10px] tracking-widest mt-1">Sheet 4: Recovery Pool for Next Round</p>
          </div>
          <div className="bg-purple-600 text-white px-5 py-2 rounded-2xl font-black text-2xl shadow-[0_0_20px_rgba(147,51,234,0.3)]">
            {unsoldPlayers.length}
          </div>
        </div>
        
        <div className="p-6 min-h-[500px]">
          {unsoldPlayers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-slate-900">
              <svg className="w-24 h-24 mb-4 opacity-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
              <p className="text-2xl font-black uppercase tracking-[0.3em] italic opacity-20 text-purple-900">No Skipped Players</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {unsoldPlayers.map((p, idx) => (
                <div key={idx} className="bg-black/20 hover:bg-purple-900/20 p-6 rounded-3xl flex justify-between items-center border border-purple-500/10 transition-all group">
                  <div>
                    <p className="text-xl font-black text-white group-hover:text-purple-400 transition-colors uppercase tracking-tight">{p.name}</p>
                    <div className="flex gap-2 items-center mt-1">
                      <span className="text-[9px] bg-purple-950 text-purple-400 font-black px-2 py-0.5 rounded uppercase border border-purple-500/20">{p.team}</span>
                      <span className="text-[9px] bg-white/5 text-purple-800 font-bold px-2 py-0.5 rounded uppercase">{p.role}</span>
                    </div>
                  </div>
                  <div className="bg-black/60 px-3 py-1 rounded-full border border-purple-500/20">
                    <span className="text-[9px] text-purple-500 font-black uppercase tracking-tighter">Skipped</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="p-8 bg-black text-center border-t border-purple-500/5">
          <p className="text-purple-950 text-[9px] font-bold uppercase tracking-[0.5em]">IPL 2026 • PURPLE EDITION UNSOLD LOG</p>
        </div>
      </div>
    </div>
  );
};

export default UnsoldPage;
