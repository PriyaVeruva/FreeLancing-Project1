import "./Projects.css";
import { useContext } from "react";
import DropDown from "../../components/DropDown/DropDown";
import ProjectsData from "../../components/ProjectsData/ProjectsData";
import ViewProjectDetails from "../../components/ProjectsData/ViewProjectDetails";
import { ProjectContext } from "../../ReactCreateContext/ReactCreateContext";
import FormContainer from "../../components/FormContainer/FormContainer";
const Projects = () => {
	const { viewDetails } = useContext(ProjectContext);
	const viewDetailsLength = Object.keys(viewDetails).length;
	return (
		<>
			<div
				className={
					viewDetailsLength === 0
						? "projects_container"
						: "viewProjectDetails"
				}
			>
				<div className="row1">
					<h1>PROJECTS</h1>
					<p>
						Exceptional people. Extraordinary projects. That's
						Clove.
					</p>
				</div>
				<div className="row2">
					<DropDown />
				</div>
				<div className="row3">
					<ProjectsData />
				</div>
				<div className="row4">
					<FormContainer />
				</div>
			</div>
			<div>{viewDetailsLength !== 0 && <ViewProjectDetails />}</div>
		</>
	);
};

export default Projects;
