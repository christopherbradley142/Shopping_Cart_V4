import { Link } from "react-router-dom";
import { useAtom } from "jotai";
import { countAtom } from "./../store/store.jsx";
import { cartSum } from "./../store/store.jsx";

function Cart() {
	const [count, setCount] = useAtom(countAtom);
	const [sum, setSum] = useAtom(cartSum);

	return (
		<div className="">
			<h2>Lorem ipsum dolor sit amet.</h2>
			<Link to="/">Home</Link>
			<p>The sum is: {sum}</p>
		</div>
	);
}

export default Cart;
