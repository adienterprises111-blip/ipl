
import React, { useState } from 'react';
import { Player, Participant } from '../types';
import { playSound } from '../utils/sounds';

interface AuctionPageProps {
  currentPlayer: Player;
  currentBid: number;
  setCurrentBid: (v: number) => void;
  participants: Participant[];
  onNext: () => void;
  onUnsold: () => void;
  onSell: (pid: string) => void;
  onUndo: () => void;
  canUndo: boolean;
  totalPlayers: number;
  remainingPlayers: number;
  isStarted: boolean;
  onStart: () => void;
  showNextPrompt: boolean;
  onGoToNext: () => void;
}

const AuctionPage: React.FC<AuctionPageProps> = ({
  currentPlayer,
  currentBid,
  setCurrentBid,
  participants,
  onNext,
  onUnsold,
  onSell,
  onUndo,
  canUndo,
  totalPlayers,
  remainingPlayers,
  isStarted,
  onStart,
  showNextPrompt,
  onGoToNext
}) => {
  const [showRevise, setShowRevise] = useState(false);
  const [reviseValue, setReviseValue] = useState(currentBid.toString());
  const [confirmingSale, setConfirmingSale] = useState<{ participantId: string; name: string } | null>(null);

  const handleReviseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(reviseValue);
    if (!isNaN(val)) {
      setCurrentBid(val);
      setShowRevise(false);
      playSound('bid');
    }
  };

  const decreaseBid = () => {
    setCurrentBid(Math.max(0, currentBid - 10));
    playSound('bid');
  };

  const increaseBid = (amount: number) => {
    setCurrentBid(currentBid + amount);
    playSound('bid');
  };

  const getRoleColor = (role: string) => {
    const r = role.toLowerCase();
    if (r.includes('batter')) return 'from-purple-600 to-indigo-400';
    if (r.includes('bowler')) return 'from-violet-500 to-fuchsia-400';
    if (r.includes('allrounder')) return 'from-purple-700 to-pink-500';
    return 'from-purple-500 to-blue-400';
  };

  const getTeamColor = (team: string) => {
    const colors: Record<string, string> = {
      'CSK': 'text-purple-300',
      'MI': 'text-purple-400',
      'RCB': 'text-purple-500',
      'KKR': 'text-purple-600',
      'SRH': 'text-purple-700',
      'DC': 'text-indigo-400',
      'RR': 'text-fuchsia-400',
      'PBKS': 'text-fuchsia-600',
      'LSG': 'text-violet-400',
      'GT': 'text-slate-400'
    };
    return colors[team] || 'text-white';
  };

  if (!isStarted) {
    return (
      <div className="h-[calc(100vh-140px)] flex flex-col items-center justify-center bg-[#020617] p-8">
        <div className="bg-purple-900/20 p-16 rounded-[60px] border border-purple-500/20 text-center shadow-2xl relative overflow-hidden group">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-purple-500/20 blur-[80px] rounded-full group-hover:scale-125 transition-transform"></div>
          <div className="z-10 relative">
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter mb-8 leading-none">
              READY TO <span className="text-purple-500">BEGIN?</span>
            </h2>
            <p className="text-slate-400 font-bold uppercase tracking-[0.4em] text-xs mb-12">The first player is ready to enter the arena</p>
            <button 
              onClick={onStart}
              className="bg-purple-600 hover:bg-purple-500 text-white px-12 py-5 rounded-[28px] font-black text-2xl uppercase tracking-tighter italic transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              Start Auction
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentPlayer) {
    return (
      <div className="h-[calc(100vh-140px)] flex flex-col items-center justify-center bg-[#020617] p-8 text-center">
        <h2 className="text-5xl font-black text-purple-500 uppercase italic tracking-tighter mb-4">No Available Players</h2>
        <p className="text-slate-400 font-bold uppercase tracking-[0.3em]">All players are either sold, unsold, or skipped.</p>
      </div>
    );
  }

  const buyerName = currentPlayer.status === 'sold' && currentPlayer.soldTo ? participants.find(p => p.id === currentPlayer.soldTo)?.name : '';

  return (
    <div className="p-2 md:p-3 max-w-full mx-auto flex flex-col h-[calc(100vh-140px)] overflow-hidden bg-[#020617]">
      <div className="grid grid-cols-5 md:grid-cols-11 gap-2 mb-3 px-2 items-center">
        {participants.map(p => (
          <div key={p.id} className="bg-purple-950/20 border-t border-purple-500/30 rounded-xl p-2 text-center shadow-lg flex flex-col justify-center min-h-[70px] transition-all hover:bg-purple-900/40">
            <p className="text-xs md:text-sm font-black text-purple-200 uppercase tracking-tighter truncate leading-none mb-1.5">{p.name}</p>
            <p className="text-sm md:text-lg font-black text-white leading-none">{p.budget}</p>
          </div>
        ))}
        <div className="bg-purple-900/40 border border-purple-400/50 rounded-xl p-2 text-center shadow-xl flex flex-col justify-center min-h-[70px] col-span-1">
          <p className="text-[8px] font-black text-purple-300 uppercase tracking-tighter leading-none mb-1">REMAIN</p>
          <p className="text-xs md:text-base font-black text-white leading-none">{remainingPlayers}</p>
        </div>
      </div>

      <div className="flex-grow flex flex-col gap-3 min-h-0 px-2 relative">
        <div className="bg-purple-950/10 rounded-[48px] shadow-[0_0_100px_rgba(88,28,135,0.2)] p-4 md:p-8 border-4 border-white/5 ring-1 ring-purple-500/20 relative overflow-hidden flex flex-col justify-center items-center text-center flex-grow min-h-0 animate-in zoom-in-95 duration-500">
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br ${getRoleColor(currentPlayer.role)} opacity-[0.12] blur-[120px] pointer-events-none rounded-full animate-pulse`}></div>
          
          <div className="z-10 flex flex-col items-center w-full">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-purple-500/20"></span>
              <span className={`bg-gradient-to-r ${getRoleColor(currentPlayer.role)} text-white px-6 py-1.5 rounded-full text-[10px] font-black tracking-[0.3em] shadow-[0_0_30px_rgba(167,139,250,0.3)] uppercase`}>
                {showNextPrompt ? 'ROUND COMPLETE' : 'LIVE BIDDING'}
              </span>
              <span className="h-px w-8 bg-purple-500/20"></span>
            </div>

            <h2 className={`text-6xl md:text-[8rem] font-black uppercase tracking-tighter mb-2 leading-tight break-words max-w-full px-4 text-transparent bg-clip-text bg-gradient-to-b from-[#FFF5C3] via-[#D4AF37] to-[#8A6D3B] drop-shadow-[0_15px_20px_rgba(0,0,0,1)] transition-all duration-700 ${showNextPrompt ? 'opacity-20 blur-md scale-90' : 'opacity-100'}`}>
              {currentPlayer.name}
            </h2>
            
            <div className={`flex flex-wrap justify-center gap-4 items-center mb-6 transition-all duration-500 ${showNextPrompt ? 'opacity-10 blur-md' : ''}`}>
              <span className={`text-2xl md:text-4xl font-bold bg-gradient-to-r ${getRoleColor(currentPlayer.role)} bg-clip-text text-transparent uppercase tracking-wider`}>
                {currentPlayer.role}
              </span>
              <span className={`text-2xl md:text-4xl font-black ${getTeamColor(currentPlayer.team)} uppercase italic tracking-tighter`}>
                {currentPlayer.team}
              </span>
            </div>

            <div className={`flex flex-col items-center gap-3 w-full max-w-xl mx-auto transition-all duration-500 ${showNextPrompt ? 'opacity-10 blur-md pointer-events-none' : ''}`}>
              <div className="bg-black/80 px-12 py-7 rounded-[40px] border-2 border-purple-500/20 shadow-2xl group relative overflow-hidden w-full flex flex-col items-center justify-center">
                <p className="text-[11px] font-black text-purple-400/40 uppercase tracking-[0.4em] mb-2 text-center">Current Bidding Price</p>
                <div className="flex items-baseline justify-center gap-3 w-full text-center">
                  <p className="text-6xl md:text-8xl font-black text-white leading-none">{currentBid}</p>
                  <span className="text-2xl md:text-3xl text-purple-400 tracking-widest font-black italic">PTS</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 mt-3">
                <div className="flex gap-4">
                  <button onClick={decreaseBid} className="bg-purple-900/30 border border-purple-500/20 text-red-400 font-black px-6 py-2 rounded-2xl text-[10px] uppercase hover:bg-purple-800/40 transition-all active:scale-95 shadow-sm">- 10 Pts</button>
                  <button onClick={() => { setShowRevise(!showRevise); setReviseValue(currentBid.toString()); }} className="bg-purple-900/30 border border-purple-500/20 text-purple-300 font-black px-6 py-2 rounded-2xl text-[10px] uppercase hover:bg-purple-800/40 transition-all shadow-sm">{showRevise ? 'Close' : 'Revise'}</button>
                </div>
                {showRevise && (
                  <form onSubmit={handleReviseSubmit} className="flex gap-2 bg-purple-950 p-2 rounded-2xl border border-purple-400/30 shadow-2xl animate-in zoom-in-95 duration-200">
                    <input type="number" value={reviseValue} onChange={(e) => setReviseValue(e.target.value)} className="w-28 px-4 py-2 bg-black border border-purple-500/30 rounded-xl font-bold text-center text-lg text-white outline-none" autoFocus />
                    <button type="submit" className="bg-purple-500 text-white px-6 py-2 rounded-xl font-bold text-xs uppercase">Update</button>
                  </form>
                )}
              </div>
            </div>

            {/* Central Info Overlay after Action */}
            {showNextPrompt && (
              <div className="absolute inset-0 z-50 flex flex-col items-center justify-center animate-in zoom-in-50 duration-500 space-y-6">
                {currentPlayer.status === 'sold' && (
                  <div className="text-center bg-black/60 p-10 rounded-[50px] border-4 border-green-500/30 backdrop-blur-3xl shadow-[0_0_100px_rgba(34,197,94,0.3)]">
                    <p className="text-green-500 font-black text-2xl uppercase tracking-[0.5em] mb-4">SOLD TO</p>
                    <p className="text-7xl md:text-9xl font-black text-white uppercase italic tracking-tighter mb-2 drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">{buyerName}</p>
                    <p className="text-4xl md:text-6xl font-black text-yellow-400 italic">FOR {currentPlayer.price} PTS</p>
                  </div>
                )}
                {currentPlayer.status === 'unsold' && (
                  <div className="text-center bg-black/60 p-10 rounded-[50px] border-4 border-red-500/30 backdrop-blur-3xl">
                    <p className="text-red-500 font-black text-7xl uppercase italic tracking-tighter">UNSOLD</p>
                  </div>
                )}
                {currentPlayer.status === 'skipped' && (
                  <div className="text-center bg-black/60 p-10 rounded-[50px] border-4 border-slate-500/30 backdrop-blur-3xl">
                    <p className="text-slate-400 font-black text-7xl uppercase italic tracking-tighter">SKIPPED</p>
                  </div>
                )}
                <button 
                  onClick={onGoToNext}
                  className="bg-gradient-to-br from-yellow-400 via-amber-600 to-yellow-800 text-black px-16 py-8 rounded-[40px] font-black text-4xl uppercase tracking-tighter italic shadow-[0_20px_60px_rgba(251,191,36,0.4)] hover:scale-110 active:scale-95 transition-all border-4 border-white/30 animate-pulse"
                >
                  NEXT PLAYER →
                </button>
              </div>
            )}
          </div>
        </div>

        <div className={`grid grid-cols-2 md:grid-cols-4 gap-3 transition-opacity duration-500 ${showNextPrompt ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
          <div className="flex gap-2 col-span-1 md:col-span-2">
            <button onClick={onUndo} disabled={!canUndo} className={`flex-grow border-2 font-black py-4 rounded-2xl transition-all uppercase text-xs shadow-lg ${canUndo ? 'bg-purple-600 border-purple-800 text-white hover:bg-purple-500 active:scale-95' : 'bg-purple-950 border-purple-900 text-purple-900 opacity-50 cursor-not-allowed'}`}>Undo</button>
            <button onClick={() => increaseBid(20)} className="flex-grow bg-white hover:bg-slate-100 text-purple-950 font-black py-4 rounded-2xl transition-all uppercase text-xs border-b-8 border-purple-200 active:border-b-0 active:translate-y-1 shadow-xl">+ 20 Points</button>
          </div>
          <button onClick={() => increaseBid(50)} className="bg-white hover:bg-slate-100 text-purple-950 font-black py-4 rounded-2xl transition-all uppercase text-xs border-b-8 border-purple-200 active:border-b-0 active:translate-y-1 shadow-xl">+ 50 Points</button>
          <button onClick={onNext} className="bg-red-950/20 border border-red-500/10 hover:bg-red-900/30 text-red-300 font-black py-4 rounded-2xl transition-all uppercase text-xs shadow-md">Skip Player →</button>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 gap-3 pb-2 transition-opacity duration-500 ${showNextPrompt ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
          <button onClick={onUnsold} className="bg-gradient-to-r from-red-700 to-rose-900 hover:brightness-110 text-white font-black py-5 rounded-3xl transition-all uppercase text-lg shadow-xl border-b-8 border-red-950 active:border-b-0 active:translate-y-1">Mark as UNSOLD</button>
          <div className="relative group">
            <select 
              className="w-full bg-gradient-to-r from-green-600 to-emerald-800 hover:brightness-110 text-white font-black py-5 rounded-3xl appearance-none text-center cursor-pointer px-6 uppercase text-lg border-b-8 border-emerald-950 shadow-xl" 
              value="" 
              onChange={(e) => { 
                const pId = e.target.value; 
                if (pId) { 
                  const p = participants.find(part => part.id === pId); 
                  setConfirmingSale({ participantId: pId, name: p?.name || 'Unknown' }); 
                } 
              }}
            >
              <option value="" disabled>FINAL SALE TO...</option>
              {participants.map(p => <option key={p.id} value={p.id} className="text-slate-800 font-bold">{p.name} ({p.budget} pts)</option>)}
            </select>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-white/50"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path></svg></div>
          </div>
        </div>
      </div>

      {confirmingSale && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-slate-900 rounded-[40px] shadow-[0_0_100px_rgba(139,92,246,0.3)] w-full max-w-lg overflow-hidden border border-purple-500/20 animate-in zoom-in-95 duration-300">
            <div className={`p-8 bg-gradient-to-r ${getRoleColor(currentPlayer.role)} text-white text-center shadow-lg`}><h3 className="text-4xl font-black uppercase tracking-tighter leading-none">{currentPlayer.name}</h3></div>
            <div className="p-8 text-center bg-black/40">
              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-[10px] font-black text-purple-400/40 uppercase tracking-widest">Buyer</p>
                  <p className="text-3xl font-black text-white uppercase tracking-tight">{confirmingSale.name}</p>
                </div>
                <div className="flex justify-center items-center gap-4">
                  <p className="text-5xl font-black text-purple-300">{currentBid} <span className="text-lg text-white/20">PTS</span></p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setConfirmingSale(null)} className="py-4 rounded-2xl bg-slate-800 text-slate-400 font-black uppercase tracking-widest text-xs hover:bg-slate-700">Cancel</button>
                <button onClick={() => { onSell(confirmingSale.participantId); setConfirmingSale(null); }} className="py-4 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-black uppercase tracking-widest text-xs shadow-xl hover:brightness-110 transition-all active:scale-95">Confirm Sale</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuctionPage;
