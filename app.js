/*
	** ADAPTATION: Mon AMI Aro **
*/

const cvBtn		= document.getElementById("cv-dwn");
const root		= document.documentElement;
const themeBtn	= document.getElementById("theme-btn");
const icon		= themeBtn.querySelector("i");

function setTheme(theme) {
	root.setAttribute("data-theme", theme);
	localStorage.setItem("theme", theme);
	cvBtn.href = `./assets/CV-${theme}.pdf`;

	if(theme==="light") {
		icon.classList.remove("fa-sun");
		icon.classList.add("fa-moon");
	} else {
		icon.classList.remove("fa-moon");
		icon.classList.add("fa-sun");
	}
}

setTheme(localStorage.getItem("theme") || "dark");

themeBtn.addEventListener("click", () => {
	const current = root.getAttribute("data-theme");
	const next	= current === "light" ? "dark" : "light";

	setTheme(next);
});

const menuBtn = document.getElementById("menu");
const menuPanel = document.getElementById("menu-panel");
menuBtn.addEventListener("click", () => {
    menuPanel.classList.toggle("open");
});
