
function connectWS(){

try{

let ws=new WebSocket("ws://localhost:8080");

ws.onopen=()=>log("WebSocket connected");

ws.onmessage=(e)=>{
log("WS DATA "+e.data);
};

ws.onerror=()=>log("WebSocket error");

}catch(e){

log("WebSocket unavailable (demo mode)");

}

}

connectWS();
