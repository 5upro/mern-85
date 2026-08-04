import {BrowserRouter, Routes, Route} from 'react-router-dom';
import "./App.css";
import DashboardPage from './pages/DashboardPage';

const App = () => {
	return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DashboardPage/>} />
        </Routes>
      </BrowserRouter>
	);
}

export default App
