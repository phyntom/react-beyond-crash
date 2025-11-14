import { Link } from 'react-router';

export default function NavBar() {
	return (
		<nav className='navbar'>
			<Link to='/'>Home</Link>
			<Link to='/people'>People API</Link>
			<Link to='/fruits'>Fruits API</Link>
			<Link to='/hooks'>Contact</Link>
			<Link to='/livebtc'>Live BTC</Link>
		</nav>
	);
}
