interface propHeader {
	setOrderAZ: React.Dispatch<React.SetStateAction<boolean>>;
	setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
	orderAZ: boolean;
}

export default function Header({
	setOrderAZ,
	setSearchTerm,
	orderAZ,
}: propHeader) {
	const imageAZ =
		"https://www.svgrepo.com/show/6444/sort-alphabet-ascending.svg";
	const imageZA =
		"https://www.svgrepo.com/show/25556/descending-alphabet-sort.svg";
	return (
		<nav className="navbar navbar-expand-lg navbar-light bg-light">
			<div className="container-fluid">
				<a className="navbar-brand" href="#">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						xmlSpace="preserve"
						width="32px"
						height="32px"
						style={{
							shapeRendering: "geometricPrecision",
							textRendering: "geometricPrecision",
							fillRule: "evenodd",
							clipRule: "evenodd",
						}}
						viewBox="0 0 6.827 6.827"
					>
						<defs>
							<style>{`.fil0{fill:none}.fil6{fill:#d32f2f}.fil1,.fil8{fill:#00897b;fill-rule:nonzero}.fil8{fill:#80deea}`}</style>
						</defs>
						<g id="Layer_x0020_1">
							<g id="_248888392">
								<path
									id="_248888776"
									className="fil0"
									d="M0 0h6.827v6.827H0z"
								/>
								<path
									id="_248888416"
									className="fil0"
									d="M.853.853h5.12v5.12H.853z"
								/>
							</g>
							<g id="_248886496">
								<path
									id="_248888320"
									className="fil1"
									d="M5.494 3.154V5.567H1.333V2.95h4.161v.112z"
								/>
								<path
									id="_248888536"
									style={{ fill: "#4db6ac", fillRule: "nonzero" }}
									d="M1.086 5.528h4.712v.22H1.086z"
								/>
								<path
									id="_248888728"
									style={{ fill: "#e0f7fa", fillRule: "nonzero" }}
									d="M5.278 5.342V3.124H1.548v2.218H5.276z"
								/>
								<path
									id="_248888296"
									style={{ fill: "#6d4c41", fillRule: "nonzero" }}
									d="M2.788 5.342V3.124h-1.24v2.218h1.24z"
								/>
								<path
									id="_248887696"
									className="fil1"
									d="M2.942 3.052v2.476h-.154V3.052z"
								/>
								<path
									id="_248887648"
									d="m5.357 1.079.616 2.086H.853L1.47 1.08h3.887z"
									style={{ fill: "#ef5350" }}
								/>
								<path
									id="_248887624"
									className="fil6"
									d="M4.565 1.079h.226l.426 2.086h-.226z"
								/>
								<path
									id="_248888104"
									className="fil6"
									d="M3.94 1.079h.22l.215 2.086h-.22z"
								/>
								<path
									id="_248888080"
									className="fil6"
									d="M3.311 1.079h.219l-.015 2.086h-.218z"
								/>
								<path
									id="_248887360"
									className="fil6"
									d="M2.666 1.079h.22l-.214 2.086h-.22z"
								/>
								<path
									id="_248886784"
									className="fil6"
									d="M2.036 1.079h.226l-.427 2.086H1.61z"
								/>
								<circle
									id="_248887456"
									cx="2.626"
									cy="4.166"
									r=".105"
									style={{ fill: "#4e342e" }}
								/>
								<path
									id="_248887312"
									className="fil0"
									d="m4.479 3.919-.624.624"
								/>
								<path
									id="_248886928"
									className="fil8"
									d="M4.527 3.967a.067.067 0 0 0-.095-.095l-.624.624a.067.067 0 0 0 .095.095l.624-.624z"
								/>
								<path
									id="_248887264"
									className="fil0"
									d="m4.479 4.223-.338.338"
								/>
								<path
									id="_248886856"
									className="fil8"
									d="M4.527 4.27a.067.067 0 0 0-.095-.095l-.338.338a.067.067 0 0 0 .095.095l.338-.338z"
								/>
								<path
									id="_248887168"
									className="fil0"
									d="m4.129 3.911-.338.338"
								/>
								<path
									id="_248886664"
									className="fil8"
									d="M4.177 3.959a.067.067 0 0 0-.095-.095l-.338.338a.067.067 0 0 0 .095.095l.338-.338z"
								/>
							</g>
						</g>
					</svg>
				</a>

				<button
					className="navbar-toggler"
					type="button"
					data-bs-toggle="collapse"
					data-bs-target="#navbarNav"
				>
					<span className="navbar-toggler-icon"></span>
				</button>

				<div className="collapse navbar-collapse" id="navbarNav">
					<ul className="navbar-nav me-auto">
						<li className="nav-item">
							<a className="nav-link active" href="#">
								Home
							</a>
						</li>
					</ul>

					<form className="d-flex">
						<button
							className="btn btn-outline-secondary"
							type="button"
							onClick={() => setOrderAZ((prev) => !prev)}
						>
							<img
								src={orderAZ ? imageAZ : imageZA}
								alt="Z-A"
								width={32}
								height={32}
							/>
						</button>
						<input
							className="form-control me-2 mx-2"
							type="search"
							placeholder="Search..."
							aria-label="Search"
							onChange={(e) => setSearchTerm(e.target.value)}
						/>
					</form>
				</div>
			</div>
		</nav>
	);
}
