// navegación
function entrar(){
window.location.href="experiencia.html";
}

// corazones cinematicos
setInterval(()=>{
const h=document.createElement("div");
h.className="heart";
h.innerHTML="❤️";
h.style.left=Math.random()*100+"vw";
h.style.animationDuration=(Math.random()*4+3)+"s";
document.body.appendChild(h);
setTimeout(()=>h.remove(),7000);
},250);

// botones
const si=document.getElementById("si");
const no=document.getElementById("no");
const carta=document.getElementById("carta");
let intentos=0;
let escala=1;

if(no){

no.onclick=()=>{

intentos++;
escala+=0.4;
si.style.transform=`scale(${escala})`;

no.style.position="absolute";
no.style.top=Math.random()*80+"%";
no.style.left=Math.random()*80+"%";

if(intentos>=4){
si.style.position="fixed";
si.style.top=0;
si.style.left=0;
si.style.width="100vw";
si.style.height="100vh";
si.style.fontSize="40px";
}

};

si.onclick=()=>{

gsap.to("#pregunta",{opacity:0,duration:1});

gsap.to("#carta",{
rotateX:0,
opacity:1,
duration:1.5,
delay:1
});

};

}
// animacion carta intro
const introCarta=document.getElementById("introCarta");

if(introCarta){

setTimeout(()=>{

gsap.to(".tapa",{
rotateX:-160,
duration:1.5,
ease:"power2.inOut"
});

setTimeout(()=>{

gsap.to("#introCarta",{opacity:0,duration:1});
gsap.to("#pregunta",{opacity:1,duration:1});

},1600);

},800);

}
// CARTA PIXAR 3D
const intro=document.getElementById("introCarta");
const music=document.getElementById("music");

if(intro){

setTimeout(()=>{

// abrir tapa
gsap.to(".tapa3d",{
rotateX:-160,
duration:1.5,
ease:"power2.inOut"
});

// desplegar papel
gsap.to(".papel3d",{
y:-20,
scale:1,
opacity:1,
delay:1.2,
duration:1
});

// música
if(music){
music.volume=0.5;
music.play().catch(()=>{});
}

// partículas
for(let i=0;i<40;i++){
const s=document.createElement("div");
s.className="sparkle";
s.style.left=Math.random()*100+"vw";
s.style.top=Math.random()*100+"vh";
document.body.appendChild(s);
setTimeout(()=>s.remove(),1000);
}

// transición a pregunta
setTimeout(()=>{
gsap.to("#introCarta",{opacity:0,duration:1});
gsap.to("#pregunta",{opacity:1,duration:1});
},3000);

},1000);

}


