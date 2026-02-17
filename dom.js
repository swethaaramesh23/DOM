const input = document.querySelector("input");
const button = document.querySelector("button");
const list = document.querySelector("ol");

button.addEventListener("click", function() {
    const task = input.value;
   
    if (task === "") {
    alert("Please enter a task");
    return;
    }

    const li = document.createElement("li");
     li.innerText = task;

     li.style.cursor = "pointer";
     li.style.color = "darkblue";
     li.style.margin = "5px";

       li.setAttribute("class", "task-item"); 

        list.append(li); //append li to ol

 //remove
        li.addEventListener("click", function () {
    li.remove();
  });

    input.value = ""; // clear
});