
import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { PLAYERS, INITIAL_PARTICIPANTS, BASE_PRICE } from './constants';
import { Player, Participant } from './types';
import { playSound, playIPLTrumpet, announcePlayer, announceBuyer } from './utils/sounds';

// Pages
import InvitationPage from './pages/InvitationPage';
import AuctionPage from './pages/AuctionPage';
import SquadsPage from './pages/SquadsPage';
import RemainingPlayersPage from './pages/RemainingPlayersPage';
import ReAuctionPage from './pages/ReAuctionPage';
import SkipPlayersPage from './pages/SkipPlayersPage';

interface HistoryEntry {
  players: Player[];
  participants: Participant[];
  index: number;
}

const STORAGE_KEY = 'ipl_auction_2026_state';

const AppContent: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isResetting = useRef(false);

  // --- Persistence Logic ---
  const loadState = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to load saved state", e);
      }
    }
    return null;
  };

  const savedState = useMemo(() => loadState(), []);

  // Initialize state from saved or constants
  const [players, setPlayers] = useState<Player[]>(savedState?.players || PLAYERS);
  const [participants, setParticipants] = useState<Participant[]>(savedState?.participants || INITIAL_PARTICIPANTS);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(savedState?.currentPlayerIndex || 0);
  const [unsoldPlayers, setUnsoldPlayers] = useState<Player[]>(savedState?.unsoldPlayers || []);
  const [skippedPlayers, setSkippedPlayers] = useState<Player[]>(savedState?.skippedPlayers || []);
  const [auctionStarted, setAuctionStarted] = useState(savedState?.auctionStarted || false);
  
  // Non-persistent ephemeral state
  const [currentBid, setCurrentBid] = useState(BASE_PRICE);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [showNextPrompt, setShowNextPrompt] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(savedState ? "Session Loaded" : null);

  // --- Manual Save Function ---
  const handleManualSave = () => {
    if (isResetting.current) return;

    const stateToSave = {
      players,
      participants,
      currentPlayerIndex,
      unsoldPlayers,
      skippedPlayers,
      auctionStarted
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    const time = new Date().toLocaleTimeString();
    setLastSaved(time);
    alert(`Progress saved at ${time}`);
  };

  // --- Full Restart Function ---
  const resetAuction = () => {
    if (window.confirm("ARE YOU SURE? THIS WILL FULLY RESET THE AUCTION AND WIPE ALL PROGRESS FROM THE BEGINNING. YOU CANNOT GO BACK.")) {
      isResetting.current = true;
      localStorage.removeItem(STORAGE_KEY);
      localStorage.clear();
      // Force hard refresh to the home page for a completely clean start
      window.location.href = window.location.origin + window.location.pathname;
    }
  };

  const currentPlayer = players[currentPlayerIndex];

  // Stats
  const totalPlayersCount = players.length;
  const remainingPlayersCount = useMemo(() => players.filter(p => p.status === 'available').length, [players]);

  const pushHistory = useCallback(() => {
    setHistory(prev => [...prev, {
      players: JSON.parse(JSON.stringify(players)),
      participants: JSON.parse(JSON.stringify(participants)),
      index: currentPlayerIndex
    }].slice(-10));
  }, [players, participants, currentPlayerIndex]);

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setPlayers(last.players);
    setParticipants(last.participants);
    setCurrentPlayerIndex(last.index);
    setHistory(prev => prev.slice(0, -1));
    setCurrentBid(BASE_PRICE);
    setShowNextPrompt(false);
  }, [history]);

  const findNextAvailable = useCallback((currentIndex: number, currentPlayers: Player[]) => {
    let nextIdx = (currentIndex + 1) % currentPlayers.length;
    let count = 0;
    while (currentPlayers[nextIdx].status !== 'available' && count < currentPlayers.length) {
      nextIdx = (nextIdx + 1) % currentPlayers.length;
      count++;
    }
    return nextIdx;
  }, []);

  const goToNextPlayer = useCallback(() => {
    const nextIdx = findNextAvailable(currentPlayerIndex, players);
    const nextPlayer = players[nextIdx];
    
    if (nextPlayer && nextPlayer.status === 'available') {
      announcePlayer(nextPlayer.name, nextPlayer.role, nextPlayer.team);
    }
    
    setCurrentPlayerIndex(nextIdx);
    setCurrentBid(BASE_PRICE);
    setShowNextPrompt(false);
  }, [currentPlayerIndex, players, findNextAvailable]);

  useEffect(() => {
    if (auctionStarted && currentPlayer && currentPlayer.status === 'available' && !showNextPrompt) {
      announcePlayer(currentPlayer.name, currentPlayer.role, currentPlayer.team);
    }
  }, [auctionStarted]);

  const handleNextPlayer = useCallback(() => {
    pushHistory();
    playSound('skip');
    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex] = { ...currentPlayer, status: 'skipped' };
    setPlayers(updatedPlayers);
    setSkippedPlayers(prev => {
      const exists = prev.find(p => p.id === currentPlayer.id);
      if (exists) return prev;
      return [...prev, updatedPlayers[currentPlayerIndex]];
    });
    setShowNextPrompt(true);
  }, [currentPlayer, currentPlayerIndex, players, pushHistory]);

  const handleUnsold = useCallback(() => {
    pushHistory();
    playSound('unsold');
    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex] = { ...currentPlayer, status: 'unsold' };
    setPlayers(updatedPlayers);
    setUnsoldPlayers(prev => {
      const exists = prev.find(p => p.id === currentPlayer.id);
      if (exists) return prev;
      return [...prev, updatedPlayers[currentPlayerIndex]];
    });
    setShowNextPrompt(true);
  }, [currentPlayer, currentPlayerIndex, players, pushHistory]);

  const handleSell = useCallback((participantId: string) => {
    const participant = participants.find(p => p.id === participantId);
    if (!participant) return;

    if (participant.budget < currentBid) {
      alert(`${participant.name} does not have enough points!`);
      return;
    }

    const squad = JSON.parse(JSON.stringify(participant.squad));
    const isBatter = (role: string) => role.toLowerCase().includes('batter') || role.toLowerCase().includes('wicketkeeper');
    const isBowler = (role: string) => role.toLowerCase().includes('bowler');
    const isAllrounder = (role: string) => role.toLowerCase().includes('allrounder');

    let sold = false;
    const playerSold = { ...currentPlayer, status: 'sold' as const, price: currentBid, soldTo: participantId };

    if (isBatter(currentPlayer.role)) {
      if (squad.batters.length < 4) {
        squad.batters.push(playerSold);
        sold = true;
      } else if (!squad.subBatter) {
        squad.subBatter = playerSold;
        sold = true;
      }
    } else if (isBowler(currentPlayer.role)) {
      if (squad.bowlers.length < 4) {
        squad.bowlers.push(playerSold);
        sold = true;
      } else if (!squad.subBowler) {
        squad.subBowler = playerSold;
        sold = true;
      }
    } else if (isAllrounder(currentPlayer.role)) {
      if (squad.allrounders.length < 3) {
        squad.allrounders.push(playerSold);
        sold = true;
      }
    }

    if (!sold) {
      alert(`The specific slots for ${currentPlayer.role} for ${participant.name} are full!`);
      return;
    }

    pushHistory();
    playSound('sold');
    announceBuyer(participant.name, currentPlayer.name, currentBid);

    setParticipants(prev => prev.map(p => p.id === participantId ? {
      ...p,
      budget: p.budget - currentBid,
      squad
    } : p));

    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex] = { ...currentPlayer, status: 'sold', soldTo: participantId, price: currentBid };
    setPlayers(updatedPlayers);

    setUnsoldPlayers(prev => prev.filter(p => p.id !== currentPlayer.id));
    setSkippedPlayers(prev => prev.filter(p => p.id !== currentPlayer.id));

    setShowNextPrompt(true);
  }, [currentPlayer, currentBid, participants, players, currentPlayerIndex, pushHistory]);

  const handleStartAuction = () => {
    setAuctionStarted(true);
    playIPLTrumpet();
  };

  const handleBringBack = (playerId: string) => {
    const pIdx = players.findIndex(p => p.id === playerId);
    if (pIdx === -1) return;

    const updatedPlayers = [...players];
    updatedPlayers[pIdx] = { ...updatedPlayers[pIdx], status: 'available' };
    setPlayers(updatedPlayers);
    setUnsoldPlayers(prev => prev.filter(p => p.id !== playerId));
    setSkippedPlayers(prev => prev.filter(p => p.id !== playerId));
    
    setCurrentPlayerIndex(pIdx);
    setCurrentBid(BASE_PRICE);
    setShowNextPrompt(false);
    navigate('/auction');
  };

  const exportToExcel = () => {
    const headers = ["Franchise Owner", "Player Name", "Role", "Points", "Original Team"];
    const rows: string[][] = [];

    participants.forEach(participant => {
      const allPlayers = [
        ...participant.squad.batters,
        ...participant.squad.bowlers,
        ...participant.squad.allrounders,
        ...(participant.squad.subBatter ? [participant.squad.subBatter] : []),
        ...(participant.squad.subBowler ? [participant.squad.subBowler] : [])
      ];

      allPlayers.forEach(p => {
        rows.push([
          participant.name,
          p.name,
          p.role,
          (p.price || 0).toString(),
          p.team
        ]);
      });
    });

    if (rows.length === 0) {
      alert("No players have been sold yet!");
      return;
    }

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.map(cell => `"${cell.replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `IPL_Auction_2026_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#020617] text-white">
      <nav className="bg-purple-950/20 backdrop-blur-md border-b border-purple-500/20 text-white p-4 shadow-2xl sticky top-0 z-50">
        <div className="container mx-auto flex flex-col xl:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-3xl font-black italic tracking-tighter hover:scale-105 transition-transform">
              IPL AUCTION <span className="text-purple-400">2026</span>
            </Link>
            {lastSaved && (
              <div className="hidden sm:flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-full border border-white/5">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                <span className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Last Saved: {lastSaved}</span>
              </div>
            )}
          </div>
          
          <div className="flex flex-wrap bg-white/5 rounded-2xl md:rounded-full p-1 border border-white/10 gap-1 items-center">
            <Link to="/" className={`px-3 py-1.5 rounded-full font-bold transition-all text-[9px] uppercase ${location.pathname === '/' ? 'bg-purple-600 text-white shadow-lg' : 'hover:bg-purple-500/20 text-purple-300'}`}>1. Invite</Link>
            <Link to="/auction" className={`px-3 py-1.5 rounded-full font-bold transition-all text-[9px] uppercase ${location.pathname === '/auction' ? 'bg-purple-600 text-white shadow-lg' : 'hover:bg-purple-500/20 text-purple-300'}`}>2. Auction</Link>
            <Link to="/squads" className={`px-3 py-1.5 rounded-full font-bold transition-all text-[9px] uppercase ${location.pathname === '/squads' ? 'bg-purple-600 text-white shadow-lg' : 'hover:bg-purple-500/20 text-purple-300'}`}>3. Squads</Link>
            <Link to="/pool" className={`px-3 py-1.5 rounded-full font-bold transition-all text-[9px] uppercase ${location.pathname === '/pool' ? 'bg-purple-600 text-white shadow-lg' : 'hover:bg-purple-500/20 text-purple-300'}`}>4. Pool</Link>
            <Link to="/re-auction" className={`px-3 py-1.5 rounded-full font-bold transition-all text-[9px] uppercase ${location.pathname === '/re-auction' ? 'bg-purple-600 text-white shadow-lg' : 'hover:bg-purple-500/20 text-purple-300'}`}>5. Unsold</Link>
            <Link to="/skipped" className={`px-3 py-1.5 rounded-full font-bold transition-all text-[9px] uppercase ${location.pathname === '/skipped' ? 'bg-purple-600 text-white shadow-lg' : 'hover:bg-purple-500/20 text-purple-300'}`}>6. Skipped</Link>
            
            <div className="w-px h-4 bg-white/10 mx-1 hidden md:block"></div>
            
            <div className="flex gap-1">
              <button onClick={exportToExcel} title="Export to Excel" className="px-3 py-1.5 rounded-full font-black bg-green-700 hover:bg-green-600 text-white text-[9px] uppercase transition-all flex items-center gap-1 shadow-lg">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5l5 5v11a2 2 0 01-2 2z"></path></svg>
                Excel
              </button>
              <button onClick={handleManualSave} title="Save Progress" className="px-3 py-1.5 rounded-full font-black bg-blue-600 hover:bg-blue-500 text-white text-[9px] uppercase transition-all flex items-center gap-1 shadow-lg">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path></svg>
                Save
              </button>
              <button onClick={resetAuction} title="Full Restart" className="px-3 py-1.5 rounded-full font-black bg-rose-600 hover:bg-rose-500 text-white text-[9px] uppercase transition-all shadow-xl ring-2 ring-rose-500/20">
                Restart
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<InvitationPage participants={participants} onStart={handleStartAuction} onReset={resetAuction} />} />
          <Route path="/auction" element={
            <AuctionPage 
              currentPlayer={currentPlayer}
              currentBid={currentBid}
              setCurrentBid={setCurrentBid}
              participants={participants}
              onNext={handleNextPlayer}
              onUnsold={handleUnsold}
              onSell={handleSell}
              onUndo={handleUndo}
              canUndo={history.length > 0}
              totalPlayers={totalPlayersCount}
              remainingPlayers={remainingPlayersCount}
              isStarted={auctionStarted}
              onStart={handleStartAuction}
              showNextPrompt={showNextPrompt}
              onGoToNext={goToNextPlayer}
            />
          } />
          <Route path="/squads" element={<SquadsPage participants={participants} />} />
          <Route path="/pool" element={<RemainingPlayersPage players={players} />} />
          <Route path="/re-auction" element={<ReAuctionPage unsoldPlayers={unsoldPlayers} onBringBack={handleBringBack} />} />
          <Route path="/skipped" element={<SkipPlayersPage skippedPlayers={skippedPlayers} onBringBack={handleBringBack} />} />
        </Routes>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
