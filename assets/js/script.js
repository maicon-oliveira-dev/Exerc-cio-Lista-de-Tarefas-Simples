const ul = document.querySelector("ul");
const input = document.querySelector("input");

// adicionar intem apos o enter 

function addItem(event) {
    if (event.key === "Enter") {
        const li = document.createElement("li");

        li.textContent = input.value;
        ul.appendChild(li);
        input.value = "";

}};


input.addEventListener("keypress", addItem);

// remover item ao clicar
function removeItem(event) {
    if (event.target.tagName === "LI") {
        event.target.remove();
    }   
}
ul.addEventListener("click", removeItem);






/*
function addItem(event) {
    if (event.key === "Enter") {
        const li = document.createElement("li");
        li.textContent = input.value;
        ul.appendChild(li);
        input.value = "";
    }   
}

input.addEventListener("keypress", addItem);    


function removeItem(event) {
    if (event.target.tagName === "LI") {
        event.target.remove();
    }   
}

ul.addEventListener("click", removeItem);
*/