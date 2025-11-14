import { Outlet } from 'react-router';
import NavBar from './NavBar';
import Footer from './Footer';
import useGoogleFont from './useGoogleFont';

export default function MainLayout() {
	useGoogleFont('Montserrat');
	return (
		<div style={{ fontFamily: 'Montserrat, monospace' }}>
			<NavBar />
			<main>
				<Outlet />
			</main>
			<Footer />
		</div>
	);
}
