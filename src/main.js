const LOGICAL_WIDTH = 1280;
const LOGICAL_HEIGHT = 720;

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let lastTime = 0;
let elapsedTime = 0;

/**
 * Resize the canvas to fit the viewport while preserving a 16:9 aspect ratio
 * and crisp rendering on high-DPI displays.
 */
function resizeCanvas() {
  const container = document.getElementById("game-container");
  const maxWidth = container.clientWidth;
  const maxHeight = container.clientHeight;
  const targetRatio = LOGICAL_WIDTH / LOGICAL_HEIGHT;

  let displayWidth = maxWidth;
  let displayHeight = displayWidth / targetRatio;

  if (displayHeight > maxHeight) {
    displayHeight = maxHeight;
    displayWidth = displayHeight * targetRatio;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.style.width = `${Math.floor(displayWidth)}px`;
  canvas.style.height = `${Math.floor(displayHeight)}px`;
  canvas.width = Math.floor(LOGICAL_WIDTH * dpr);
  canvas.height = Math.floor(LOGICAL_HEIGHT * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

/**
 * Update game state.
 * @param {number} dt - Delta time in seconds.
 */
function update(dt) {
  elapsedTime += dt;
}

/**
 * Render the current frame.
 */
function render() {
  // Amphitheater sky / backdrop gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
  bgGrad.addColorStop(0, "#2c1e16");
  bgGrad.addColorStop(0.65, "#462f21");
  bgGrad.addColorStop(1, "#1b1410");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  // Subtle concentric amphitheater tier arcs
  ctx.save();
  ctx.strokeStyle = "rgba(214, 168, 92, 0.14)";
  ctx.lineWidth = 3;
  for (let i = 1; i <= 4; i++) {
    ctx.beginPath();
    ctx.arc(LOGICAL_WIDTH / 2, LOGICAL_HEIGHT + 120, 220 + i * 110, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Animated 100 BPM beat pulse ring
  const beatProgress = (elapsedTime * (100 / 60)) % 1;
  const ringRadius = 48 + beatProgress * 42;
  const ringAlpha = Math.max(0, 1 - beatProgress);

  ctx.save();
  ctx.strokeStyle = `rgba(244, 196, 98, ${ringAlpha * 0.7})`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 - 40, ringRadius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#d99b43";
  ctx.beginPath();
  ctx.arc(LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 - 40, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Title text
  ctx.fillStyle = "#f5e6cc";
  ctx.font = "bold 44px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ECHOES OF THE AMPHITHEATER", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 + 65);

  ctx.fillStyle = "#cbb596";
  ctx.font = "18px system-ui, sans-serif";
  ctx.fillText(
    "Responsive 1280×720 Canvas Initialized • Ready for Mechanics",
    LOGICAL_WIDTH / 2,
    LOGICAL_HEIGHT / 2 + 102
  );
}

/**
 * Main animation loop.
 * @param {number} timestamp
 */
function gameLoop(timestamp) {
  if (!lastTime) lastTime = timestamp;
  const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
  lastTime = timestamp;

  update(dt);
  render();

  requestAnimationFrame(gameLoop);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
requestAnimationFrame(gameLoop);
