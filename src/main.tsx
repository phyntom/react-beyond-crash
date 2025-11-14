import { lazy, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { BrowserRouter, Route, Routes } from 'react-router';
import MainLayout from './MainLayout';

const container = document.getElementById('root')!;

const root = createRoot(container);

const PeopleLazy = lazy(() => import('./People'));
const LazyLiveStock = lazy(() => import('./LiveStock'));
const LazyLiveBTC = lazy(() => import('./LiveBTC'));

root.render(
	<StrictMode>
		<BrowserRouter>
			<Routes>
				<Route path='/' element={<MainLayout />}>
					<Route path='/' element={<App />} />
					<Route path='/people' element={<PeopleLazy />} />
					<Route path='fruits' element={<div>Fruits API Page</div>} />
					<Route path='hooks' element={<div>Contact Page</div>} />
					<Route path='/livebtc' element={<LazyLiveBTC />} />
					<Route path='/livestock' element={<LazyLiveStock />} />
					<Route path='*' element={<div>404 - Page Not Found</div>} />
				</Route>
			</Routes>
		</BrowserRouter>
	</StrictMode>
);
