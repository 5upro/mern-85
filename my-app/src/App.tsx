import {BrowserRouter, Routes, Route} from 'react-router-dom';
import "./App.css";
import DashboardPage from './pages/DashboardPage';
import AddCategoryPage from './pages/AddCategoryPage';

const App = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<DashboardPage/>} />
				<Route path="/add-category" element={<AddCategoryPage/>} />
			</Routes>
		</BrowserRouter>
	);
}

export default App
