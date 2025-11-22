// Home
import { Link } from "react-router-dom";
import { useAtom } from "jotai";
import { useState } from "react";

// Jotai
import { items } from "./../store/store.jsx";
import { cartSum } from "./../store/store.jsx";
import { itemSum } from "./../store/store.jsx";

function Home() {
	// Items-Array
	// @ts-ignore: Value is never read
	const [itemsArr, setItemsArr] = useAtom(items);
	// Cart-Sum
	const [summingCart, setSummingCart] = useAtom(cartSum);
	// Item-Sum
	const [summingItems, setSummingItems] = useAtom(itemSum);
	// @ts-ignore: Value is never read
	const [addRm, setAddRm] = useState(false);

	// Click-Handler -> w. Props-Value -> sent from the add-button
	const HandleClick = (value) => {
		if (value.inCart == false) {
			setSummingCart(summingCart + value.price);
			setSummingItems([...summingItems, value]);
			value.inCart = true;
		} else if (value.inCart == true) {
			setSummingItems(summingItems.filter((b) => b.name !== value.name));
			value.inCart = false;
			setSummingCart((prevCart) => prevCart - value.price);
		}
	};

	// Function for Displaying Button on ternary ->

	// Map-Render Shop-Items
	const itemMap = itemsArr.map((item) => (
		<li>
			<img src={item.img} alt={item.alt} title={item.title} />

			<p className="itemTitle">{item.name}</p>
			<p>{item.price},00 €</p>
			<button onClick={() => HandleClick(item)}>
				{item.inCart ? "Remove from Cart" : "Add to Cart"}
			</button>
		</li>
	));
	return (
		<div className="wrapper">
			<nav>
				<Link className="left" to="/">
					Shopping App
				</Link>{" "}
				<div className="navItems">
					<Link className="right" to="/">
						Home
					</Link>
					<Link className="right" to="./cart">
						Cart
					</Link>
				</div>
			</nav>
			<ul className="mappedItems">{itemMap}</ul>
		</div>
	);
}

export default Home;
