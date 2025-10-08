// Importing Jotai
import { atom } from "jotai";

// Array of Objects -> Containing Shop-Items
export const items = atom([
	{
		id: 1,
		name: "Jeans",
		price: 80,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdna.lystit.com%2Fphotos%2Fmrporter%2F88991c1b%2Fbalenciaga-Blue-Adidas-Straight-leg-Striped-Jeans.jpeg&f=1&nofb=1&ipt=866ab80c2738c8ca4bd17499fa3be5cc1a34a13fc2d013ad6e662625f6a05bb9",
		title: "Blue Jeans",
		alt: "Blue Jeans",
	},
	{
		id: 2,
		name: "Polo-Shirt",
		price: 30,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpurepng.com%2Fpublic%2Fuploads%2Flarge%2Fpurepng.com-men-t-shirtclothingmen-t-shirtfashion-dress-shirt-cloth-tshirt-631522326839zoswy.png&f=1&nofb=1&ipt=66c8db7377808097cf5b3af8868d66cdc2457b7d582d55126f8d327badfc0480",
		title: "Polo-Shirt",
		alt: "Polo-Shirt",
	},
	{
		id: 3,
		name: "Jacket",
		price: 120,
		inCart: false,
		img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi5.walmartimages.com%2Fasr%2Fe99aabd0-2815-4a5c-81fd-ede49c57a145.db8a9a4f658e485eb33a9ad5a448c6e2.jpeg&f=1&nofb=1&ipt=10a9e1b7632c191aa61336178240bf813b4fc2a9236ef749f942e8d5cec0d3d1",
		title: "Jacket",
		alt: "Jacket",
	},
	{
		id: 4,
		name: "Ring-Red",
		price: 300,
		inCart: false,
		img: "https://www.dorotheum-juwelier.com/media/catalog/product/cache/64f9c78faf93712f5646617809b0a863/1/8/187488_2267_59.jpg",
		title: "Ring-Red",
		alt: "Ring-Red",
	},
	{
		id: 5,
		name: "Ring-White",
		price: 200,
		inCart: false,
		img: "https://images.conftec.com/sets/600/ring-set_in_gelbgold_750_mit_0.7_ct._zus._0.72_ct._brillant_tw_si_tw_vs_von_steinberg_q-1425-2.jpg",
		title: "Ring-White",
		alt: "Ring-White",
	},
	{
		id: 6,
		name: "Ring-Silver",
		price: 190,
		inCart: false,
		img: "https://statics-cdn-v2.fashionette.net/transform/08e13426-b68d-424e-a6cf-c15bcfff4785/A0486390-PDP-1",
		title: "Ring-Silver",
		alt: "Ring-Silver",
	},
	{
		id: 7,
		name: "Watch-Silver",
		price: 330,
		inCart: false,
		img: "https://idn.danielwellington.com/cdn/shop/files/731ffc3293c27cb7ae988a77f0db561c635e3b38.png?v=1741252991&width=1500",
		title: "Watch-Silver",
		alt: "Watch-Silver",
	},
	{
		id: 8,
		name: "Watch-Green",
		price: 290,
		inCart: false,
		img: "https://p3-ofp.static.pub//fes/cms/2025/04/24/tp7oc0ehcfmyaadckpp4fi5rvn9onn776912.png",
		title: "Watch-Green",
		alt: "Watch-Green",
	},
	{
		id: 9,
		name: "Watch-Gold",
		price: 410,
		inCart: false,
		img: "https://www.maximawatches.com/cdn/shop/files/69100CMGY-A_79d56a17-b371-4bba-9086-cbce49e8de86.jpg?v=1739601173",
		title: "Watch-Gold",
		alt: "Watch-Gold",
	},
	{
		id: 10,
		name: "Watch-Black",
		price: 480,
		inCart: false,
		img: "https://cdn.media.amplience.net/i/frasersdev/97507503_o?fmt=jpg&qlt=default&w=%7B%24this.metadata.width%7D&sm=aspect&aspect=16%3A9",
		title: "Watch-Black",
		alt: "Watch-Black",
	},
	{
		id: 11,
		name: "Bracelet-Silver",
		price: 220,
		inCart: false,
		img: "https://silvermoonnz.myshopify.com/cdn/shop/products/LKBE-Signature-Braceelet_4b113bc6-b96c-4dcd-a34c-2c33f2fd97fe.jpg",
		title: "Bracelet-Silver",
		alt: "Bracelet-Silver",
	},
]);

// Money Sum
export const cartSum = atom(0);

// Item Sum
export const itemSum = atom([]);
