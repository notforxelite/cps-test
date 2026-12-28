const box = document.querySelector("#box");
const cps = document.querySelector("#cps");
const rank = document.querySelector("#rank");
let count = 0;
let running = false;
let done = false;

box.addEventListener("pointerdown", function () {
	  if (done) return;
	  if (!running) {
		      running = true;
		      count = 0;
		  rank.textContent = "";
		      setTimeout(function () {
			            running = false;
			            done = true;
			            cps.textContent = "CPS: " + count / 5;
			      if (count / 5 < 5) {
				      rank.textContent = "rank: Zombie";
			      } else if (count / 5 < 15) {
				      rank.textContent = "rank: Certified clicker";
			      } else {
				      rank.textContent = "how are you a human";
			      }
			            setTimeout(function () {
					            done = false;
					          }, 2000);
			          }, 5000);
		    }
	  count = count + 1;
	  cps.textContent = "Clicks: " + count;
});
