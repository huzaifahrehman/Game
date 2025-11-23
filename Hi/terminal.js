let term=document.getElementById("terminal");
let text="AI Hacker Bot Online...\nType: unlock_puzzle";
let i=0;
function type(){ if(i<text.length){ term.textContent+=text[i++]; setTimeout(type,40);} }
type();
document.addEventListener("keydown",e=>{
 if(e.key==="Enter"){
   if(term.textContent.includes("unlock_puzzle")){
     window.location="puzzle.html";
   }
 }
});