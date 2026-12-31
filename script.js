
// ======================================
// REYZO NEW YEAR 2027
// ======================================

const stars = document.getElementById("stars");
const timer = document.getElementById("timer");
const year = document.getElementById("year");
const character = document.getElementById("character");
const fireworks = document.getElementById("fireworks");
const celebration = document.getElementById("celebration");

let celebrationStarted = false;
let fireworkInterval = null;
let goldInterval = null;

// 2027-YIL — HAR BIR QURILMANING MAHALLIY VAQTI
// Har kimda o'z vaqt zonasiga mos 1-yanvar 00:00
const targetDate = new Date(2027, 0, 1, 0, 0, 0);

// ======================================
// YULDUZLAR
// ======================================

if (stars) {
    for (let i = 0; i < 180; i++) {
        const star = document.createElement("div");

        star.className = "star";
        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";

        const size = Math.random() * 2.5 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";
        star.style.setProperty(
            "--duration",
            (1.5 + Math.random() * 4) + "s"
        );
        star.style.animationDelay = Math.random() * 4 + "s";

        stars.appendChild(star);
    }
}

// ======================================
// MAHALLIY VAQT
// ======================================

function getLocalTime() {
    const now = new Date();

    return {
        hour: now.getHours(),
        minute: now.getMinutes(),
        second: now.getSeconds()
    };
}

// ======================================
// RAQAMLI VA ANALOG SOAT
// ======================================

function updateClocks() {
    const time = getLocalTime();

    const digitalTime = document.getElementById("digitalTime");

    if (digitalTime) {
        digitalTime.textContent =
            String(time.hour).padStart(2, "0") + ":" +
            String(time.minute).padStart(2, "0") + ":" +
            String(time.second).padStart(2, "0");
    }

    const secondAngle = time.second * 6;
    const minuteAngle = time.minute * 6 + time.second * 0.1;
    const hourAngle = (time.hour % 12) * 30 +
                      time.minute * 0.5 +
                      time.second / 120;

    const secondHand = document.getElementById("secondHand");
    const minuteHand = document.getElementById("minuteHand");
    const hourHand = document.getElementById("hourHand");

    if (secondHand) {
        secondHand.style.transform =
            `translateX(-50%) rotate(${secondAngle}deg)`;
    }

    if (minuteHand) {
        minuteHand.style.transform =
            `translateX(-50%) rotate(${minuteAngle}deg)`;
    }

    if (hourHand) {
        hourHand.style.transform =
            `translateX(-50%) rotate(${hourAngle}deg)`;
    }
}

updateClocks();
setInterval(updateClocks, 100);

// ======================================
// COUNTDOWN
// ======================================

function updateTimer() {
    if (!timer) return;

    const difference = targetDate.getTime() - Date.now();

    if (difference <= 0) {
        timer.textContent = "00:00:00";

        startCelebration();
        return;
    }

    const hours = Math.floor(difference / 3600000);
    const minutes = Math.floor((difference % 3600000) / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);

    timer.textContent =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

updateTimer();
setInterval(updateTimer, 1000);

// ======================================
// YANGI YIL SHOU
// ======================================

function startCelebration() {
    if (celebrationStarted) return;

    if (!character || !fireworks || !celebration) return;

    celebrationStarted = true;

    const clock = document.getElementById("analogClock");

    if (!clock) return;

    const rocketRect = character.getBoundingClientRect();
    const clockRect = clock.getBoundingClientRect();

    const startX = rocketRect.left + rocketRect.width / 2;
    const startY = rocketRect.top + rocketRect.height / 2;

    // Nishon — soatning markazi
    const targetX = clockRect.left + clockRect.width / 2;
    const targetY = clockRect.top + clockRect.height / 2;

    const dx = targetX - startX;
    const dy = targetY - startY;

    // Raketa yo'nalishi
    const angle = Math.atan2(dy, dx) * 180 / Math.PI + 90;

    character.style.position = "fixed";
    character.style.left = startX + "px";
    character.style.top = startY + "px";
    character.style.margin = "0";
    character.style.zIndex = "10000";

    // Haqiqiy uchish animatsiyasi
    const flight = character.animate([
        {
            transform:
                "translate(-50%, -50%) rotate(" +
                angle + "deg) scale(1)",
            opacity: 1
        },
        {
            transform:
                `translate(calc(-50% + ${dx * 0.85}px), calc(-50% + ${dy * 0.85}px)) rotate(${angle}deg) scale(1.5)`,
            opacity: 1,
            offset: 0.85
        },
        {
            transform:
                `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${angle}deg) scale(1.8)`,
            opacity: 0
        }
    ], {
        duration: 1800,
        easing: "cubic-bezier(.2,.7,.3,1)",
        fill: "forwards"
    });

    // Raketa ortidan olov va tutun
    const trail = setInterval(() => {
        const rect = character.getBoundingClientRect();

        const smoke = document.createElement("div");

        smoke.style.position = "fixed";
        smoke.style.left = rect.left + rect.width / 2 + "px";
        smoke.style.top = rect.top + rect.height / 2 + "px";
        smoke.style.width = "13px";
        smoke.style.height = "13px";
        smoke.style.borderRadius = "50%";
        smoke.style.background = "#ff9b35";
        smoke.style.boxShadow = "0 0 18px 8px #ff5b16";
        smoke.style.pointerEvents = "none";
        smoke.style.zIndex = "9998";

        document.body.appendChild(smoke);

        smoke.animate([
            { opacity: 1, transform: "scale(1)" },
            { opacity: 0, transform: "scale(3)" }
        ], { duration: 550 });

        setTimeout(() => smoke.remove(), 600);
    }, 35);

    flight.onfinish = () => {
        clearInterval(trail);
        character.style.visibility = "hidden";

        document.body.classList.add("celebrating");

        if (year) year.classList.add("old-year");

        // Uchi bilan urilgan nuqtada portlash
        createFullScreenExplosion(targetX, targetY);

        setTimeout(() => {
            const newYear = document.getElementById("newYear");

            if (newYear) newYear.classList.add("show-year");
        }, 1600);

        setTimeout(() => {
            celebration.classList.add("show-celebration");
        }, 2800);

        setTimeout(() => {
            fireworkInterval = setInterval(launchFirework, 850);
            goldInterval = setInterval(createGoldParticles, 100);
        }, 2200);
    };
}

// ======================================
// BUTUN EKRANGA YOYILADIGAN ULKAN PORTLASH
// ======================================

function createFullScreenExplosion(x, y) {
    const colors = [
        "#ffd76a",
        "#ff6b9d",
        "#b78aff",
        "#6deaff",
        "#ffffff",
        "#ff984f"
    ];

    const maxDistance = Math.sqrt(
        window.innerWidth ** 2 + window.innerHeight ** 2
    );

    // Markaziy yorqin chaqnash
    const flash = document.createElement("div");

    flash.style.position = "fixed";
    flash.style.left = x + "px";
    flash.style.top = y + "px";
    flash.style.width = "30px";
    flash.style.height = "30px";
    flash.style.borderRadius = "50%";
    flash.style.background = "#ffffff";
    flash.style.boxShadow = "0 0 70px 35px #ffffff";
    flash.style.transform = "translate(-50%, -50%)";
    flash.style.zIndex = "9999";
    flash.style.pointerEvents = "none";

    fireworks.appendChild(flash);

    flash.animate([
        {
            transform: "translate(-50%, -50%) scale(1)",
            opacity: 1
        },
        {
            transform: "translate(-50%, -50%) scale(35)",
            opacity: 0
        }
    ], {
        duration: 1100,
        easing: "ease-out"
    });

    setTimeout(() => flash.remove(), 1200);

    // Ekranga yoyiladigan rangli zarralar
    for (let i = 0; i < 320; i++) {
        const particle = document.createElement("div");

        particle.className = "firework-particle";

        const angle = Math.random() * Math.PI * 2;
        const distance = maxDistance * (0.35 + Math.random() * 0.65);

        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;

        const color = colors[Math.floor(Math.random() * colors.length)];

        particle.style.position = "fixed";
        particle.style.left = x + "px";
        particle.style.top = y + "px";
        particle.style.setProperty("--particle-color", color);
        particle.style.setProperty("--dx", dx + "px");
        particle.style.setProperty("--dy", dy + "px");
        particle.style.setProperty("--particle-life", "1.8s");

        const size = 3 + Math.random() * 5;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        fireworks.appendChild(particle);

        setTimeout(() => particle.remove(), 2000);
    }
}

// ======================================
// RAKETANI YERDAN OSMONGA OTISH
// ======================================

function launchFirework() {
    if (!fireworks) return;

    const rocket = document.createElement("div");

    rocket.className = "rocket-projectile";

    const startX = 10 + Math.random() * 80;
    const targetY = 12 + Math.random() * 42;
    const targetX = startX + (Math.random() * 24 - 12);

    rocket.style.left = startX + "vw";
    rocket.style.top = "105vh";

    fireworks.appendChild(rocket);

    const flight = rocket.animate([
        {
            left: startX + "vw",
            top: "105vh",
            opacity: 1
        },
        {
            left: targetX + "vw",
            top: targetY + "vh",
            opacity: 1
        }
    ], {
        duration: 1000 + Math.random() * 500,
        easing: "cubic-bezier(.25,.7,.35,1)",
        fill: "forwards"
    });

    flight.onfinish = () => {
        const x = targetX / 100 * window.innerWidth;
        const y = targetY / 100 * window.innerHeight;

        rocket.remove();
        createExplosion(x, y);
    };
}

// ======================================
// OSMONDA MUSHАK PORTLASHI
// ======================================

function createExplosion(x, y) {
    const colors = [
        "#ffd76a",
        "#ff6b9d",
        "#b78aff",
        "#6deaff",
        "#ffffff",
        "#ff984f"
    ];

    const color = colors[Math.floor(Math.random() * colors.length)];
    const count = 65 + Math.floor(Math.random() * 35);

    for (let i = 0; i < count; i++) {
        const particle = document.createElement("div");

        particle.className = "firework-particle";

        const angle = Math.random() * Math.PI * 2;
        const distance = 55 + Math.random() * 145;

        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;

        particle.style.left = x + "px";
        particle.style.top = y + "px";
        particle.style.setProperty("--particle-color", color);
        particle.style.setProperty("--dx", dx + "px");
        particle.style.setProperty("--dy", dy + "px");
        particle.style.setProperty(
            "--particle-life",
            (1.1 + Math.random() * 1.1) + "s"
        );

        const size = 2 + Math.random() * 4;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        fireworks.appendChild(particle);

        setTimeout(() => particle.remove(), 2400);
    }

    // Portlash markazidagi yorqin chaqnash
    const flash = document.createElement("div");

    flash.style.position = "absolute";
    flash.style.left = x + "px";
    flash.style.top = y + "px";
    flash.style.width = "15px";
    flash.style.height = "15px";
    flash.style.borderRadius = "50%";
    flash.style.background = "white";
    flash.style.boxShadow = `0 0 30px 15px ${color}`;
    flash.style.transform = "translate(-50%, -50%)";

    fireworks.appendChild(flash);

    flash.animate([
        {
            opacity: 1,
            transform: "translate(-50%, -50%) scale(1)"
        },
        {
            opacity: 0,
            transform: "translate(-50%, -50%) scale(5)"
        }
    ], {
        duration: 350,
        easing: "ease-out"
    });

    setTimeout(() => flash.remove(), 400);
}

// ======================================
// OLTIN ZARRACHALAR
// ======================================

function createGoldParticles() {
    if (!fireworks) return;

    const particle = document.createElement("div");

    particle.className = "gold-particle";

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.setProperty(
        "--drift",
        (Math.random() * 160 - 80) + "px"
    );

    particle.style.setProperty(
        "--fall-time",
        (3 + Math.random() * 4) + "s"
    );

    fireworks.appendChild(particle);

    setTimeout(() => particle.remove(), 7500);
}

// ======================================
// METEORLAR
// ======================================

function createMeteor() {
    if (celebrationStarted) return;

    const layer = document.getElementById("meteorLayer");

    if (!layer) return;

    const meteor = document.createElement("div");

    meteor.className = "meteor";
    meteor.style.top = Math.random() * 45 + "vh";
    meteor.style.left = Math.random() * 65 + "vw";

    layer.appendChild(meteor);

    setTimeout(() => meteor.remove(), 1900);
}

setInterval(createMeteor, 2600);

// ======================================
// AVTOMATIK YANGI YIL
// ======================================

// updateTimer har soniyada tekshiradi.
// 2027-yil 1-yanvar 00:00 da startCelebration() ishga tushadi.
// Vaqt har bir qurilmaning mahalliy vaqtiga mos hisoblanadi.
// Qo'lda raketani bosish ham ishlaydi.
