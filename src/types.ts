export interface Person {
	name: string;
	age: number;
	gender: 'male' | 'female';
	skin_color: string;
	mass: number;
	homeworld: string;
	hair_color: string;
	height: number;
}

export interface Planet {
	name: string;
	terrain: string;
	population: number;
	climate: string;
}

export interface Vehicle {
	manufacturer: string;
	cost_in_credits: number;
	length: number;
	crew: number;
	passengers: number;
	vehicle_class: string;
}
