
export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  price_change_percentage_24h: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
}

export interface Position {
  id: string;
  pair: string;
  direction: 'Buy' | 'Sell';
  lots: number;
  lowerUnitPrice: number;
  currentPrice: number;
  setProfit: number;
  handlingFee: number;
  margin: number;
  profit: number;
  openTime: string;
}

export interface TradeHistory {
    id: string;
    pair: string;
    direction: 'Buy' | 'Sell';
    lots: number;
    openPrice: number;
    closePrice: number;
    profit: number;
    closeTime: string;
}

export type ChartTimeframe = '1M' | '5M' | '15M' | '30M' | '1H' | '1D';

export interface ChartDataPoint {
  time: number; // unix timestamp
  open: number;
  high: number;
  low: number;
  close: number;
}

export type AuthView = 'login' | 'register' | 'forgotPassword';
