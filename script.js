const box = document.querySelector("#box");
const cps = document.querySelector("#cps");
let count = 0;
let running = false;
let done = false;

box.addEventListener("pointerdown", function () {
	  if (done) return;
	  if (!running) {
		      running = true;
		      count = 0;
		      setTimeout(function () {
			            running = false;
			            done = true;
			            cps.textContent = "CPS: " + count / 5;
			            setTimeout(function () {
					            done = false;
					          }, 2000);
			          }, 5000);
		    }
	  count = count + 1;
	  cps.textContent = "Clicks: " + count;
});
