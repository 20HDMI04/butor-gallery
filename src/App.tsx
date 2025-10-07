import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Main from "./components/Main";
import { useEffect, useState } from "react";
import type { Butor } from "./components/interfaces";

function App() {
	const [orderAZ, setOrderAZ] = useState<boolean>(() => {
		try {
			const raw = localStorage.getItem("orderAZ");
			if (raw === null) return true;
			return raw === "true";
		} catch (e) {
			return true;
		}
	});
	const [searchTerm, setSearchTerm] = useState("");

	const [furnList, setFurnList] = useState([] as Butor[]);
	async function fetchButorok() {
		let res = await fetch("/furnitures.json");
		let data = await res.json();
		setFurnList(data);
		return;
	}

	useEffect(() => {
		fetchButorok();
	}, []);

	useEffect(() => {
		try {
			localStorage.setItem("orderAZ", String(orderAZ));
		} catch (e) {
			return;
		}
	}, [orderAZ]);

	return (
		<div className="wrapper">
			<Header
				setOrderAZ={setOrderAZ}
				setSearchTerm={setSearchTerm}
				orderAZ={orderAZ}
			/>
			<Main butorok={furnList} orderAZ={orderAZ} searchTerm={searchTerm} />
			<Footer />
		</div>
	);
}

export default App;
