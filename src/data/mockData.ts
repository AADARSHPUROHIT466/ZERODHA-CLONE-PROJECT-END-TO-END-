import { Stock, Holding, Position, Order, User } from '../types';

export const mockUser: User = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  clientId: 'AB1234',
  availableMargin: 125000.50,
  usedMargin: 45000.00,
  availableCash: 80000.50,
};

export const mockStocks: Stock[] = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2456.75, change: 23.45, changePercent: 0.96, volume: 5234567, high: 2478.00, low: 2430.25, open: 2435.00, prevClose: 2433.30 },
  { symbol: 'TCS', name: 'Tata Consultancy Services', price: 3567.80, change: -15.20, changePercent: -0.42, volume: 1234567, high: 3590.00, low: 3550.00, open: 3580.00, prevClose: 3583.00 },
  { symbol: 'INFY', name: 'Infosys Ltd', price: 1456.25, change: 12.75, changePercent: 0.88, volume: 3456789, high: 1465.00, low: 1440.00, open: 1445.00, prevClose: 1443.50 },
  { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd', price: 1678.90, change: -8.35, changePercent: -0.49, volume: 2345678, high: 1695.00, low: 1670.00, open: 1685.00, prevClose: 1687.25 },
  { symbol: 'ICICIBANK', name: 'ICICI Bank Ltd', price: 987.45, change: 5.65, changePercent: 0.58, volume: 4567890, high: 992.00, low: 980.00, open: 982.00, prevClose: 981.80 },
  { symbol: 'SBIN', name: 'State Bank of India', price: 623.50, change: -3.25, changePercent: -0.52, volume: 6789012, high: 630.00, low: 618.00, open: 625.00, prevClose: 626.75 },
  { symbol: 'WIPRO', name: 'Wipro Ltd', price: 456.30, change: 8.90, changePercent: 1.99, volume: 2345678, high: 460.00, low: 445.00, open: 448.00, prevClose: 447.40 },
  { symbol: 'TATAMOTORS', name: 'Tata Motors Ltd', price: 678.25, change: 15.30, changePercent: 2.31, volume: 8901234, high: 685.00, low: 660.00, open: 665.00, prevClose: 662.95 },
  { symbol: 'BAJFINANCE', name: 'Bajaj Finance Ltd', price: 7234.50, change: -45.60, changePercent: -0.63, volume: 567890, high: 7300.00, low: 7200.00, open: 7280.00, prevClose: 7280.10 },
  { symbol: 'MARUTI', name: 'Maruti Suzuki India', price: 10567.80, change: 123.45, changePercent: 1.18, volume: 345678, high: 10650.00, low: 10420.00, open: 10450.00, prevClose: 10444.35 },
  { symbol: 'SUNPHARMA', name: 'Sun Pharmaceutical', price: 1123.45, change: -12.30, changePercent: -1.08, volume: 1234567, high: 1140.00, low: 1118.00, open: 1135.00, prevClose: 1135.75 },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel Ltd', price: 876.50, change: 9.25, changePercent: 1.07, volume: 3456789, high: 880.00, low: 865.00, open: 868.00, prevClose: 867.25 },
];

export const mockHoldings: Holding[] = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', quantity: 50, avgPrice: 2350.00, ltp: 2456.75, currentValue: 122837.50, pnl: 5337.50, pnlPercent: 4.54, dayChange: 23.45, dayChangePercent: 0.96 },
  { symbol: 'TCS', name: 'Tata Consultancy Services', quantity: 25, avgPrice: 3400.00, ltp: 3567.80, currentValue: 89195.00, pnl: 4195.00, pnlPercent: 4.93, dayChange: -15.20, dayChangePercent: -0.42 },
  { symbol: 'INFY', name: 'Infosys Ltd', quantity: 100, avgPrice: 1520.00, ltp: 1456.25, currentValue: 145625.00, pnl: -6375.00, pnlPercent: -4.19, dayChange: 12.75, dayChangePercent: 0.88 },
  { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd', quantity: 40, avgPrice: 1600.00, ltp: 1678.90, currentValue: 67156.00, pnl: 3156.00, pnlPercent: 4.93, dayChange: -8.35, dayChangePercent: -0.49 },
  { symbol: 'TATAMOTORS', name: 'Tata Motors Ltd', quantity: 150, avgPrice: 580.00, ltp: 678.25, currentValue: 101737.50, pnl: 14737.50, pnlPercent: 16.96, dayChange: 15.30, dayChangePercent: 2.31 },
];

export const mockPositions: Position[] = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', quantity: 25, avgPrice: 2445.00, ltp: 2456.75, pnl: 293.75, pnlPercent: 0.48, type: 'MIS' },
  { symbol: 'SBIN', name: 'State Bank of India', quantity: -100, avgPrice: 628.00, ltp: 623.50, pnl: 450.00, pnlPercent: 0.72, type: 'MIS' },
  { symbol: 'WIPRO', name: 'Wipro Ltd', quantity: 200, avgPrice: 450.00, ltp: 456.30, pnl: 1260.00, pnlPercent: 1.40, type: 'NRML' },
];

export const mockOrders: Order[] = [
  { id: '1', symbol: 'RELIANCE', type: 'BUY', orderType: 'LIMIT', quantity: 25, price: 2445.00, status: 'EXECUTED', time: '09:32:15', product: 'MIS' },
  { id: '2', symbol: 'TCS', type: 'SELL', orderType: 'MARKET', quantity: 10, price: 3565.00, status: 'EXECUTED', time: '10:15:42', product: 'CNC' },
  { id: '3', symbol: 'INFY', type: 'BUY', orderType: 'LIMIT', quantity: 50, price: 1450.00, status: 'PENDING', time: '11:20:30', product: 'CNC' },
  { id: '4', symbol: 'SBIN', type: 'SELL', orderType: 'SL', quantity: 100, price: 628.00, status: 'EXECUTED', time: '09:45:10', product: 'MIS' },
  { id: '5', symbol: 'WIPRO', type: 'BUY', orderType: 'MARKET', quantity: 200, price: 450.00, status: 'EXECUTED', time: '09:20:05', product: 'NRML' },
];

export const niftyData = [
  { time: '09:15', value: 19850 },
  { time: '09:30', value: 19875 },
  { time: '09:45', value: 19890 },
  { time: '10:00', value: 19920 },
  { time: '10:15', value: 19905 },
  { time: '10:30', value: 19935 },
  { time: '10:45', value: 19960 },
  { time: '11:00', value: 19945 },
  { time: '11:15', value: 19980 },
  { time: '11:30', value: 20010 },
  { time: '11:45', value: 19995 },
  { time: '12:00', value: 20025 },
  { time: '12:15', value: 20050 },
  { time: '12:30', value: 20035 },
  { time: '12:45', value: 20070 },
  { time: '13:00', value: 20055 },
  { time: '13:15', value: 20090 },
  { time: '13:30', value: 20120 },
  { time: '13:45', value: 20105 },
  { time: '14:00', value: 20140 },
  { time: '14:15', value: 20125 },
  { time: '14:30', value: 20160 },
  { time: '14:45', value: 20175 },
  { time: '15:00', value: 20150 },
  { time: '15:15', value: 20185 },
  { time: '15:30', value: 20200 },
];

export const sensexData = [
  { time: '09:15', value: 66200 },
  { time: '09:30', value: 66280 },
  { time: '09:45', value: 66350 },
  { time: '10:00', value: 66420 },
  { time: '10:15', value: 66380 },
  { time: '10:30', value: 66450 },
  { time: '10:45', value: 66520 },
  { time: '11:00', value: 66480 },
  { time: '11:15', value: 66550 },
  { time: '11:30', value: 66620 },
  { time: '11:45', value: 66580 },
  { time: '12:00', value: 66650 },
  { time: '12:15', value: 66720 },
  { time: '12:30', value: 66680 },
  { time: '12:45', value: 66750 },
  { time: '13:00', value: 66710 },
  { time: '13:15', value: 66780 },
  { time: '13:30', value: 66850 },
  { time: '13:45', value: 66810 },
  { time: '14:00', value: 66880 },
  { time: '14:15', value: 66840 },
  { time: '14:30', value: 66910 },
  { time: '14:45', value: 66950 },
  { time: '15:00', value: 66900 },
  { time: '15:15', value: 66970 },
  { time: '15:30', value: 67020 },
];
