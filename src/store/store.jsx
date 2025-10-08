// Importing Jotai
import { atom } from "jotai";

// Test Atom
export const countAtom = atom(10);

// Array of Objects -> Containing Shop-Items
export const items = atom([
	{
		id: 1,
		name: "Jeans",
		price: 200,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdna.lystit.com%2Fphotos%2Fmrporter%2F88991c1b%2Fbalenciaga-Blue-Adidas-Straight-leg-Striped-Jeans.jpeg&f=1&nofb=1&ipt=866ab80c2738c8ca4bd17499fa3be5cc1a34a13fc2d013ad6e662625f6a05bb9",
	},
	{
		id: 2,
		name: "T-Shirt",
		price: 100,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpurepng.com%2Fpublic%2Fuploads%2Flarge%2Fpurepng.com-men-t-shirtclothingmen-t-shirtfashion-dress-shirt-cloth-tshirt-631522326839zoswy.png&f=1&nofb=1&ipt=66c8db7377808097cf5b3af8868d66cdc2457b7d582d55126f8d327badfc0480",
	},
	{
		id: 2,
		name: "T-Shirt",
		price: 100,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpurepng.com%2Fpublic%2Fuploads%2Flarge%2Fpurepng.com-men-t-shirtclothingmen-t-shirtfashion-dress-shirt-cloth-tshirt-631522326839zoswy.png&f=1&nofb=1&ipt=66c8db7377808097cf5b3af8868d66cdc2457b7d582d55126f8d327badfc0480",
	},
	{
		id: 2,
		name: "T-Shirt",
		price: 100,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpurepng.com%2Fpublic%2Fuploads%2Flarge%2Fpurepng.com-men-t-shirtclothingmen-t-shirtfashion-dress-shirt-cloth-tshirt-631522326839zoswy.png&f=1&nofb=1&ipt=66c8db7377808097cf5b3af8868d66cdc2457b7d582d55126f8d327badfc0480",
	},
	{
		id: 2,
		name: "T-Shirt",
		price: 100,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpurepng.com%2Fpublic%2Fuploads%2Flarge%2Fpurepng.com-men-t-shirtclothingmen-t-shirtfashion-dress-shirt-cloth-tshirt-631522326839zoswy.png&f=1&nofb=1&ipt=66c8db7377808097cf5b3af8868d66cdc2457b7d582d55126f8d327badfc0480",
	},
	{
		id: 2,
		name: "T-Shirt",
		price: 100,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpurepng.com%2Fpublic%2Fuploads%2Flarge%2Fpurepng.com-men-t-shirtclothingmen-t-shirtfashion-dress-shirt-cloth-tshirt-631522326839zoswy.png&f=1&nofb=1&ipt=66c8db7377808097cf5b3af8868d66cdc2457b7d582d55126f8d327badfc0480",
	},
	{
		id: 2,
		name: "T-Shirt",
		price: 100,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpurepng.com%2Fpublic%2Fuploads%2Flarge%2Fpurepng.com-men-t-shirtclothingmen-t-shirtfashion-dress-shirt-cloth-tshirt-631522326839zoswy.png&f=1&nofb=1&ipt=66c8db7377808097cf5b3af8868d66cdc2457b7d582d55126f8d327badfc0480",
	},
	{
		id: 2,
		name: "T-Shirt",
		price: 100,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpurepng.com%2Fpublic%2Fuploads%2Flarge%2Fpurepng.com-men-t-shirtclothingmen-t-shirtfashion-dress-shirt-cloth-tshirt-631522326839zoswy.png&f=1&nofb=1&ipt=66c8db7377808097cf5b3af8868d66cdc2457b7d582d55126f8d327badfc0480",
	},
	{
		id: 2,
		name: "T-Shirt",
		price: 100,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpurepng.com%2Fpublic%2Fuploads%2Flarge%2Fpurepng.com-men-t-shirtclothingmen-t-shirtfashion-dress-shirt-cloth-tshirt-631522326839zoswy.png&f=1&nofb=1&ipt=66c8db7377808097cf5b3af8868d66cdc2457b7d582d55126f8d327badfc0480",
	},
	{
		id: 2,
		name: "T-Shirt",
		price: 100,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpurepng.com%2Fpublic%2Fuploads%2Flarge%2Fpurepng.com-men-t-shirtclothingmen-t-shirtfashion-dress-shirt-cloth-tshirt-631522326839zoswy.png&f=1&nofb=1&ipt=66c8db7377808097cf5b3af8868d66cdc2457b7d582d55126f8d327badfc0480",
	},
	{
		id: 2,
		name: "T-Shirt",
		price: 100,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpurepng.com%2Fpublic%2Fuploads%2Flarge%2Fpurepng.com-men-t-shirtclothingmen-t-shirtfashion-dress-shirt-cloth-tshirt-631522326839zoswy.png&f=1&nofb=1&ipt=66c8db7377808097cf5b3af8868d66cdc2457b7d582d55126f8d327badfc0480",
	},
]);

// Money Sum
export const cartSum = atom(0);
// Item Sum
export const itemSum = atom([]);
