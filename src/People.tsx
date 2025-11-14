import axios from 'axios';
import { useEffect, useState, type ReactNode } from 'react';
import type { Person } from './types';

export default function People() {
	const [searchTerm, setSearchTerm] = useState('');
	const debouceValue = useDebounce(searchTerm, 700);
	const [persons, setPersons] = useState<Person[]>([]);
	const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');

	async function fetchPeople() {
		try {
			setStatus('loading');
			const res = await axios.get(`https://swapi.dev/api/people/?search=${debouceValue}`);
			if (res.status === 200) {
				const fetchedPersons: Person[] = res.data.results;
				setPersons(fetchedPersons);
			}
			setStatus('success');
		} catch (error) {
			setStatus('error');
			console.error('Error fetching people:', error);
		} finally {
			setStatus('idle');
		}
	}

	useEffect(() => {
		if (debouceValue) {
			// Simulate API call
			fetchPeople();
		} else {
			setPersons([]);
		}
	}, [debouceValue]);

	let resultHeader: ReactNode | null = null;

	if (persons.length === 0 && status !== 'loading') {
		resultHeader = searchTerm && <p>No results found.</p>;
	} else if (persons.length > 0) {
		resultHeader = <p>Found {persons.length} results.</p>;
	}

	return (
		<div className='people-page'>
			<h3 className='page-title'>People Component</h3>
			<input type='text' placeholder='Search people...' onChange={(e) => setSearchTerm(e.target.value)} />
			{status === 'loading' && <p>Searching...</p>}
			{resultHeader}
			<ul>
				{persons.map((person) => (
					<PersonCard key={person.name} person={person} />
				))}
			</ul>
			{debouceValue && <p>Searching for : {debouceValue} in Star Wars People API</p>}
		</div>
	);
}

function PersonCard({ person }: { person: Person }) {
	return (
		<div className='person-card'>
			<h4>{person.name}</h4>
			<p>Height: {person.height}</p>
			<p>Mass: {person.mass}</p>
			<p>Hair Color: {person.hair_color}</p>
			<p>Skin Color: {person.skin_color}</p>
		</div>
	);
}

function useDebounce(value: string, delay: number) {
	const [debouceValue, setDebounceValue] = useState(value);
	useEffect(() => {
		const handler = setTimeout(() => {
			setDebounceValue(value);
		}, delay);
		return () => {
			clearTimeout(handler);
		};
	}, [value, delay]);
	return debouceValue;
}
