(() => {
	'use strict';
	
	const btn = document.querySelector("#btn");
	btn.addEventListener('click', ()=>{randomNumber(1,16)});
	
	const result = document.querySelector("#result");
	
	function randomNumber(minNumber, maxNumber){
		result.innerHTML = Math.floor(Math.random() * (maxNumber-minNumber+1)) + minNumber;	
	}
})();
