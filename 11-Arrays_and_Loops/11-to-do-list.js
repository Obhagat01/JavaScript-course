const todoList=['make dinner','study javascript'];

function rendertodoList(){
	let todoHTML='';
	for(let i=0;i<todoList.length;i++){
		const todo=todoList[i];
		const html=`<p>${todo}</p>`;
		todoHTML+=html;
	}

	document.querySelector('.js-todo-list').innerHTML=todoHTML;
}

function addToDo(){
  const inputElement=document.querySelector('.js-name-input');
	const name=inputElement.value;  
	todoList.push(name);
	console.log(todoList);
	inputElement.value='';
	rendertodoList();
}
