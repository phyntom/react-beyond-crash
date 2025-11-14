import { useImperativeHandle, forwardRef, useState, type ReactNode } from 'react';

export interface ModalRef {
	open: () => void;
	close: () => void;
}

interface ModalPros {
	title?: string;
	children: ReactNode;
}

const Modal = forwardRef<ModalRef, ModalPros>((props, ref) => {
	const [isOpen, setIsOpen] = useState<boolean>(false);
	useImperativeHandle(ref, () => ({
		open: () => setIsOpen(true),
		close: () => setIsOpen(false),
	}));
	return (
		<div
			style={{
				position: 'fixed',
				inset: 0,
				backgroundColor: 'rgba(0,0,0,0.5)',
				display: isOpen ? 'flex' : 'none',
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			<div
				className='modal-content'
				style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '4px', maxWidth: '500px', width: '100%' }}
			>
				<h3>{props.title || 'Modal Title'}</h3>
				<p>{props.children}</p>
				<button onClick={() => setIsOpen(false)}>Close</button>
			</div>
		</div>
	);
});

export default Modal;
