
const WEB_SOCKET_URL = 'ws://10.191.106.187:8080';

type ConnectionStatus = 'Connected' | 'Disconnected' | 'Error';

class WebSocketService {
  socket: WebSocket | null = null;

  connect(
    onMessage: (data: any) => void,
    onStatusChange: (status: ConnectionStatus) => void
  ) {
    this.socket = new WebSocket(WEB_SOCKET_URL);

    this.socket.onopen = () => {
      console.log('Web Socket Connected');
      onStatusChange('Connected');
      this.subscribe();
    };

    this.socket.onmessage = event => {
  try {
    const data = JSON.parse(event.data);
    onMessage(data);
  } catch (error) {
    console.log('Message parsing error:', error);
  }
};

    this.socket.onerror = (error: Event) => {
      console.log('WebSocket error:', error);
      onStatusChange('Error');
    };

    this.socket.onclose = () => {
      console.log(' WebSocket Disconnected');
      onStatusChange('Disconnected');
    };
  }

  subscribe() {
    const message = JSON.stringify({
      type: 'subscribe',
      payload: {
        channels: [
          {
            name: 'v2/ticker',
            symbols: [
              'BTCUSD',
              'ETHUSD',
              'XRPUSD',
              'SOLUSD',
              'PAXGUSD',
              'DOGEUSD',
            ],
          },
        ],
      },
    });

      this.socket?.send(message);
  }

  disconnect() {
    this.socket?.close();
  }



  subscribeOrderBook(symbol:any){
    const message = JSON.stringify({
      type: 'subscribe',
      payload: {
        channels: [
          {
            name: 'l2_orderbook',
            symbols: [
              symbol
            ],
          },
        ],
      },
    });

      this.socket?.send(message);
  }

  unsubscribeOrderBook(symbol:any) {
  const message = JSON.stringify({
    type: 'unsubscribe',
    payload: {
      channels: [
        {
          name: 'l2_orderbook',
          symbols: [symbol],
        },
      ],
    },
  });

  this.socket?.send(message);
}


subscribeTrades(symbol: string) {
  const message = JSON.stringify({
    type: 'subscribe',
    payload: {
      channels: [
        {
          name: 'all_trades',
          symbols: [symbol],
        },
      ],
    },
  });

  this.socket?.send(message);
}

unsubscribeTrades(symbol: string) {
  const message = JSON.stringify({
    type: 'unsubscribe',
    payload: {
      channels: [
        {
          name: 'all_trades',
          symbols: [symbol],
        },
      ],
    },
  });

  this.socket?.send(message);
}


}

export default new WebSocketService();
