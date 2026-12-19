

function isClick(selector){
	const button=document.querySelector(selector);
	if(!button.classList.contains('is-toggled')){
		turnOffPreviousButton();
		button.classList.add('is-toggled');
	}else{
		button.classList.remove('is-toggled');
	}
}
//so only 1 button can be ON at a time
function turnOffPreviousButton(){
	const previousButton=document.querySelector('.is-toggled');
	if(previousButton){
		previousButton.classList.remove('is-toggled');
	}
}