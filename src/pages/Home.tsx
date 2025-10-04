import { Link } from "react-router-dom";
import { useAtom } from "jotai";
import { items } from "./../store/store.jsx";

function Home() {
	const [itemsArr, setItemsArr] = useAtom(items);
	console.log(itemsArr[0].name);
	const itemMap = itemsArr.map((item) => (
		<li>
			<p>{item.name}</p>
			<p>{item.price}</p>
			<button>Add Item to Cart</button>
			<img src={item.img} alt="" />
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
