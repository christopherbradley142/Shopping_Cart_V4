import { Link } from "react-router-dom";
import { useAtom } from "jotai";
import { items } from "./../store/store.jsx";
import { cartSum } from "./../store/store.jsx";
import { itemSum } from "./../store/store.jsx";

function Home() {
	// Items-Array
	const [itemsArr, setItemsArr] = useAtom(items);
	// Cart-Sum
	const [summingCart, setSummingCart] = useAtom(cartSum);
	// Item-Sum
	const [summingItems, setSummingItems] = useAtom(itemSum);

	// Click-Handler -> w. Props-Value -> sent from the add-button
	const HandleClick = (value) => {
		console.log(value);
		setSummingCart(summingCart + value.price);
		setSummingItems([...summingItems, value]);
	};

	// Map-Render Shop-Items
	const itemMap = itemsArr.map((item) => (
		<li>
			<p>{item.name}</p>
			<p>{summingCart}</p>
			<p>{item.price}</p>
			<button onClick={() => HandleClick(item)}>Add Item to Cart</button>
			<img src={item.im} alt="" />
		</li>
	));
	return (
		<div className="">
			<Link to="./cart">Cart</Link>
			<Link to="/">Home</Link>
			<ul>{itemMap}</ul>
		</div>
	);
}

export default Home;
