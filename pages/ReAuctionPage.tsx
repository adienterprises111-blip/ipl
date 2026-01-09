
import React from 'react';
import { Player } from '../types';

interface ReAuctionPageProps {
  unsoldPlayers: Player[];
  onBringBack: (id: string) => void;
}

const ReAuctionPage: React.FC<ReAuctionPageProps> = ({ unsoldPlayers, onBringBack }) => {
  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto bg-[#020617] min-h-screen">
      <div className="bg-purple-950/10 rounded-[40px] shadow-2xl overflow-hidden border border-purple-500/10 backdrop-blur-xl">
        <div className="p-8 bg-black/40 border-b border-purple-500/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic leading-none">
              Sheet 5: <span className="text-purple-400 not-italic">Unsold Re-Auction</span>
            </h2>
            <p className="text-purple-800 font-bold uppercase text-[10px] tracking-[0.4em] mt-3">Recovery Round for Unpurchased Players</p>
          </div>
          <div className="bg-purple-600 text-white px-8 py-4 rounded-3xl font-black text-3xl shadow-[0_0_40px_rgba(147,51,234,0.3)]">
            {unsoldPlayers.length}
          </div>
        </div>
        
        <div className="p-8 min-h-[500px]">
          {unsoldPlayers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 text-slate-800">
              <svg className="w-24 h-24 mb-6 opacity-10 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <p className="text-3xl font-black uppercase tracking-[0.4em] italic opacity-20 text-purple-900">No Unsold Players</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {unsoldPlayers.map((p) => (
                <div key={p.id} className="bg-black/40 p-6 rounded-[32px] border border-purple-500/10 hover:border-purple-500/40 transition-all group flex flex-col justify-between h-48 relative overflow-hidden">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] bg-purple-900/50 text-purple-300 font-black px-3 py-1 rounded-full border border-purple-500/20">{p.team}</span>
                      <span className="text-[10px] font-black text-purple-900 uppercase tracking-widest">{p.role}</span>
                    </div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight group-hover:text-purple-400 transition-colors">{p.name}</h3>
                  </div>

                  <button 
                    onClick={() => onBringBack(p.id)}
                    className="w-full bg-white hover:bg-purple-500 hover:text-white text-black font-black py-3 rounded-2xl transition-all uppercase text-xs tracking-widest shadow-lg mt-4 flex items-center justify-center gap-2 group/btn active:scale-95"
                  >
                    Auction Again
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReAuctionPage;
