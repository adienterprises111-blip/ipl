
import React from 'react';
import { Participant, Player } from '../types';

interface SquadsPageProps {
  participants: Participant[];
}

const SquadTable: React.FC<{ participant: Participant }> = ({ participant }) => {
  const renderRow = (label: string, players: Player[], slots: number) => {
    const rows = [];
    for (let i = 0; i < slots; i++) {
      const p = players[i];
      rows.push(
        <tr key={`${label}-${i}`} className="border-b border-purple-500/5 last:border-0 hover:bg-purple-500/5 transition-colors">
          <td className="px-3 py-2 text-[8px] font-black text-purple-700 uppercase tracking-tighter w-1/4">{label}</td>
          <td className="px-3 py-2 text-[10px] font-black text-white uppercase truncate max-w-[120px]">
            {p ? p.name : <span className="text-slate-800 italic font-medium opacity-30">Open Slot</span>}
          </td>
          <td className="px-3 py-2 text-[9px] font-black text-right text-purple-400/80">
            {p ? `${p.price} pts` : '-'}
          </td>
        </tr>
      );
    }
    return rows;
  };

  const currentCount = (
    participant.squad.batters.length + 
    participant.squad.bowlers.length + 
    participant.squad.allrounders.length + 
    (participant.squad.subBatter ? 1 : 0) + 
    (participant.squad.subBowler ? 1 : 0)
  );

  return (
    <div className="bg-purple-950/10 backdrop-blur-sm rounded-[24px] shadow-2xl border border-purple-500/10 overflow-hidden flex flex-col hover:border-purple-500/30 transition-all group">
      <div className="bg-black/40 p-3 flex flex-col gap-1 border-b border-purple-500/5">
        <h3 className="text-white font-black text-xl uppercase italic tracking-tighter leading-none group-hover:text-purple-400 transition-colors">{participant.name}</h3>
        <div className="flex justify-between items-end mt-1">
          <span className="text-purple-500/30 text-[8px] font-bold uppercase tracking-widest">Inventory</span>
          <span className="text-purple-300 font-black text-base leading-none">
            {participant.budget} <span className="text-[9px] uppercase opacity-40">pts</span>
          </span>
        </div>
      </div>
      
      <div className="flex-grow overflow-hidden">
        <table className="w-full table-fixed border-collapse">
          <thead>
            <tr className="bg-black/20">
              <th className="px-3 py-1 text-left text-[8px] font-black text-purple-900 uppercase tracking-widest">Role</th>
              <th className="px-3 py-1 text-left text-[8px] font-black text-purple-900 uppercase tracking-widest">Name</th>
              <th className="px-3 py-1 text-right text-[8px] font-black text-purple-900 uppercase tracking-widest">Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-purple-900/10"><td colSpan={3} className="px-3 py-0.5 text-[7px] font-black text-purple-500/40 uppercase text-center border-y border-purple-500/5">Batters (4)</td></tr>
            {renderRow("BAT", participant.squad.batters, 4)}
            
            <tr className="bg-purple-900/10"><td colSpan={3} className="px-3 py-0.5 text-[7px] font-black text-purple-500/40 uppercase text-center border-y border-purple-500/5">Bowlers (4)</td></tr>
            {renderRow("BWL", participant.squad.bowlers, 4)}
            
            <tr className="bg-purple-900/10"><td colSpan={3} className="px-2 py-0.5 text-[7px] font-black text-purple-500/40 uppercase text-center border-y border-purple-500/5">All-Round (3)</td></tr>
            {renderRow("ALL", participant.squad.allrounders, 3)}
            
            <tr className="bg-purple-900/10"><td colSpan={3} className="px-3 py-0.5 text-[7px] font-black text-purple-500/40 uppercase text-center border-y border-purple-500/5">Subs (1+1)</td></tr>
            {renderRow("S-BAT", participant.squad.subBatter ? [participant.squad.subBatter] : [], 1)}
            {renderRow("S-BWL", participant.squad.subBowler ? [participant.squad.subBowler] : [], 1)}
          </tbody>
        </table>
      </div>
      
      <div className="bg-black/60 p-2 border-t border-purple-500/5 flex justify-between items-center">
        <div className="flex gap-0.5">
          {[...Array(13)].map((_, i) => (
            <div key={i} className={`w-1 h-1 rounded-full ${i < currentCount ? 'bg-purple-400' : 'bg-purple-950'}`}></div>
          ))}
        </div>
        <span className="text-[8px] font-black text-purple-900 uppercase">13 Slot Capacity</span>
      </div>
    </div>
  );
};

const SquadsPage: React.FC<SquadsPageProps> = ({ participants }) => {
  return (
    <div className="p-4 md:p-8 bg-[#020617] min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 bg-purple-950/10 p-6 md:p-8 rounded-[40px] shadow-2xl gap-6 border border-purple-500/10">
        <div>
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter italic">
            Sheet 3: <span className="text-purple-400 font-black not-italic">Squad Tracker</span>
          </h2>
          <p className="text-purple-700 font-bold uppercase text-[10px] tracking-[0.4em] mt-3">Strategic Review of Purchased Inventories</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-black/60 px-6 py-4 rounded-3xl text-center border border-purple-500/5">
            <p className="text-[9px] font-black text-purple-900 uppercase mb-1">Total Teams</p>
            <p className="text-2xl font-black text-white">10</p>
          </div>
          <div className="bg-black/60 px-6 py-4 rounded-3xl text-center border border-purple-500/5">
            <p className="text-[9px] font-black text-purple-900 uppercase mb-1">Squad Target</p>
            <p className="text-2xl font-black text-purple-400">13</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {participants.map(p => (
          <SquadTable key={p.id} participant={p} />
        ))}
      </div>
    </div>
  );
};

export default SquadsPage;
