import { Link } from "react-router-dom";
import { useAtom } from "jotai";
import { countAtom } from "./../store/store.jsx";
import { cartSum } from "./../store/store.jsx";
import { itemSum } from "./../store/store.jsx";

function Cart() {
	const [count, setCount] = useAtom(countAtom);
	const [sum, setSum] = useAtom(cartSum);
	const [items, setItems] = useAtom(itemSum);
	const unprocessedItemVal = items.length;
	const processedItemVal = unprocessedItemVal - 1;

	console.log(processedItemVal);
	return (
		<div className="">
			<h2>Lorem ipsum dolor sit amet.</h2>
			<Link to="/">Home</Link>
			<p>The sum is: {sum}</p>
			<p>The amount of items is: {processedItemVal}</p>
		</div>
	);
}

export default Cart;
