(() => {
	'use strict';
	
	const btn = document.querySelector("#btn");
	btn.addEventListener('click', ()=>{randomNumber(1,16)});
	
	function randomNumber(minNumber, maxNumber){
		console.log(Math.floor(Math.random() * (maxNumber-minNumber+1)) + minNumber);	
	}
})();
