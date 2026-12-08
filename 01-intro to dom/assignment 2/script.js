// JavaScript for Assignment 2

para=document.getElementsByClassName("para")
btn=document.getElementsByClassName("btn")

btn[0].addEventListener("click",()=>{
    para[0].style.backgroundColor="red"
    para[0].style.color="green"
    para[0].style.fontSize="20px"
})