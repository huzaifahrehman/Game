function checkPass(){
 let p=document.getElementById("pwd").value;
 if(p==="MuhammadHuzaifahRehman"){
   fetch('flag.txt').then(r=>r.text()).then(t=>{
     document.getElementById("msg").textContent="SUCCESS: "+t;
   });
 } else {
   document.getElementById("msg").textContent="Wrong password.";
 }
}