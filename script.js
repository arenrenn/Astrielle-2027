const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
let musicPlaying = false;

function showScene(id){
  document.querySelectorAll(".scene").forEach(scene=>{
    scene.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

function startJourney(){
  music.play().then(()=>{
    musicPlaying = true;
    musicBtn.textContent = "♫ MUSIC ON";
  }).catch(()=>{});

  showScene("opening");

  const gif = document.getElementById("openingGif");

  gif.src = "astrielle-opening.gif?play=" + Date.now();

  // Durasi opening: 9 detik
  setTimeout(()=>{
    showScene("countdownScene");
  },9000);
}

musicBtn.addEventListener("click",()=>{
  if(musicPlaying){
    music.pause();
    musicPlaying = false;
    musicBtn.textContent = "♫ MUSIC OFF";
  }else{
    music.play().then(()=>{
      musicPlaying = true;
      musicBtn.textContent = "♫ MUSIC ON";
    }).catch(()=>{});
  }
});

function updateCountdown(){
  const target = new Date("2027-01-01T00:00:00+07:00");
  const diff = Math.max(0,target.getTime()-Date.now());

  const days = Math.floor(diff/86400000);
  const hours = Math.floor(diff/3600000)%24;
  const minutes = Math.floor(diff/60000)%60;
  const seconds = Math.floor(diff/1000)%60;

  document.getElementById("days").textContent =
    String(days).padStart(2,"0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2,"0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2,"0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2,"0");
}

updateCountdown();
setInterval(updateCountdown,1000);

function createMeteor(){
  const meteor = document.createElement("div");

  meteor.className = "meteor";
  meteor.style.left = Math.random()*window.innerWidth+"px";
  meteor.style.top = Math.random()*200+"px";

  document.getElementById("meteors").appendChild(meteor);

  setTimeout(()=>meteor.remove(),2000);
}

setInterval(createMeteor,1800);

function openLetter(){
  document.querySelector(".envelope").classList.add("open");

  setTimeout(()=>{
    document.getElementById("letter").classList.add("visible");
    launchFireworks();
  },600);
}

function chooseStar(wish){
  document.getElementById("wishResult").textContent =
    "✦ " + wish + " ✦";

  launchFireworks();
}

function saveCapsule(){
  const sender = document.getElementById("sender").value.trim();
  const message = document.getElementById("message").value.trim();

  if(!sender || !message){
    document.getElementById("capsuleStatus").textContent =
      "Isi nama dan pesanmu dulu!";
    return;
  }

  const messages = JSON.parse(
    localStorage.getItem("astrielleMessages") || "[]"
  );

  messages.push({
    sender,
    message,
    date:new Date().toLocaleString("id-ID")
  });

  localStorage.setItem(
    "astrielleMessages",
    JSON.stringify(messages)
  );

  document.getElementById("capsuleStatus").textContent =
    "✦ Pesanmu berhasil disimpan!";

  document.getElementById("sender").value = "";
  document.getElementById("message").value = "";

  launchFireworks();
}

function finishJourney(){
  showScene("finalScene");
  launchFireworks();

  setTimeout(launchFireworks,800);
  setTimeout(launchFireworks,1600);
}

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize",()=>{
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

let particles = [];

function launchFireworks(){
  for(let burst=0;burst<5;burst++){
    const x = Math.random()*canvas.width;
    const y = Math.random()*canvas.height*.65;

    for(let i=0;i<55;i++){
      const angle = Math.PI*2*i/55;
      const speed = Math.random()*5+2;

      particles.push({
        x,y,
        vx:Math.cos(angle)*speed,
        vy:Math.sin(angle)*speed,
        life:1,
        hue:Math.random()*90+220
      });
    }
  }
}

function animateFireworks(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  particles.forEach(p=>{
    p.x += p.vx;
    p.y += p.vy;
    p.vy += .035;
    p.life -= .012;

    ctx.globalAlpha = Math.max(0,p.life);
    ctx.fillStyle = `hsl(${p.hue},90%,80%)`;
    ctx.shadowBlur = 12;
    ctx.shadowColor = ctx.fillStyle;

    ctx.beginPath();
    ctx.arc(p.x,p.y,2,0,Math.PI*2);
    ctx.fill();
  });

  particles = particles.filter(p=>p.life>0);

  ctx.globalAlpha = 1;

  requestAnimationFrame(animateFireworks);
}

animateFireworks();