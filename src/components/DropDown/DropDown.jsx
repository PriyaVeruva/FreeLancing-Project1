import { useState } from "react";
import "./DropDown.css";
import { digitalReality, digitalBuilt } from "./data";
import ProjectsData from "../ProjectsData/ProjectsData";
import { useContext } from "react";
import { ProjectContext } from "../../ReactCreateContext/ReactCreateContext";
const DropDown = () => {
	const [isToggleOpen, setIsToggleOpen] = useState({
		digitalReality: false,
		digitalBuilt: false,
	});
	const { selectedVal, setSelectedVal } = useContext(ProjectContext);
	const handleToggleOptions = (key) => {
		setIsToggleOpen({
			digitalReality: false,
			digitalBuilt: false,
			[key]: !isToggleOpen[key],
		});
	};
	const handleSelectedValue = (item) => {
		if (isToggleOpen.digitalReality) {
			setSelectedVal({
				digitalRealityVal: item,
				digitalBuiltVal: "",
			});
		}
		if (isToggleOpen.digitalBuilt) {
			setSelectedVal({
				digitalBuiltVal: item,
				digitalRealityVal: "",
			});
		}
	};
	return (
		<>
			{/* <div className="allContainer">All</div> */}

			<div
				className={
					isToggleOpen.digitalReality
						? "customDropDownHeight"
						: ""
				}
			>
				<div
					className="customDropDown"
					onClick={() => handleToggleOptions("digitalReality")}
				>
					{selectedVal.digitalRealityVal
						? selectedVal.digitalRealityVal
						: "Digital Reality"}
					{isToggleOpen.digitalReality && (
						<div className="options">
							{digitalReality.map((ele, i) => (
								<div
									key={i}
									className="option-item"
									onClick={() =>
										handleSelectedValue(ele)
									}
								>
									{ele}
								</div>
							))}
						</div>
					)}
				</div>
			</div>
			<div
				className={
					isToggleOpen.digitalBuilt ? "customDropDownHeight" : ""
				}
			>
				<div
					className="customDropDown"
					onClick={() => handleToggleOptions("digitalBuilt")}
				>
					{selectedVal.digitalBuiltVal
						? selectedVal.digitalBuiltVal
						: "Digital Built"}
					{isToggleOpen.digitalBuilt && (
						<div className="options">
							{digitalBuilt.map((ele, i) => (
								<div
									key={i}
									className="option-item"
									onClick={() =>
										handleSelectedValue(ele)
									}
								>
									{ele}
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</>
	);
};

export default DropDown;
