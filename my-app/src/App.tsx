import {BrowserRouter, Routes, Route} from "react-router-dom";
import "./App.css";
import DashboardPage from "./pages/DashboardPage";
import AddCategoryPage from "./pages/AddCategoryPage";
import ListCategoryPage from "./pages/ListCategoryPage";
import TestPage from "./pages/TestPage";

const App = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<DashboardPage/>} />
				<Route path="/add-category" element={<AddCategoryPage/>} />
				<Route path="/list-category" element={<ListCategoryPage/>} />
				<Route path="/test" element={<TestPage/>} />
			</Routes>
		</BrowserRouter>
	);
}

export default App
