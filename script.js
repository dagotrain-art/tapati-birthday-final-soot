const photos=["photo1.jpg","photo2.jpg","photo3.jpg","photo4.jpg"];
let i=0;
setInterval(()=>{
i=(i+1)%photos.length;
document.getElementById("slide").src=photos[i];
},3000);

setInterval(()=>{
const h=document.createElement("div");
h.innerHTML="❤️";
h.style.position="fixed";
h.style.left=Math.random()*100+"vw";
h.style.top="-30px";
h.style.fontSize=(20+Math.random()*25)+"px";
h.style.transition="6s linear";
document.body.appendChild(h);
setTimeout(()=>{h.style.top="110vh";h.style.opacity=0;},50);
setTimeout(()=>h.remove(),6500);
},350);
