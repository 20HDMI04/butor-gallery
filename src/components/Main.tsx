import type { Butor } from "./interfaces";
interface propButorok {
	butorok: Butor[];
	orderAZ: boolean;
	searchTerm: string;
}

export default function Main({ butorok, orderAZ, searchTerm }: propButorok) {
	if (orderAZ) {
		butorok = butorok.toSorted((a, b) => b.name.localeCompare(a.name));
	} else {
		butorok = butorok.toSorted((a, b) => a.name.localeCompare(b.name));
	}

	if (searchTerm && searchTerm.length > 0) {
		butorok = butorok.filter((element) =>
			element.name.toLowerCase().includes(searchTerm.toLowerCase())
		);
	}

	return (
		<main className="flex-grow-1">
			<div className="container row m-3 mx-auto">
				{butorok?.map((element) => (
					<div
						key={element.name}
						className="card col-md-3 col-sm-4 col-12 m-1 p-0"
						style={{ width: "18rem" }}
					>
						<img
							src={element.picture}
							alt={element.name}
							className="card-img-top"
						/>
						<div className="card-body">
							<h5 className="card-title">{element.name}</h5>
							<p className="card-text">{element.material}</p>
						</div>
					</div>
				))}
			</div>
		</main>
	);
}
