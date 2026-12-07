const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menuButton?.addEventListener("click",()=>{
  const opened=nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(opened));
  menuButton.textContent=opened?"×":"☰";
});
document.querySelectorAll(".nav a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded","false");
  if(menuButton)menuButton.textContent="☰";
}));
const year=document.querySelector("#year");
if(year)year.textContent=new Date().getFullYear();

const dateInput=document.querySelector('input[name="date"]');
if(dateInput){
  const today=new Date();
  dateInput.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().split("T")[0];
}
document.querySelector("#booking-form")?.addEventListener("submit",event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const phone="";
  const message=[
    "Bonjour NOIRÉ, je souhaite faire une demande de réservation.",
    "Nom : "+data.get("name"),
    "Date : "+data.get("date"),
    "Nombre de personnes : "+data.get("guests"),
    "Détails : "+(data.get("message")||"Aucun")
  ].join("\n");
  if(!phone){
    alert("Le formulaire est prêt. Ajoutez le numéro WhatsApp officiel du restaurant dans script.js pour activer l'envoi.");
    return;
  }
  window.open("https://wa.me/"+phone+"?text="+encodeURIComponent(message),"_blank");
});

// Chargement différé des vidéos : la vidéo d'ambiance reste réservée aux grands écrans.
(()=>{
  const saveData=navigator.connection?.saveData===true;
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small=window.matchMedia("(max-width: 760px)").matches;
  const loadVideo=video=>{
    if(video.dataset.loaded)return;
    video.querySelectorAll("source[data-src]").forEach(source=>{
      source.src=source.dataset.src;
      source.removeAttribute("data-src");
    });
    video.dataset.loaded="true";
    video.load();
  };

  const hero=document.querySelector(".noire-hero__video");
  if(hero&&!saveData&&!reduce&&!small){
    loadVideo(hero);
    hero.play().catch(()=>{});
  }

  const gesture=document.querySelector(".noire-geste__video");
  if(gesture&&!saveData&&!reduce&&"IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          loadVideo(gesture);
          gesture.play().catch(()=>{});
        }else{
          gesture.pause();
        }
      });
    },{threshold:.4});
    observer.observe(gesture);
  }
})();
