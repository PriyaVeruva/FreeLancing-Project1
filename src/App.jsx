import { Route, Routes } from "react-router-dom";
import Projects from "./pages/Projects/Projects";
const App = () => {
	return (
		<div>
			<Routes>
				<Route path="/projects" element={<Projects />} />
			</Routes>
		</div>
	);
};

export default App;
