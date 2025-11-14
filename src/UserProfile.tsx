import styles from './UserProfile.module.css';

interface UserType {
	name: string;
	imageUrl: string;
	imageSize?: number;
	age: number;
	height: number;
	unit: string;
}

interface UserProfileProps {
	user: UserType;
}

export default function UserProfile({ user }: UserProfileProps) {
	return (
		<div className={styles['user-card']}>
			<img
				className={styles.avatar}
				src={user.imageUrl}
				alt={`${user.name}'s profile`}
				style={{ width: user.imageSize, height: user.imageSize }}
			/>
			<section className={styles['user-details']}>
				<h2 className={styles.name}>{user.name}</h2>
				<p className={styles.tagline}>This is my tagline!</p>
				<p>age: {user.age}</p>
				<p>
					height: {user.height}
					{user.unit}
				</p>
			</section>
		</div>
	);
}
