const todoList=[{
	name:'make dinner',
	dueDate:'2026-12-20'
	},{
		name:'study javascript',
		dueDate:'2026-12-20'
	}];
rendertodoList();

function rendertodoList(){
	let todoHTML='';
	for(let i=0;i<todoList.length;i++){
		const todoObject=todoList[i];
		//const name=todoObject.name;
		//const dueDate=todoObject.dueDate;
		const{name,dueDate}=todoObject;//this is know as destructing
		const html=`
		<div>${name}</div>
		<div> ${dueDate}</div>
		<button class="delete-todo-button" onclick="
			todoList.splice(${i},1);
			rendertodoList();
		">Delete</button>
		`;
		todoHTML+=html;
	}

	document.querySelector('.js-todo-list').innerHTML=todoHTML;
}

function addToDo(){

  const inputElement=document.querySelector('.js-name-input');
	const name=inputElement.value; 
	
	const dateInputElement=document.querySelector('.js-date-input');
	const dueDate=dateInputElement.value;
	
	todoList.push({
		//name:name,
		//dueDate:dueDate
		name,
		dueDate //this is shorthand property when the property and variable has the same name this is can be done

	});
	inputElement.value='';
	rendertodoList();
}
