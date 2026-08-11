import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

const AddCategoryPage: React.FC = () => {
	const [catogoryName, setcatogoryName] = useState("");

	return (
		<>
			{/* Page Wrapper */}
			<div id="wrapper">
				{/* Sidebar */}
				<Sidebar/>

				{/* Content Wrapper */}
				<div id="content-wrapper" className="d-flex flex-column">
					{/* Main Content */}
					<div id="content">
						{/* Topbar */}
						<Topbar/>

						{/* Begin Page Content */}
						<div className="container-fluid">
							{/* Page Heading */}
							<h1 className="h3 mb-4 text-gray-800">Add Catogory</h1>
							<p> Catogory name</p>
							<p>
								<input
									value={catogoryName}
									type="text"
									onChange={(ev) => {
										setcatogoryName(ev.target.value);
									}}
								/>
							</p>
							<br />
							<p>
								<button
									className="btn btn-primary"
									onClick={async () => {
										var resp = await fetch('http://localhost:5000/categories', {
											method: 'POST',
											headers: {
												'Content-Type': 'application/json'
											},
											body: JSON.stringify({ categoryName: catogoryName })
										});
										var data = await resp.json();
										console.log(data);
										setcatogoryName('');
									}}
								>
									Add Catogory
								</button>
							</p>
						</div>
						{/* /.container-fluid */}
					</div>
					{/* End of Main Content */}

					{/* Footer */}
					<Footer/>

				</div>
				{/* End of Content Wrapper */}
			</div>
			{/* End of Page Wrapper */}

			{/* Scroll to Top Button*/}
			<a className="scroll-to-top rounded" href="#page-top">
				<i className="fas fa-angle-up"></i>
			</a>
		</>
	);
};

export default AddCategoryPage;
