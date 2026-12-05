const cartButtons = document.querySelectorAll(
	".perfume-card button"
	);

cartButtons.forEach(button => {
	button.addEventListener( "click", function() {
		alert("Perfume added to your shopping bag!");
	});
});

// NEW SLIDING EFFECT

document.addEventListener("DOMContentLoaded", function () {

	const signature = document.getElementById("signatureSection");

	const content = signature.querySelector(".content");

	signature.addEventListener("mouseenter", function() {
			content.classList.add("show-second");
	});

	signature.addEventListener("mouseleave", function() {
			content.classList.remove("show-second");
	});

});