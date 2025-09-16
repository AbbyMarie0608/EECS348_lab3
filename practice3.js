function sendDataToJS() {
	const  Input = document.getElementById("input");
	const  Check = document.getElementById("input2");
	let answer;
	
	const input1 = Input.value;
	const input2 = Check.value;
}

if (input1.length >= 8 && input1 == input2) {
	answer = "Match";
} else {
	answer= "This password is either not 8 or more characters or the passwords do not match"
}

document.getElementById("Answer").innerHTML = answer;
