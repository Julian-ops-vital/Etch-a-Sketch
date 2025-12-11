//Sets the initial grid
createGrid(16)

//Asks the new size of the grid and change it
function changeSize(){
    let newSize
    do {
    newSize = window.prompt("What will be the new size of the grid")
    } while (newSize <= 0 || newSize > 100)
    createGrid(newSize)
}

//Creates the grid by the given size
function createGrid(size) {
    const container = document.querySelector(".main-container")
    container.replaceChildren()

    for(let i = 0; i < size; i++){
        let div = document.createElement("div")
        div.style.display = 'flex'
        div.style.flex = 1
        for(let j =0; j < size; j++){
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

            let opacity = Number(e.target.style.opacity)

            if(opacity === 0){
                e.target.style.backgroundColor= getRandomColor()
                e.target.style.opacity = "0.1"
            }else {
                e.target.style.opacity = opacity + 0.1
            }
        
            
        })
    });
}

function getRandomColor(){
    let randomNum = Math.floor(Math.random() * 16777216)
    let HexColor = randomNum.toString(16)

    while (HexColor.length < 6){
        HexColor += "0"
    }
    return "#" + HexColor
}