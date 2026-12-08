let divmain=document.getElementById("container")
let add=document.getElementById("addition")
let subtract=document.getElementById("subtract")
let res=document.getElementById("resett")
let counter=document.getElementById("counter")
let count=0;
add.addEventListener("click",addonclick)
function addonclick(e){
    count++
    counter.innerHTML=count
    counter.style.color="green"
}
add.addEventListener("mouseover",()=>{
    add.style.backgroundColor="green";
    // add.style.transform="translate(0px,-10px)"

})
add.addEventListener("mouseout",()=>{
    add.style.backgroundColor="#290724";
    // add.style.transform="translate(0px,0px)"
})
subtract.addEventListener("click",subonclick)
function subonclick(e){
    count--
    counter.innerHTML=count
    if (count<0){
        count=0
        counter.innerHTML=count
    }
    counter.style.color="red"
}
subtract.addEventListener("mouseover",()=>{
    subtract.style.backgroundColor="red"
})
subtract.addEventListener("mouseout",()=>{
    subtract.style.backgroundColor="#290724"
})
res.addEventListener("click",resetdo)
function resetdo(e){
    count=0
    counter.innerHTML=count
    counter.style.color="#390099"
}
res.addEventListener("mouseover",()=>{
    res.style.backgroundColor="yellow"
})
res.addEventListener("mouseout",()=>{
    res.style.backgroundColor="#290724"
})