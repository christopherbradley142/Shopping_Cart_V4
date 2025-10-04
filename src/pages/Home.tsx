import { Link } from "react-router-dom";

function Home() {
	return (
		<div className="">
			<h5>
				Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos architecto
				vitae eveniet ipsa nesciunt ab numquam aperiam modi reiciendis, quidem
				molestias autem quaerat maiores dolorem voluptatem impedit ipsam
				laboriosam rerum quisquam assumenda soluta ullam.
			</h5>
			<Link to="./cart">Cart</Link>
			<Link to="/">Home</Link>
		</div>
	);
}

export default Home;
