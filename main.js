// ==============================
// CANVAS SETUP
// ==============================
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Resize canvas to full screen
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

// ==============================
// UTILITY FUNCTIONS
// ==============================

// Random number between min & max
function rand(min, max) {
  return Math.random() * (max - min) + min;
}

// ==============================
// PARTICLE CLASS
// ==============================
class Particle {
  constructor(x, y, gravity, upward) {
    this.x = x;
    this.y = y;

    // Random direction (angle in radians)
    const angle = rand(0, Math.PI * (upward ? 1 : 2));
    const speed = rand(2, 7);

    // Velocity components
    this.vx = Math.cos(angle) * speed;
    this.vy = (upward ? -1 : 1) * Math.sin(angle) * speed;

    // Physics
    this.gravity = gravity; // Pulls particles downward
    this.friction = 0.98; // Slows them over time

    // Visual
    this.radius = rand(1.5, 3);
    this.alpha = 1;

    // Random bright color
    this.color = `hsl(${rand(0, 360)}, 100%, 60%)`;
  }

  update() {
    // Apply physics
    this.vx *= this.friction;
    this.vy *= this.friction;
    this.vy += this.gravity;
    // Move particle
    this.x += this.vx;
    this.y += this.vy;
    // Fade out
    this.alpha -= 0.015;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

// ==============================
// FIREWORK CLASS
// ==============================
class Firework {
  constructor(x, y, gravity, upward) {
    this.particles = [];

    // Create MANY particles per click
    for (let i = 0; i < 80; i++) {
      this.particles.push(new Particle(x, y, gravity, upward));
    }
  }

  update() {
    this.particles.forEach((p) => p.update());

    // Remove dead particles
    this.particles = this.particles.filter((p) => p.alpha > 0);
  }

  draw() {
    this.particles.forEach((p) => p.draw());
  }
}

// ==============================
// MAIN LOOP
// ==============================
let fireworks = [];

function animate() {
  // Slight trail effect (not full clear)
  ctx.fillStyle = "rgba(11, 15, 26, 0.25)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach((fw) => {
    fw.update();
    fw.draw();
  });

  // Remove empty fireworks
  fireworks = fireworks.filter((fw) => fw.particles.length > 0);
  requestAnimationFrame(animate);
}
animate();

// ==============================
// CLICK EVENT
// ==============================
canvas.addEventListener("mousedown", (e) => {
  if (!e.shiftKey && e.button === 0) {
    fireworks.push(new Firework(e.clientX, e.clientY, 0.08, 0));
  }
});
canvas.addEventListener("contextmenu", (e) => {
  e.preventDefault(); // stop the browser menu
  fireworks.push(new Firework(e.clientX, e.clientY, 0, 0));
});
canvas.addEventListener("mousedown", (e) => {
  if (e.shiftKey && e.button === 0) {
    fireworks.push(new Firework(e.clientX, e.clientY, 0.08, 1));
  }
});
