let container = document.querySelector("#container");

let btn = document.querySelector("#btn");

btn.addEventListener("click",()=>{
    let size = prompt("numero de cuadros");
    size = Number(size)
   if (!size || size <= 0 || size > 100) {
    alert("Máximo 100");
    return;
}
    container.innerHTML = "";
    createGrid(size);

})




let createGrid = (size)=>{
    for  (let i = 0; i < size * size; i++){
        let divs = document.createElement("div");
        divs.addEventListener("mouseover", ()=>{
            divs.style.backgroundColor="black";
        })
        divs.classList.add("square");
        let size2 = 960 / size;

        divs.style.width = size2 + "px";
        divs.style.height = size2 + "px";
        container.appendChild(divs);
    }
}
createGrid(5);