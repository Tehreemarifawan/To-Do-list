
let input = document.querySelector("input");
let addButt = document.querySelector(".add");
let empSpace = document.querySelector(".box2");

let tasks = [];
addButt.addEventListener("click", () =>{
     if(input.value != ""){
       tasks.push(input.value);
    }
   input.value = "";
    
    console.log(tasks);
     empSpace.innerText = "";
    tasks.forEach((task) =>{
        
        let li = document.createElement("li");
        li.innerText = task;
        li.style.fontSize = "25px";
        li.style.marginLeft = "40px";
        li.style.marginTop = "30px";
        li.style.width = "200px";

        let delButt = document.createElement("button");
        delButt.innerText = "Delete";
        delButt.style.backgroundColor = "brown";
        delButt.style.color = "white";
        delButt.style.width = "100px";
        delButt.style.marginLeft = "200px";
        delButt.style.border = "none";
        delButt.style.borderRadius = "7px"
        delButt.style.padding = "10px"
        li.appendChild(delButt);
        empSpace.prepend(li);

       

        delButt.addEventListener("click", () =>{
            empSpace.removeChild(li);
            let index = tasks.indexOf(task);
            tasks.splice(index, 1);
            
        })
       
        

    });
})

