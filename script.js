const stars=document.getElementById("stars");

for(let i=0;i<120;i++){

const star=document.createElement("div");

star.style.position="absolute";

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

star.style.width="2px";

star.style.height="2px";

star.style.background="white";

star.style.opacity=Math.random()*0.7;

star.style.animation=`twinkle ${2+Math.random()*4}s infinite`;

stars.appendChild(star);

}