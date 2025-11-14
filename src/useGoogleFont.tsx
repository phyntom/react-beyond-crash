import { useEffect } from 'react';
import { preconnect, preinit } from 'react-dom';

export default function useGoogleFont(fontName: string) {
	useEffect(() => {
		preconnect('https://fonts.googleapis.com');
		preconnect('https://fonts.gstatic.com', { crossOrigin: 'anonymous' });
		preinit(`https://fonts.googleapis.com/css2?family=${fontName.replace(' ', '+')}:wght@400;700&display=swap`, {
			as: 'style',
		});
	}, [fontName]);
}
