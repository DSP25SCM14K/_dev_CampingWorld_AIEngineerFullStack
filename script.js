const phrases = [
  "Lovable prototypes turned into production React systems",
  "pgvector retrieval grounded in trusted business data",
  "Kong policies protecting REST and GraphQL traffic",
  "Dynatrace traces shortening the path to root cause",
  "Harness pipelines moving reviewed code across clouds",
  "AI-generated code inspected before it ships"
];

const rotatingSignal = document.getElementById("rotating-signal");
let phraseIndex = 0;
setInterval(() => {
  if (!rotatingSignal) return;
  phraseIndex = (phraseIndex + 1) % phrases.length;
  const out = rotatingSignal.animate(
    [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-5px)" }],
    { duration: 170, easing: "ease-out" }
  );
  out.onfinish = () => {
    rotatingSignal.textContent = phrases[phraseIndex];
    rotatingSignal.animate(
      [{ opacity: 0, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 230, easing: "ease-out" }
    );
  };
}, 2700);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const metricObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const target = entry.target;
    const endValue = Number(target.dataset.count || 0);
    const suffix = target.dataset.suffix || "";
    const startTime = performance.now();
    const update = (now) => {
      const progress = Math.min((now - startTime) / 1150, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      target.textContent = `${Math.round(eased * endValue)}${suffix}`;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
    metricObserver.unobserve(target);
  });
}, { threshold: 0.65 });
document.querySelectorAll("[data-count]").forEach((metric) => metricObserver.observe(metric));

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll(".project-card").forEach((card) => {
      const categories = (card.dataset.category || "").split(" ");
      card.hidden = !(filter === "all" || categories.includes(filter));
    });
  });
});

const canvas = document.getElementById("system-canvas");
const context = canvas.getContext("2d");
const packets = [];
let width = 0;
let height = 0;
let ratio = 1;

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function seedPackets() {
  packets.length = 0;
  const count = Math.min(88, Math.max(46, Math.floor(width / 18)));
  for (let index = 0; index < count; index += 1) {
    packets.push({
      x: Math.random() * width,
      lane: Math.floor(Math.random() * 8),
      speed: 0.35 + Math.random() * 1.25,
      size: 1.5 + Math.random() * 2.4,
      hue: [185, 145, 39, 8][index % 4],
      phase: Math.random() * Math.PI * 2
    });
  }
}

function drawGrid() {
  context.save();
  context.strokeStyle = "rgba(140, 190, 178, 0.08)";
  context.lineWidth = 1;
  for (let y = 72; y < height; y += 92) {
    context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke();
  }
  for (let x = 64; x < width; x += 116) {
    context.beginPath(); context.moveTo(x, 0); context.lineTo(x, height); context.stroke();
  }
  context.restore();
}

function drawPackets(time) {
  packets.forEach((packet, index) => {
    const y = height * 0.18 + packet.lane * height * 0.095 + Math.sin(time * 0.0014 + packet.phase) * 5;
    const color = `hsl(${packet.hue} 88% 62%)`;
    context.fillStyle = color;
    context.shadowColor = color;
    context.shadowBlur = 10;
    context.fillRect(packet.x, y, packet.size, packet.size);
    if (index % 4 === 0) {
      context.strokeStyle = `hsla(${packet.hue} 88% 62% / 0.18)`;
      context.beginPath(); context.moveTo(packet.x - 45, y); context.lineTo(packet.x - 6, y); context.stroke();
    }
    packet.x += packet.speed;
    if (packet.x > width + 50) packet.x = -50;
  });
}

function render(time) {
  context.clearRect(0, 0, width, height);
  drawGrid();
  drawPackets(time);
  requestAnimationFrame(render);
}

resizeCanvas();
seedPackets();
requestAnimationFrame(render);
window.addEventListener("resize", () => { resizeCanvas(); seedPackets(); });
