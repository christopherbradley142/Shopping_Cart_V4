// Cart
import { Link } from "react-router-dom";
import { useAtom } from "jotai";
// Cartsum-Jotai
import { cartSum } from "./../store/store.jsx";
// Itemsum-Jotai
import { itemSum } from "./../store/store.jsx";

function Cart() {
	// State for Sum
	const [sum, setSum] = useAtom(cartSum);
	// State for Items
	const [items, setItems] = useAtom(itemSum);
	// Number of items in basket
	const unprocessedItemVal = items.length;
	/*  Remove Function ^for Current Value from Array -> 
		by filtering
		*/
	const Remove = (currVal) => {
		setItems(items.filter((a) => a.name !== currVal.name));
	};

	// Map-Render Shop-Items
	const mappingItems = items.map((value) => (
		<li>
			<p>{value.name}</p>
			<p>{value.price},00 €</p>
			<img src={value.img} alt="" />
			<button onClick={() => Remove(value)}>Remove From Cart</button>
		</li>
	));

	function Cart() {
		if (items == 0) {
			return <h1>The Cart is empty!</h1>;
		} else {
			return (
				<div className="elementsCart">
					<div className="items">
						<ul className="item">{mappingItems}</ul>
					</div>
					<div className="cart">
						<h3>Your Cart-Summary:</h3>
						<p>The amount of items is: {unprocessedItemVal}</p>
						<p>The sum is: {sum},00 €</p>
					</div>
				</div>
			);
		}
	}
	// Ternary -> If no item-in-cart -> display: "No item in cart!"

	// Return
	return (
		<div className="">
			<Link to="/">Home</Link>
			<Cart />
		</div>
	);
}

// Export
export default Cart;
