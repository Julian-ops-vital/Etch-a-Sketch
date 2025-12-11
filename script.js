const container = document.querySelector(".main-container")

for(let i = 0; i < 16; i++){
    let div = document.createElement("div")
    div.style.display = 'flex'
    div.style.height = "30px"
    for(let j =0; j < 16; j++){
        const square = document.createElement("div")
        square.style.border = "1px solid black"
        square.style.flex = 1
        square.classList.add('square')
        div.appendChild(square)
    }
    container.appendChild(div)
}

const changeColor = document.querySelectorAll(".square")
changeColor.forEach(sqr => {
    sqr.addEventListener("mouseover", function (e) {
        e.target.classList.add("change-color")
    })
});

function changeSize(){
    let size
    do {
    size = window.prompt("What will be the new size of the grid")
    } while (size <= 0 || size > 100)
    createGrid(size)
}
