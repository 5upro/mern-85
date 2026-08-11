import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

interface Category {
	_id: string;
	categoryName: string;
	createdAt: string;
	updatedAt: string;
}

const ListCategoryPage: React.FC = () => {
	const [categories, setCategories] = useState<Category[]>([]);

	useEffect(() => {
		const fetchCategories = async () => {
			try {
				const resp = await fetch('http://localhost:5000/categories');
				const data = await resp.json();
				setCategories(data.categories);
			} catch (err) {
				console.log(err);
			}
		};
		fetchCategories();
	}, []);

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
							<h1 className="h3 mb-4 text-gray-800">All Available Catogories</h1>

							<div className="card shadow mb-4">
								<div className="card-body">
									<div className="table-responsive">
										<table className="table table-bordered">
											<thead>
												<tr>
													<th>Name</th>
													<th>Created At</th>
													<th>Updated At</th>
													<th style={{ display: "flex", justifyContent: "center" }}>Actions</th>
												</tr>
											</thead>
											<tbody>
												{categories.map((cat) => (
													<tr key={cat._id}>
														<td>{cat.categoryName}</td>
														<td>{new Date(cat.createdAt).toLocaleString()}</td>
														<td>{new Date(cat.updatedAt).toLocaleString()}</td>
														<td style={{ display: "flex", justifyContent: "center", gap: "50px" }}>
															<button className="btn btn-primary" style={{gap: "10px"}}>
																<i className="fas fa-edit"></i>
																&nbsp;&nbsp;Edit
															</button>
															<button className="btn btn-danger">
																<i className="fas fa-trash"></i>
																&nbsp;&nbsp;Delete
															</button>
														</td>
													</tr>
												))}
											</tbody>
										</table>
									</div>
								</div>
							</div>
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

export default ListCategoryPage;
