// ======================
// FIRE ANIMATION
// ======================

const fire = document.getElementById("fire");

const frames = [
    "fire (1).png",
    "fire (2).png",
    "fire (3).png",
    "fire (4).png",
    "fire (5).png",
    "fire (6).png",
    "fire (7).png",
    "fire (8).png",
    "fire (9).png",
    "fire (10).png",
    "fire (11).png",
    "fire (12).png"
];

// 画像を先読み
frames.forEach(src => {
    const img = new Image();
    img.src = src;
});

let current = 0;

fire.src = frames[0];

// 炎アニメーション
setInterval(() => {

    current++;

    if (current >= frames.length) {
        current = 0;
    }

    fire.src = frames[current];

}, 100);


// ======================
// WATCH TIMER
// ======================

const timer = document.getElementById("timer");

let seconds = 0;

const message = document.getElementById("message");

function showMessage(text){

    message.textContent = text;

    message.classList.add("show");

    setTimeout(() => {

        message.classList.remove("show");

    }, 3000);

}

setInterval(() => {

    seconds++;

    const minutes = Math.floor(seconds / 60);
    const remain = seconds % 60;

    timer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(remain).padStart(2, "0")}`;

    switch (seconds) {

        case 60:
            showMessage("Welcome.");
            break;

        case 300:
            showMessage("Thanks for watching.");
            break;

        case 900:
            showMessage("Take your time.");
            break;

        case 1800:
            showMessage("The fire is still burning.");
            break;

        case 3600:
            showMessage("Time passes quietly.");
            break;

        case 7200:
            showMessage("Thanks for staying.");
            break;

        case 86400:
            showMessage("You've been here all day.");
            break;

    }

}, 1000);

// ======================
// PLANET
// ======================

const planet = document.getElementById("planet");

const planets = [
    "planet (1).png",
    "planet (2).png",
    "planet (3).png",
    "planet (4).png",
    "planet (5).png"
];

function launchPlanet(){

    planet.src = planets[Math.floor(Math.random() * planets.length)];

    const top = 5 + Math.random() * 35;
    const size = 60 + Math.random() * 70;
    const duration = 20000 + Math.random() * 15000;

    // リセット
    planet.style.transition = "none";
    planet.style.opacity = "0.35";
    planet.style.left = "110%";
    planet.style.top = top + "%";
    planet.style.width = size + "px";

    // ブラウザに反映させる
    void planet.offsetWidth;

    // アニメーション開始
    planet.style.transition = `left ${duration}ms linear`;
    planet.style.left = "-20%";

    setTimeout(() => {

        planet.style.opacity = "0";
        planet.style.transition = "none";
        planet.style.left = "110%";

    }, duration);

}

// ======================
// PLANET SCHEDULER
// ======================

function schedulePlanet(){

    // 40～120秒後に次の惑星
    const wait = 40000 + Math.random() * 80000;

    setTimeout(() => {

        launchPlanet();

        // 次の惑星を予約
        schedulePlanet();

    }, wait);

}

// サイトを開いて30秒後に最初の惑星
setTimeout(() => {

    launchPlanet();

    schedulePlanet();

}, 30000);

// ======================
// RANDOM STARS
// ======================

const stars = document.querySelector(".stars");

for(let i=0;i<180;i++){

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random()*100 + "%";

    star.style.top = Math.random()*100 + "%";

    const size = Math.random()*2 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.opacity = Math.random()*0.6 + 0.1;

    stars.appendChild(star);

    twinkle(star);

}

function twinkle(star){

    const delay = Math.random()*5000;

    const duration = 2000 + Math.random()*4000;

    setTimeout(()=>{

        star.animate([
            {opacity:0.15},
            {opacity:1},
            {opacity:0.15}
        ],{

            duration:duration,

            easing:"ease-in-out"

        });

        twinkle(star);

    },delay);

}

// ======================
// MUSIC
// ======================

const bgm = document.getElementById("bgm");
const musicButton = document.getElementById("musicButton");

let musicOn = false;

musicButton.addEventListener("click", () => {

    if(musicOn){

        bgm.pause();

        musicOn = false;

        musicButton.classList.add("off");

    }else{

        bgm.play();

        musicOn = true;

        musicButton.classList.remove("off");

    }

});

musicButton.classList.add("off");