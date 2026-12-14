
const canvas = document.getElementById("dot-canvas");
const ctx = canvas.getContext("2d");

const dotPositions = [
  // g
  [30,30],[50,30],[70,30],[90,30],
  [10,50],[70,50],[90,50],
  [10,70],[30,70],[70,70],[90,70],
  [30,90],[50,90],[70,90],[90,90],
  [70,110],[90,110],
  [10,130],[30,130],[50,130],[70,130],

  // b
  [130,10],[150,10],
  [130,30],[150,30],[170,30],[190,30],
  [130,50],[150,50],[190,50],[210,50],
  [130,70],[150,70],[210,70],
  [130,90],[150,90],[210,90],
  [150,110],[170,110],[190,110],

  // o
  [270,30],[290,30],[310,30],
  [250,50],[270,50],[310,50],[330,50],
  [250,70],[270,70],[330,70],
  [250,90],[270,90],[330,90],
  [270,110],[290,110],[310,110],

  // d
  [430,10],[450,10],
  [390,30],[410,30],[430,30],[450,30],
  [370,50],[430,50],[450,50],
  [370,70],[430,70],[450,70],
  [370,90],[390,90],[430,90],[450,90],
  [390,110],[410,110],[450,110],

  // h
  [490,10],[510,10],
  [490,30],[510,30],[530,30],[550,30],
  [490,50],[510,50],[550,50],[570,50],
  [490,70],[510,70],[570,70],
  [490,90],[510,90],[570,90],
  [490,110],[510,110],[570,110],

  // i
  [650,10],
  [610,30],[630,30],[650,30],[670,30],
  [650,50],[670,50],
  [650,70],[670,70],
  [650,90],[670,90],
  [610,110],[630,110],[650,110],[670,110],[690,110],

  // e
  [750,30],[770,30],[790,30],
  [730,50],[750,50],[810,50],
  [730,70],[750,70],[770,70],[790,70],[810,70],
  [730,90],[750,90],
  [750,110],[770,110],[790,110],[810,110]
];

const assemblyDuration = 3000;
const holdDuration = 1000;
const fadeDuration = 1200;

let startTime = null;
let scale = 1;
let radius = 9;

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;

  const availableWidth = window.innerWidth - 40;
  scale = Math.min(1, availableWidth / 840);

  const width = 840 * scale;
  const height = 160 * scale;

  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);

  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  canvas.style.position = "fixed";
  canvas.style.left = "50%";
  canvas.style.top = "50%";
  canvas.style.transform = "translate(-50%, -50%)";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  radius = 9 * scale;
}

function ease(t) {
  return 1 - Math.pow(1 - t, 3);
}

function draw(timestamp) {
  if (!startTime) startTime = timestamp;

  const elapsed = timestamp - startTime;

  const animationProgress = Math.min(
    elapsed / assemblyDuration,
    1
  );

  const fadeStart = assemblyDuration + holdDuration;

  let fadeProgress = 0;

  if (elapsed > fadeStart) {
    fadeProgress = Math.min(
      (elapsed - fadeStart) / fadeDuration,
      1
    );
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  dotPositions.forEach(dot => {
    const x = (dot[0] + 15) * scale;
    const y = (dot[1] + 15) * scale;

    // Rows appear from bottom to top.
    const rowIndex = (130 - dot[1]) / 20;
    const rowStart = rowIndex * 0.12;

    const rowProgress = Math.max(
      0,
      Math.min(1, (animationProgress - rowStart) / 0.25)
    );

    const rowOpacity = ease(rowProgress);
    const opacity = rowOpacity * (1 - fadeProgress);

    if (opacity <= 0) return;

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 0, 0, ${opacity})`;
    ctx.fill();
  });

  // Reveal website as logo fades.
  if (elapsed >= fadeStart) {
    document.body.classList.add("show-site");
  }

  if (fadeProgress < 1) {
    requestAnimationFrame(draw);
  } else {
    canvas.style.display = "none";
  }
}

// Intro plays once per tab session.
if (sessionStorage.getItem("introPlayed")) {
  canvas.style.display = "none";
  document.body.classList.add("show-site");
} else {
  resizeCanvas();
  requestAnimationFrame(draw);
  sessionStorage.setItem("introPlayed", "true");
}

// Responsive canvas.
window.addEventListener("resize", () => {
  if (canvas.style.display !== "none") {
    resizeCanvas();
  }
});

// Burger menu.
const burger = document.getElementById("burger");
const navLinks = document.getElementById("nav-links");

burger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  burger.setAttribute("aria-expanded", isOpen);

  burger.setAttribute(
    "aria-label",
    isOpen ? "Close menu" : "Open menu"
  );
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");

    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
  });
});
