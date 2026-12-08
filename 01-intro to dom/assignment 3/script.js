// JavaScript for Assignment 3

let para=document.getElementsByClassName("para")
let btn=document.getElementsByClassName("btn")
let box=document.getElementsByClassName("box")

btn[0].addEventListener("click",()=>{
    box[0].style.backgroundColor="red"
    para[0].innerHTML="this is after the button are the clicked"
})