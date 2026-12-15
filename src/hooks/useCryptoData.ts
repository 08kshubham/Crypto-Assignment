import { useEffect, useState } from 'react';
import WebSocketService from '../services/WebSocketService';

type Ticker = {
  type: string;
  symbol: string;
  close: number;
  ltp_change_24h: string;
};

const useCryptoData = () => {
  const [tickers, setTickers] = useState<Ticker[]>([]);
  const [orderBooks, setOrderBooks] = useState({});
  const [allTrades, setAllTrades] = useState({});

  useEffect(() => {
    WebSocketService.connect(
      data => {
        if (data.type === 'v2/ticker') {
          setTickers(prev => {
            const index = prev.findIndex(item => item.symbol === data.symbol);

            if (index !== -1) {
              return prev.map((item, i) =>
                item.symbol === data.symbol ? data : item,
              );
            }

            return [...prev, data];
          });
        }

        if (data.type === 'l2_orderbook') {
          setOrderBooks(prev => ({
            ...prev,
            [data.symbol]: data,
          }));
        }

        if (data.type === 'all_trades') {
          setAllTrades(prev => ({
            ...prev,
            [data.symbol]: [data, ...(prev[data.symbol] || [])].slice(0, 30),
          }));
        }
      },
      status => {
        console.log('Connection:', status);
      },
    );

    return () => {
      WebSocketService.disconnect();
    };
  }, []);

  return {
    tickers,
    orderBooks,
    allTrades,
  };
};

export default useCryptoData;
