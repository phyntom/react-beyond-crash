import { useEffect, useRef, useState } from 'react';

type BtcType = {
	price: number;
	volume: number;
};

export default function LiveBTC() {
	const [btcPrice, setBtcPrice] = useState<BtcType>({
		price: 0,
		volume: 0,
	});
	const prev = useRef<number | null>(null);
	useEffect(() => {
		const ws = new WebSocket('wss://stream.binance.com:9443/ws/btcusdt@ticker');
		ws.onmessage = (e) => {
			const data = JSON.parse(e.data);
			const newPrice = parseFloat(data.c);
			const newVolume = parseFloat(data.v);

			setBtcPrice({
				price: newPrice,
				volume: newVolume,
			});

			// Update prev AFTER using it for comparison
			prev.current = newPrice;
		};

		return () => {
			ws.close();
		};
	}, []);

	const wentUp = prev.current !== null && btcPrice.price > prev.current;

	return (
		<>
			<div
				style={{
					maxWidth: '400px',
					margin: '2rem auto',
					padding: '2rem',
					borderRadius: '12px',
					background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
					boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
					color: 'white',
					fontFamily: 'system-ui, -apple-system, sans-serif',
				}}
			>
				<div style={{ textAlign: 'center' }}>
					<span style={{ fontSize: '3rem', marginBottom: '0.5rem', display: 'block' }}>₿</span>
					<span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>BTC/USDT: {btcPrice.price}</span>
					<span
						style={{
							marginLeft: '1rem',
							fontSize: '1.2rem',
							color: prev.current && btcPrice.price > prev.current ? 'lightgreen' : 'salmon',
						}}
					>
						{wentUp ? '▲' : '▼'}
					</span>
					<span style={{ display: 'block', marginTop: '1rem', fontSize: '0.9rem', color: '#ddd' }}>
						Volume:{btcPrice.volume}
					</span>
				</div>
			</div>
		</>
	);
}
