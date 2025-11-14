import { useRef, useState } from 'react';
import UserProfile from './UserProfile';
import type { ModalRef } from './Modal';
import Modal from './Modal';
import './App.css';

export default function App() {
	const [count, setCount] = useState<number>(0);
	const modalRef = useRef<ModalRef>(null);
	const user = {
		name: 'Laymar',
		imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
		imageSize: 48,
		age: 42,
		height: 188,
		unit: 'cm',
	};
	const handleOpen = () => {
		modalRef.current?.open();
	};
	return (
		<>
			<UserProfile user={user} />
			<button
				className='btn'
				onClick={() => {
					setCount(count + 1);
				}}
			>
				Clicked {count}
			</button>
			<button className='btn' onClick={handleOpen}>
				Open Modal
			</button>
			<Modal ref={modalRef} title='My Modal'>
				This is the modal content.
			</Modal>
		</>
	);
}
