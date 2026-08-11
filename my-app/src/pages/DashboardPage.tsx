import React from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import LogoutModal from "../components/LogoutModal";
import Button from "../components/Button";

const handleClick = () => {
    alert("Button Clicked!");
};

const DashboardPage: React.FC = () => {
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
							<h1 className="h3 mb-4 text-gray-800">Blank Page</h1>
							<Button
								lable="Click Me!"
								onClick={handleClick}
							/>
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

			{/* Logout Modal*/}
			<LogoutModal/>
		</>
	);
};

export default DashboardPage;
