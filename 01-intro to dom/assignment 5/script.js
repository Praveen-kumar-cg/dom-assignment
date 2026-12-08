// JavaScript for Assignment 5

let name=document.getElementById("name")
let btn=document.getElementById("btn")
let result=document.getElementsByClassName("result")
btn.addEventListener("click",(e)=>{
    e.preventDefault
    name.style.display="none";
    result[0].innerHTML="<h1>Thank-you</h1>"

})