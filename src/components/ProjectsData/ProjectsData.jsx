import { useContext } from "react";
import "./ProjectsData.css";
import { ProjectContext } from "../../ReactCreateContext/ReactCreateContext";
import { imagesData } from "./data";
const ProjectsData = () => {
	const { selectedVal, setViewDetails } = useContext(ProjectContext);

	const handleViewDetails = (details) => {
		setViewDetails(details);
	};

	function renderData() {
		if (
			selectedVal?.digitalRealityVal
				.replace(/\s+/g, "")
				.toLowerCase() === "allprojects"
		) {
			return (
				<>
					{imagesData.map((ele, i) => {
						return (
							ele.projectType.includes("all") && (
								<div
									key={i}
									className="image_section"
									onClick={() =>
										handleViewDetails(ele)
									}
								>
									<div className="image_wrapper">
										<img src={ele.image} />
										<span>{ele.text}</span>
									</div>
									<h6>{ele.header}</h6>
									<h2>{ele.subHeading}</h2>
								</div>
							)
						);
					})}
				</>
			);
		}
		if (
			selectedVal?.digitalRealityVal
				.replace(/\s+/g, "")
				.toLowerCase() === "dronesurvey"
		) {
			return (
				<>
					{imagesData.map((ele, i) => {
						return (
							ele.projectType.includes("drone") && (
								<div
									key={i}
									className="image_section"
									onClick={() =>
										handleViewDetails(ele)
									}
								>
									<div className="image_wrapper">
										<img src={ele.image} />
										<span>{ele.text}</span>
									</div>
									<h6>{ele.header}</h6>
									<h2>{ele.subHeading}</h2>
								</div>
							)
						);
					})}
				</>
			);
		}
		if (
			selectedVal?.digitalRealityVal
				.replace(/\s+/g, "")
				.toLowerCase() === "3dlaserscanning"
		) {
			return (
				<>
					{imagesData.map((ele, i) => {
						return (
							ele.projectType.includes("3dlaser") && (
								<div
									key={i}
									className="image_section"
									onClick={() =>
										handleViewDetails(ele)
									}
								>
									<div className="image_wrapper">
										<img src={ele.image} />
										<span>{ele.text}</span>
									</div>
									<h6>{ele.header}</h6>
									<h2>{ele.subHeading}</h2>
								</div>
							)
						);
					})}
				</>
			);
		}
	}
	return <>{renderData()}</>;
};

export default ProjectsData;
