import { useContext, useEffect, useState } from "react";
import { dropDownData, FormValues } from "./data";
import "./FormContainer.css";
import { ProjectContext } from "../../ReactCreateContext/ReactCreateContext";
import { handleKeyDownEvents } from "../../utilis/regex";

const FormContainer = () => {
	const [isToggleOpen, setIsToggleOpen] = useState(false);
	const { selectedVal, setSelectedVal } = useContext(ProjectContext);
	const [checkedIndex, setCheckedIndex] = useState([]);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phoneNumber: "",
		company: "",
		message: "",
	});
	const [errors, setErrors] = useState({
		name: false,
		email: false,
		phoneNumber: false,
		company: false,
		message: false,
	});

	const handleToggleOpen = () => {
		setIsToggleOpen(!isToggleOpen);
	};
	const handleSelectedValue = (ele, i) => {
		let updatedIndexes = [...checkedIndex];
		if (updatedIndexes.includes(i)) {
			updatedIndexes = updatedIndexes.filter((index) => index !== i);
		} else {
			updatedIndexes.push(i);
		}
		const selectedItems = updatedIndexes.map(
			(index) => dropDownData[index]
		);
		setCheckedIndex(updatedIndexes);
		setSelectedVal({
			...selectedVal,
			servicesVal: selectedItems,
		});
	};
	const handleCheck = () => {
		if (selectedVal.length !== 0) {
			setIsToggleOpen(true);
		}
	};
	const handleInputChange = (e) => {
		const name = e.target.name;
		const value = e.target.value;
		setFormData({
			...formData,
			[name]: value,
		});
		setErrors({
			...errors,
			[name]: value === "" ? true : false,
		});
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		let newErrors = {};
		Object.keys(formData).forEach((key) => {
			if (formData[key].trim() === "") {
				newErrors[key] = true;
			} else {
				newErrors[key] = false;
			}
		});
		setErrors(newErrors);
	};

	return (
		<>
			<div className="bg_img_content">
				<span className="get_our_new_text">
					GET OUR NEWSLETTER WITH INSPIRATION ON THE LATEST
					TRENDS, PROJECTS AND MUCH MORE.
				</span>
			</div>
			<div className="form_container">
				<h2>
					Ignite the Future of Digital&nbsp;Engineering with
					GeoCentriod Technologies
				</h2>
				<div className="form_section">
					{FormValues.map((ele, i) => {
						return (
							<div key={i}>
								<input
									type={ele.type}
									placeholder={ele.placeholder}
									maxLength={ele.maxLength}
									key={i}
									value={formData?.[ele.name]}
									name={ele.name}
									onChange={handleInputChange}
									onKeyDown={handleKeyDownEvents}
								/>
								{errors[ele.name] && (
									<span>{`Please enter ${ele.placeholder}`}</span>
								)}
							</div>
						);
					})}
				</div>
				<div className="services">
					<p>What services are you interested in?</p>
					<div
						className={
							isToggleOpen ? "customDropDownHeight" : ""
						}
					>
						<div
							className="customDropDown"
							onClick={handleToggleOpen}
						>
							{checkedIndex.length > 0
								? selectedVal.servicesVal
										.map((ele) => ele.item)
										.join(", ")
								: "Services"}

							{isToggleOpen && (
								<div className="options">
									{dropDownData.map((ele, i) => (
										<div
											className="checkbox_form"
											key={i}
											onClick={() =>
												handleSelectedValue(
													ele,
													i
												)
											}
										>
											<input
												type="checkbox"
												checked={checkedIndex.includes(
													i
												)}
												onChange={
													handleCheck
												}
											/>

											<div className="option-item">
												{ele.item}
											</div>
										</div>
									))}
								</div>
							)}
						</div>
					</div>
				</div>
				<div className="btn_section">
					<button
						className="customDropDown"
						onClick={handleSubmit}
					>
						Send Message
					</button>
				</div>
			</div>
		</>
	);
};

export default FormContainer;
