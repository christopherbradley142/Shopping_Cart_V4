import { Link } from "react-router-dom";
import { useAtom } from "jotai";
import { countAtom } from "./../store/store.jsx";

function Cart() {
	const [count, setCount] = useAtom(countAtom);
	return (
		<div className="">
			<h2>Lorem ipsum dolor sit amet.</h2>
			<Link to="/">Home</Link>
			<p>{count}</p>
		</div>
	);
}

export default Cart;
