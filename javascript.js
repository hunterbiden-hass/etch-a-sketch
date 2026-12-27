

let btn = document.querySelectorAll(".btn")
let blackBtn = document.querySelector("#black-btn")


let workingArea = document.querySelector("#working-area");
let box = document.createElement("div")
box.style.border= "1px solid black"
box.classList.add("box-class")
let form = document.querySelector("form");
let input = document.querySelector("input")
let count = 0
let clearBtn = document.querySelector("#clear-btn")
let colorSelect = document.querySelector("#select")



  let items;
  let currentColor;
    let colorCount = 0
    let colorCount1 = 0
    let current;
const blackEvent = new Event("specialClick")
blackBtn.addEventListener("specialClick", (e)=>{
currentColor = "black"
  current="black"
blackBtn.style.backgroundColor = "red"
btn.forEach(bt=>bt.classList.toggle("btn2",false))
  

})
blackBtn.dispatchEvent(blackEvent)
   

function setGrid(gridChoice){
    if (input.value == "")return
  if(input.value > 100) return alert("Error: Enter value less than or equal to 100")
  if(input.value < 0) return alert("Error: Enter a positive number")
    workingArea.style.border = "2px solid black"
    box.style.width = `${500/gridChoice}px`
    //box.style.height = `${500/gridChoice}px`
    box.style.alignItems ="stretch"
    box.style.flexGrow = "1"
  colorCount = 0 
  colorCount1 = 0
for (let i = 0; i < gridChoice * gridChoice; i++){
    workingArea.append(box.cloneNode(true))
    
}}

 workingArea.addEventListener("mouseover", (e)=>{
 if (e.target.className === "box-class"){
    if(current == "rainbow"){
        e.target.style.backgroundColor =currentColor[colorCount]
        colorCount++
        if(colorCount == currentColor.length - 1){
            colorCount = 0
        }

    }
    else if(current == "shadeOfBlack"){
        e.target.style.backgroundColor =currentColor[colorCount1]
        console.log(currentColor[colorCount1])
        colorCount1++
        if(colorCount1 == currentColor.length - 1){
            colorCount1 = 0
        }
    }else{  
            e.target.style.backgroundColor =currentColor

        }

    
}
 })

form.addEventListener("submit", (e)=>{
    e.preventDefault()
    let gridChoice = input.value;
    if (count < 1){
    setGrid(gridChoice);
    count++
}else{
    items = document.querySelectorAll(".box-class")
    items.forEach(item => item.remove())
    setGrid(gridChoice)
}


})
 clearBtn.addEventListener("click",()=>{
     input.value ="";
     count = 0;
     workingArea.style.border = ""
     items = document.querySelectorAll(".box-class")
    items.forEach(item => item.remove())
btn.forEach(bt=>bt.classList.toggle("btn2",false))
     blackBtn.dispatchEvent(blackEvent)

})
let rainbowBtn = document.querySelector("#rainbow-btn")
let blackShadingBtn = document.querySelector("#black-shading-btn")

colorSelect.addEventListener("click", (e)=>{ 
  blackBtn.style.backgroundColor =""
    if(e.target.id =="rainbow-btn") {currentColor =["red","orange","yellow","green","blue","indigo","violet"];
        current = "rainbow"
        colorCount = 0
        btn.forEach(bt=>bt.classList.toggle("btn2",e.target == bt))
    };
    if(e.target.id == "black-shading-btn"){
        currentColor =["#555D50", "#36454F", "#353839", "#343434", "#1B1B1B", "#010203", "#000000"];
        current = "shadeOfBlack"
        colorCount1 = 0
        btn.forEach(bt=>bt.classList.toggle("btn2",e.target == bt))
    }
    if(e.target.id == "black-btn"){currentColor= "black"
        current = "black"
        btn.forEach(bt=>bt.classList.toggle("btn2",e.target == bt))
        
    }

    
 })


