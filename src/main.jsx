import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import Header from "./components/Header/Header.jsx";
import ReactCreateContext from "./ReactCreateContext/ReactCreateContext.jsx";
import "@fortawesome/fontawesome-free/css/all.min.css";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<ReactCreateContext>
			<BrowserRouter>
				<Header />
				<App />
			</BrowserRouter>
		</ReactCreateContext>
	</StrictMode>
);
