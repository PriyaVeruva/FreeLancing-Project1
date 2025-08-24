export const handleKeyDownEvents = (e) => {
	const key = e.key;
	const value = e.target.value;
	const name = e.target.name;
	if (name === "name") {
		if (
			[
				"Backspace",
				"Tab",
				"ArrowLeft",
				"ArrowRight",
				"Delete",
			].includes(key)
		)
			return;

		if (value.length === 0 && key === " ") {
			e.preventDefault();
		}

		const regex = /^[A-Za-z ]$/;
		if (!regex.test(key)) {
			e.preventDefault();
		}

		if (value.slice(-1) === " " && key === " ") {
			e.preventDefault();
		}
	}
	if (name === "email") {
		const regex = /^[A-Za-z0-9@._-]$/;
		if (
			!regex.test(key) &&
			![
				"Backspace",
				"Tab",
				"ArrowLeft",
				"ArrowRight",
				"Delete",
			].includes(key)
		) {
			e.preventDefault();
		}
	}
	if (name === "phoneNumber") {
		let value = e.target.value.replace(/\s+/g, " ");

		value = value.replace(/^\s+|\s+$/g, "");

		value = value.replace(/[^0-9 ]/g, "");

		const digitCount = value.replace(/\s/g, "").length;

		if (digitCount > 10) {
			value = value.slice(0, value.lastIndexOf(" "));
		}

		e.target.value = value;
	}
};
