let index=0;
let color=["red","blue","purple","green","yellow"];

let mybutton =document.getElementById("btn");
let mycontainer=document.getElementsByClassName("container")[0];

mybutton.addEventListener("click" , ()=>{
 mycontainer.style.background=color[index++];   
 if (index>color.length-1){
    index=0;
 }
})




