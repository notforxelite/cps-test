const box = document.querySelector("#box");
const cps = document.querySelector("#cps");
let count = 0;
box.addEventListener("pointerdown", function(){
	count = count + 1;
	cps.textContent = "clicks: " + count
});
