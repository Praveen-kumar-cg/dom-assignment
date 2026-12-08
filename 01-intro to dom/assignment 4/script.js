// JavaScript for Assignment 4

let inp=document.getElementById("inp")
let result=document.getElementsByClassName("result")

inp.addEventListener("input",()=>{
    result[0].innerHTML=inp.value.length
    console.log(inp.length)
    if (inp.value.length>40){
        result[0].style.backgroundColor="red"
    }
})