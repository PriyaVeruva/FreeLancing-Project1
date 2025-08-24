import { Link } from "react-router-dom";
import "./Header.css";
import { useContext } from "react";
import { ProjectContext } from "../../ReactCreateContext/ReactCreateContext";
const Header = () => {
	const { viewDetails } = useContext(ProjectContext);
	const viewDetailsLength = Object.keys(viewDetails).length;

	return (
		<div
			className={
				viewDetailsLength === 0
					? "header_container"
					: "viewProjectDetails"
			}
		>
			<Link to="/projects">Projects</Link>
			{/* <Link to="/aboutus">About US</Link> */}
		</div>
	);
};

export default Header;
