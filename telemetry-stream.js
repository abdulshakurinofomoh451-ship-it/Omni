
function log(msg){

const el=document.getElementById("log");
el.innerHTML=msg+"<br>"+el.innerHTML;

}

function telemetry(){

setInterval(()=>{

let lat=(Math.random()*180-90).toFixed(2);
let lon=(Math.random()*360-180).toFixed(2);

log("Telemetry vector "+lat+","+lon);

},1500);

}

telemetry();
