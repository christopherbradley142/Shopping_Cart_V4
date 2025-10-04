// Importing Jotai
import { atom } from "jotai";

// Test Atom
export const countAtom = atom(10);

// Array of Objects -> Containing Shop-Items
export const items = atom([
	{
		name: "jeans",
		price: 28,
	},
	{
		name: "t-shirt",
		price: 32,
	},
]);
