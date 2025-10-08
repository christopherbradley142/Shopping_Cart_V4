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
		currVal.inCart = false;
		setSum((prevSum) => prevSum - currVal.price);
	};

	// Map-Render Shop-Items
	const mappingItems = items.map((value) => (
		<li>
			<p className="itemTitle">{value.name}</p>
			<p>{value.price},00 €</p>
			<img src={value.img} alt="" />
			<button onClick={() => Remove(value)}>Remove From Cart</button>
		</li>
	));

	// Cart-Component
	function Cart() {
		if (items == 0) {
			return (
				<div className="empty">
					<h1>Your Cart is empty!</h1>
					<Link className="shopNowButton" to="/">
						Shop Now
					</Link>
				</div>
			);
		} else {
			return (
				<div className="elementsCart">
					<div className="items">
						<ul className="item">{mappingItems}</ul>
					</div>
					<div className="cart">
						<h3>Your Cart Summary</h3>
						<p>Total Item: {unprocessedItemVal}</p>
						<p>Total Amount: {sum},00 €</p>
					</div>
				</div>
			);
		}
	}

	// Return -> w. Cart Component
	return (
		<div className="">
			<nav>
				<Link className="left" to="/">
					Shopping App
				</Link>
				<div className="navItems">
					<Link className="right" to="/">
						Home
					</Link>
					<Link className="right" to="./cart">
						Cart
					</Link>
				</div>
			</nav>
			<Cart />
		</div>
	);
}

// Export
export default Cart;
