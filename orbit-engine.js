
let scene,camera,renderer,earth,sats,debris;

function init(){

scene=new THREE.Scene();

camera=new THREE.PerspectiveCamera(60,window.innerWidth/window.innerHeight,.1,3000);
camera.position.set(0,7,18);

renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth,window.innerHeight);
document.body.appendChild(renderer.domElement);

const geo=new THREE.SphereGeometry(5,64,64);
const tex=new THREE.TextureLoader().load("https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg");

earth=new THREE.Mesh(geo,new THREE.MeshPhongMaterial({map:tex}));
scene.add(earth);

const sun=new THREE.DirectionalLight(0xffffff,1.4);
sun.position.set(5,3,5);
scene.add(sun);
scene.add(new THREE.AmbientLight(0x404040));

sats=createField(10000,0x00f3ff,.05,1.3);
debris=createField(40000,0x888888,.02,1.6);

document.getElementById("satCount").innerText="10000";
document.getElementById("debCount").innerText="40000";

animate();
}

function createField(count,color,size,spread){

const g=new THREE.BufferGeometry();
const pos=new Float32Array(count*3);

for(let i=0;i<count;i++){

let r=5.2+(Math.random()*spread);
let t=Math.random()*Math.PI*2;
let p=Math.acos((Math.random()*2)-1);

pos[i*3]=r*Math.sin(p)*Math.cos(t);
pos[i*3+1]=r*Math.sin(p)*Math.sin(t);
pos[i*3+2]=r*Math.cos(p);

}

g.setAttribute("position",new THREE.BufferAttribute(pos,3));

const m=new THREE.PointsMaterial({color:color,size:size,transparent:true,opacity:.7});

const pts=new THREE.Points(g,m);
scene.add(pts);

return pts;

}

function animate(){

requestAnimationFrame(animate);

earth.rotation.y+=0.0005;
sats.rotation.y+=0.001;
debris.rotation.y+=0.0007;

renderer.render(scene,camera);

}

init();
