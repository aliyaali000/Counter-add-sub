const increment=document.getElementById("increment");
const add=document.getElementById("add");
const sub=document.getElementById("sub");
var currentValue=0;

add.addEventListener('click', ()=>{
    currentValue++;
    increment.textContent=currentValue;
});
sub.addEventListener('click', ()=>{
   currentValue --;
   increment.textContent=currentValue;
});
