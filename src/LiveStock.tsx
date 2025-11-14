import { useEffect, useState } from 'react';

interface StockData {
	symbol: string;
	price: number;
}

type TradeType = 'ping' | 'trade';

export default function LiveStock() {
	const [stocks, setStocksData] = useState<StockData[]>([
		{ symbol: 'AAPL', price: 0 },
		{ symbol: 'MSFT', price: 0 },
	]);
	const [tradeType, setTradeType] = useState<TradeType>('ping');
	useEffect(() => {
		const ws = new WebSocket('wss://ws.finnhub.io?token=d4bcippr01qnomk478j0d4bcippr01qnomk478jg');
		ws.onopen = () => {
			ws.send(JSON.stringify({ type: 'subscribe', symbol: 'AAPL' }));
			ws.send(JSON.stringify({ type: 'subscribe', symbol: 'MSFT' }));
		};
		ws.onmessage = (event) => {
			const data = JSON.parse(event.data);
			setTradeType(data.type);
			if (data.type === 'trade') {
				console.log('Stock Trade Data:', data.data);
			}
		};
		return () => ws.close();
	}, []);
	if (tradeType !== 'trade') {
		return (
			<div
				style={{
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					minHeight: '200px',
					margin: '2rem',
				}}
			>
				<div
					style={{
						background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
						borderRadius: '12px',
						padding: '30px 40px',
						boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
						textAlign: 'center',
						color: 'white',
						maxWidth: '500px',
					}}
				>
					<div style={{ fontSize: '48px', marginBottom: '15px' }}>⏸️</div>
					<h2 style={{ margin: '0 0 10px 0', fontSize: '24px', fontWeight: '600' }}>Trading Paused</h2>
					<p style={{ margin: '0', fontSize: '16px', opacity: '0.9' }}>
						Live market data will resume shortly. Please wait...
					</p>
				</div>
			</div>
		);
	}
	return (
		<div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '2rem' }}>
			{stocks.map((stock) => (
				<div
					key={stock.symbol}
					style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px', minWidth: '200px' }}
				>
					<h2>{stock.symbol}</h2>
					<p style={{ fontSize: '24px', fontWeight: 'bold' }}>${stock.price.toFixed(2)}</p>
				</div>
			))}
		</div>
	);
}
