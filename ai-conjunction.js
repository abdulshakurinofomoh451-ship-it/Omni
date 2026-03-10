
function aiScan(){

setInterval(()=>{

let prob=Math.random();

if(prob>.92){

document.getElementById("alerts").innerHTML=
"⚠ HIGH RISK CONJUNCTION<br>ID SSA-"+Math.floor(Math.random()*900);

document.getElementById("risk").innerText="ELEVATED";
document.getElementById("risk").style.color="red";

log("AI predicted orbital intercept");

}

},2500);

}

aiScan();
