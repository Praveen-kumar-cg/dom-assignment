// JavaScript for Assignment 6
let box=document.getElementsByClassName("box")


function changecolor(){
    let r=Math.floor(Math.random()*256)
    let g=Math.floor(Math.random()*256)
    let b=Math.floor(Math.random()*256)
    return `rgb(${r} ,${g} ,${b})`
}

document.addEventListener("keydown",function(e){
    if (e.key===" "){
    box[0].style.backgroundColor=changecolor()    }
})