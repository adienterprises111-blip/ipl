
import React from 'react';
import { Player } from '../types';

interface RemainingPlayersPageProps {
  players: Player[];
}

const RemainingPlayersPage: React.FC<RemainingPlayersPageProps> = ({ players }) => {
  const availablePlayers = players.filter(p => p.status === 'available');

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto bg-[#020617] min-h-screen">
      <div className="bg-purple-950/10 rounded-[40px] shadow-2xl overflow-hidden border border-purple-500/10 backdrop-blur-xl">
        <div className="p-8 bg-black/40 border-b border-purple-500/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">
              Sheet 4: <span className="text-purple-400 not-italic">Pool Inventory</span>
            </h2>
            <p className="text-purple-800 font-bold uppercase text-[10px] tracking-[0.4em] mt-1 opacity-60">Full Real-Time Status of Available Players</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-purple-900 border border-purple-500/10 px-6 py-4 rounded-3xl text-center shadow-inner">
              <p className="text-[8px] font-black text-purple-400 uppercase mb-1">Remaining</p>
              <p className="text-2xl font-black text-white">{availablePlayers.length}</p>
            </div>
            <div className="bg-white px-6 py-4 rounded-3xl text-center shadow-2xl transform hover:scale-105 transition-transform">
              <p className="text-[8px] font-black text-slate-500 uppercase mb-1">Total Pool</p>
              <p className="text-2xl font-black text-black">{players.length}</p>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          {availablePlayers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 text-slate-800">
              <svg className="w-24 h-24 mb-6 opacity-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-3xl font-black uppercase tracking-[0.4em] italic opacity-10">Pool Depleted</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
              {availablePlayers.map((p, idx) => (
                <div key={p.id} className="bg-black/40 hover:bg-purple-900/20 p-5 rounded-[28px] flex flex-col justify-between border border-purple-500/10 hover:border-purple-500/30 transition-all group shadow-xl">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-[8px] font-black text-purple-900 group-hover:text-purple-600 uppercase"># {idx + 1}</span>
                      <span className="text-[9px] bg-black text-white font-black px-2 py-0.5 rounded-lg border border-purple-500/10 shadow-md">{p.team}</span>
                    </div>
                    <p className="text-lg font-black text-slate-100 uppercase tracking-tight group-hover:text-purple-400 transition-colors leading-tight mb-2 truncate">{p.name}</p>
                    <p className="text-[9px] font-black text-purple-700 uppercase tracking-widest bg-white/5 inline-block px-2 py-1 rounded-md">{p.role}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-purple-500/5 flex justify-between items-center">
                    <span className="text-[8px] font-black text-purple-950 uppercase italic">Min: 50 pts</span>
                    <span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_100px_rgba(168,85,247,0.5)] animate-pulse"></span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="p-8 bg-black text-center border-t border-purple-500/5">
          <p className="text-purple-950 text-[10px] font-bold uppercase tracking-[0.6em]">OFFICIAL IPL 2026 POOL LEDGER • SHEET 4 • PURPLE EDITION</p>
        </div>
      </div>
    </div>
  );
};

export default RemainingPlayersPage;
