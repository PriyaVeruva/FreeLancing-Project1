import { useContext } from "react";
import { ProjectContext } from "../../ReactCreateContext/ReactCreateContext";

const ViewProjectDetails = () => {
	const { viewDetails, setViewDetails } = useContext(ProjectContext);
	const handleClose = () => {
		setViewDetails({});
	};
	return (
		<div className="view_section">
			<div className="content_form">
				<div className="project_desc">
					<i
						className="fa-solid fa-arrow-left"
						onClick={handleClose}
					></i>
					<span>Projects</span>
				</div>
				<div className="view_project_details">
					<div className="view_details_section">
						<h2>CLIENT :</h2>
						<span>{viewDetails.header}</span>
					</div>
					<div className="view_details_section">
						<h2>INDUSTRY :</h2>
						<span>{viewDetails.text}</span>
					</div>
					<div className="view_details_section">
						<h2>SERVICE :</h2>
						<span>{viewDetails.subHeading}</span>
					</div>
				</div>
				<div className="contact_info">
					<h6>QUICK CONTACT:</h6>
					<div>
						<a href="mailto:info@geocentroid.com">
							info@geocentroid.com{" "}
						</a>
						<a href="tel:+91 8026627677">+91 8026627677</a>
					</div>
				</div>
			</div>
			<div className="view_image_section">
				<img src={viewDetails.image} alt="" />
				<span onClick={handleClose}>x</span>
			</div>
		</div>
	);
};

export default ViewProjectDetails;
