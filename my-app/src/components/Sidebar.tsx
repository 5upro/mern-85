import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar: React.FC = () => {
	return (
		<ul className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar">
			{/* Sidebar - Brand */}
			<a className="sidebar-brand d-flex align-items-center justify-content-center" href="index.html">
				<div className="sidebar-brand-icon rotate-n-15">
					<i className="fas fa-laugh-wink"></i>
				</div>
				<div className="sidebar-brand-text mx-3">
					SB Admin <sup>2</sup>
				</div>
			</a>
			{/* Divider */}
			<hr className="sidebar-divider my-0" />
			{/* Nav Item - Dashboard */}
			<li className="nav-item">
				<NavLink className="nav-link" to="/">
					<i className="fas fa-fw fa-tachometer-alt"></i>
					<span>Dashboard</span>
				</NavLink>
			</li>
			{/* Nav Item - Pages Collapse Menu */}
			<li className="nav-item active">
				<a
					className="nav-link"
					href="#"
					data-toggle="collapse"
					data-target="#collapsePages"
					aria-expanded="true"
					aria-controls="collapsePages"
				>
					<i className="fas fa-fw fa-folder"></i>
					<span>Manage Categories</span>
				</a>
				<div id="collapsePages" className="collapse show" aria-labelledby="headingPages" data-parent="#accordionSidebar">
					<div className="bg-white py-2 collapse-inner rounded">
						<NavLink className="collapse-item" to="/add-category">Add Catogory</NavLink>
						<NavLink className="collapse-item" to="/list-category">List Catogories</NavLink>
					</div>
				</div>
			</li>
			{/* Sidebar Toggler (Sidebar) */}
			<div className="text-center d-none d-md-inline">
				<button className="rounded-circle border-0" id="sidebarToggle"></button>
			</div>
		</ul>
	);
}

export default Sidebar;
