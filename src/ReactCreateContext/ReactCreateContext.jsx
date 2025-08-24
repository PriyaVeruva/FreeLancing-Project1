import { createContext, useState } from "react";

export const ProjectContext = createContext();
const ReactCreateContext = ({ children }) => {
	const [selectedVal, setSelectedVal] = useState({
		digitalRealityVal: "",
		digitalBuiltVal: "",
	});
	const [viewDetails, setViewDetails] = useState({});

	return (
		<div>
			<ProjectContext.Provider
				value={{
					selectedVal,
					setSelectedVal,
					viewDetails,
					setViewDetails,
				}}
			>
				{children}
			</ProjectContext.Provider>
		</div>
	);
};

export default ReactCreateContext;
