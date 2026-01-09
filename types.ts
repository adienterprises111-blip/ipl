
export type PlayerRole = 'Batter' | 'Bowler' | 'Allrounder' | 'Wicketkeeper' | 'Batting Allrounder' | 'Wicketkeeper Batter';

export interface Player {
  id: string;
  name: string;
  role: PlayerRole;
  team: string;
  status: 'available' | 'sold' | 'unsold' | 'skipped';
  soldTo?: string;
  price?: number;
}

export interface Squad {
  batters: Player[];
  bowlers: Player[];
  allrounders: Player[];
  subBatter?: Player;
  subBowler?: Player;
}

export interface Participant {
  id: string;
  name: string;
  budget: number;
  squad: Squad;
}

export interface AuctionState {
  players: Player[];
  participants: Participant[];
  currentPlayerIndex: number;
  currentBid: number;
  unsoldPlayers: Player[];
  skippedPlayers: Player[];
}
