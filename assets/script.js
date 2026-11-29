(() => {
	'use strict';
	
	const btn = document.querySelector("#btn");
	btn.addEventListener('click', count);
	
	let i=0;
	function count(){
		console.log(++i);	
	}
})();
