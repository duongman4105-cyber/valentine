// ============================================================
// CẤU HÌNH - THAY ĐỔI THÔNG TIN CỦA BẠN Ở ĐÂY
// ============================================================
const CONFIG = {
    // Ngày bắt đầu yêu nhau (YYYY, MM-1, DD)
    startDate: new Date(2024, 7, 3),

    // Ảnh kỷ niệm ghép trái tim (đặt trong cùng thư mục)
    memoryPhotos: [
        "memory1.jpg",
        "memory2.jpg",
        "memory3.jpg",
        "memory4.jpg",
        "memory5.jpg",
        "memory6.jpg",
    ],

    // Lời yêu auto typing (heart-screen)
    autoLoveMessages: [
        "Từ ngày có em, cuộc sống thêm nhiều màu sắc... ",
        "Em là người khiến anh muốn trở nên tốt hơn mỗi ngày ",
        "Cảm ơn em đã chọn anh giữa 8 tỷ người trên thế giới ",
        "Anh hứa sẽ luôn ở bên em, dù nắng hay mưa ",
        "Mỗi khoảnh khắc bên em đều là kỷ niệm đẹp nhất ",
        "Em yêu, Happy Valentine's Day!",
        "Anh yêu em... hôm nay, ngày mai và mãi mãi! ",
    ],

    // Thời gian trái tim hiển thị trước khi nổ (ms)
    explodeAfter: 5000,
};

// ============================================================
// DOM ELEMENTS
// ============================================================
const introScreen = document.getElementById("intro-screen");
const heartScreen = document.getElementById("heart-screen");
const mainScreen = document.getElementById("main-screen");
const envelope = document.getElementById("envelope");

// ============================================================
// TIỆN ÍCH
// ============================================================
function getDaysCount() {
    return Math.floor((new Date() - CONFIG.startDate) / (1000 * 60 * 60 * 24));
}

// Vẽ hình trái tim nhỏ lên canvas
function drawHeart(context, x, y, size, color) {
    context.save();
    context.translate(x, y);
    context.fillStyle = color;
    context.beginPath();
    const s = size;
    context.moveTo(0, -s * 0.3);
    context.bezierCurveTo(-s * 0.5, -s, -s, -s * 0.4, 0, s * 0.5);
    context.bezierCurveTo(s, -s * 0.4, s * 0.5, -s, 0, -s * 0.3);
    context.fill();
    context.restore();
}

const HEART_COLORS = ["#ff6b8a", "#d63384", "#ff8e9e", "#e74c7a", "#ff69b4", "#ff1493", "#dc143c"];

function randomColor() {
    return HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
}

// ============================================================
// CLASS: Trái tim bay nền (dùng chung cho cả 2 screen)
// ============================================================
class FlyingHeart {
    constructor(canvasW, canvasH) {
        this.canvasW = canvasW;
        this.canvasH = canvasH;
        this.reset();
    }

    reset() {
        this.x = Math.random() * this.canvasW;
        this.y = this.canvasH + 20;
        this.size = Math.random() * 18 + 8;
        this.speedY = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        this.color = randomColor();
    }

    update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
        this.opacity -= 0.001;
        if (this.y < -30 || this.opacity <= 0) this.reset();
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;
        drawHeart(ctx, 0, 0, this.size, this.color);
        ctx.restore();
    }
}

// ============================================================
// MÀN HÌNH 1: PHONG BÌ (MỚI)
// ============================================================

// --- Particles nền intro ---
const introCanvas = document.getElementById("intro-canvas");
const introCtx = introCanvas.getContext("2d");
let introParticles = [];

function resizeIntroCanvas() {
    introCanvas.width = window.innerWidth;
    introCanvas.height = window.innerHeight;
}
resizeIntroCanvas();
window.addEventListener("resize", resizeIntroCanvas);

class SparkleParticle {
    constructor() { this.reset(); }

    reset() {
        this.x = Math.random() * introCanvas.width;
        this.y = Math.random() * introCanvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.7 + 0.3;
        this.pulse = Math.random() * Math.PI * 2;
        this.color = ["#fff", "#ffb6c1", "#ffd700", "#ff69b4"][Math.floor(Math.random() * 4)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.pulse += 0.03;
        this.opacity = 0.3 + Math.sin(this.pulse) * 0.4;
        if (this.x < 0 || this.x > introCanvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > introCanvas.height) this.speedY *= -1;
    }

    draw() {
        introCtx.save();
        introCtx.globalAlpha = this.opacity;
        introCtx.fillStyle = this.color;
        introCtx.shadowBlur = 8;
        introCtx.shadowColor = this.color;
        introCtx.beginPath();
        introCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        introCtx.fill();
        introCtx.restore();
    }
}

// Khởi tạo sparkle particles
for (let i = 0; i < 80; i++) {
    introParticles.push(new SparkleParticle());
}

let introAnimRunning = true;
function animateIntro() {
    if (!introAnimRunning) return;
    introCtx.clearRect(0, 0, introCanvas.width, introCanvas.height);
    introParticles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateIntro);
}
animateIntro();

// --- Mở phong bì ---
envelope.addEventListener("click", () => {
    if (envelope.classList.contains("opened")) return;
    envelope.classList.add("opened");

    

    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const el = document.createElement("div");
            el.className = "intro-particle";
            el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            el.style.left = cx + "px";
            el.style.top = cy + "px";
            const angle = Math.random() * Math.PI * 2;
            const dist = Math.random() * 200 + 80;
            el.style.setProperty("--px", Math.cos(angle) * dist + "px");
            el.style.setProperty("--py", Math.sin(angle) * dist + "px");
            el.style.animationDelay = Math.random() * 0.3 + "s";
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 1800);
        }, i * 50);
    }

    // Chuyển sang heart-screen
    setTimeout(() => {
        introAnimRunning = false;
        introScreen.classList.remove("active");
        heartScreen.classList.add("active");
        initHeartScreen();
    }, 1800);
});

// ============================================================
// MÀN HÌNH 2: TRÁI TIM LỚN
// ============================================================
let bgCanvas, bgCtx, bgHearts = [], bgAnimRunning = false;
let ptCanvas, ptCtx, heartParticles = [], ptAnimId;
let isExploding = false;

function initHeartScreen() {
    // Hiện số ngày
    document.getElementById("heart-days-number").textContent = getDaysCount();

    // Khởi tạo trái tim bay nền
    initBgHearts();

    // Khởi tạo trái tim lớn ghép từ particles
    initHeartParticles();

    // Hẹn giờ nổ
    setTimeout(explodeHeart, CONFIG.explodeAfter);
}

// --- Trái tim bay nền ---
function initBgHearts() {
    bgCanvas = document.getElementById("heart-bg-canvas");
    bgCtx = bgCanvas.getContext("2d");
    resizeBgCanvas();
    window.addEventListener("resize", resizeBgCanvas);

    bgHearts = [];
    for (let i = 0; i < 35; i++) {
        const h = new FlyingHeart(bgCanvas.width, bgCanvas.height);
        h.y = Math.random() * bgCanvas.height; // phân bổ khắp màn hình
        bgHearts.push(h);
    }
    bgAnimRunning = true;
    animateBg();
}

function resizeBgCanvas() {
    if (!bgCanvas) return;
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
}

function animateBg() {
    if (!bgAnimRunning) return;
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    bgHearts.forEach(h => { h.update(); h.draw(bgCtx); });
    requestAnimationFrame(animateBg);
}

// --- Trái tim lớn (particles ghép hình) ---
function heartShape(t) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return { x, y };
}

function initHeartParticles() {
    ptCanvas = document.getElementById("heart-particles-canvas");
    ptCtx = ptCanvas.getContext("2d");

    const container = document.getElementById("big-heart-container");
    ptCanvas.width = container.offsetWidth;
    ptCanvas.height = container.offsetHeight;

    const cx = ptCanvas.width / 2;
    const cy = ptCanvas.height / 2;
    const scale = Math.min(ptCanvas.width, ptCanvas.height) / 40;

    heartParticles = [];

    // Viền trái tim - to, rõ
    for (let i = 0; i < 120; i++) {
        const t = (Math.PI * 2 * i) / 120;
        const { x, y } = heartShape(t);
        heartParticles.push({
            x: Math.random() * ptCanvas.width,
            y: Math.random() * ptCanvas.height,
            targetX: cx + x * scale,
            targetY: cy + y * scale - 10,
            size: Math.random() * 4 + 5,
            color: randomColor(),
            speed: Math.random() * 0.03 + 0.015,
            arrived: false,
            vx: 0, vy: 0,
            opacity: 1,
            pulse: Math.random() * Math.PI * 2,
            isEdge: true,
        });
    }

    // Bên trong trái tim - nhỏ hơn, mật độ cao
    for (let i = 0; i < 100; i++) {
        const t = Math.random() * Math.PI * 2;
        const { x, y } = heartShape(t);
        const rFactor = Math.random() * 0.75 + 0.1;
        heartParticles.push({
            x: Math.random() * ptCanvas.width,
            y: Math.random() * ptCanvas.height,
            targetX: cx + x * scale * rFactor,
            targetY: cy + y * scale * rFactor - 10,
            size: Math.random() * 3 + 3,
            color: randomColor(),
            speed: Math.random() * 0.025 + 0.015,
            arrived: false,
            vx: 0, vy: 0,
            opacity: 0.8,
            pulse: Math.random() * Math.PI * 2,
            isEdge: false,
        });
    }

    isExploding = false;
    animateParticles();
}

function animateParticles() {
    ptCtx.clearRect(0, 0, ptCanvas.width, ptCanvas.height);

    heartParticles.forEach(p => {
        if (isExploding) {
            p.x += p.vx;
            p.y += p.vy;
            p.opacity -= 0.015;
            p.size *= 0.98;
        } else {
            p.x += (p.targetX - p.x) * p.speed;
            p.y += (p.targetY - p.y) * p.speed;
            if (Math.hypot(p.targetX - p.x, p.targetY - p.y) < 1) p.arrived = true;
            if (p.arrived) {
                p.pulse += 0.04;
                if (p.isEdge) {
                    p.size = 5 + Math.sin(p.pulse) * 2;
                    p.opacity = 0.8 + Math.sin(p.pulse) * 0.2;
                } else {
                    p.size = 3 + Math.sin(p.pulse * 1.5) * 1.5;
                    p.opacity = 0.5 + Math.sin(p.pulse) * 0.3;
                }
            }
        }

        ptCtx.globalAlpha = Math.max(p.opacity, 0);
        drawHeart(ptCtx, p.x, p.y, p.size, p.color, true);
    });

    ptCtx.globalAlpha = 1;

    if (isExploding && heartParticles.every(p => p.opacity <= 0)) {
        cancelAnimationFrame(ptAnimId);
        afterExplode();
        return;
    }

    ptAnimId = requestAnimationFrame(animateParticles);
}

// --- Nổ trái tim ---
function explodeHeart() {
    isExploding = true;

    // Ẩn số ngày
    document.getElementById("heart-days-overlay").style.opacity = "0";

    // Gán vận tốc nổ
    const cx = ptCanvas.width / 2;
    const cy = ptCanvas.height / 2;
    heartParticles.forEach(p => {
        const angle = Math.atan2(p.y - cy, p.x - cx);
        const speed = Math.random() * 8 + 4;
        p.vx = Math.cos(angle) * speed + (Math.random() - 0.5) * 3;
        p.vy = Math.sin(angle) * speed + (Math.random() - 0.5) * 3;
    });

    // Hiệu ứng nổ DOM
    const rect = document.getElementById("big-heart-container").getBoundingClientRect();
    const bx = rect.left + rect.width / 2;
    const by = rect.top + rect.height / 2;
    for (let i = 0; i < 50; i++) {
        const el = document.createElement("div");
        el.className = "explode-particle";
        const size = Math.random() * 8 + 4;
        el.style.width = size + "px";
        el.style.height = size + "px";
        el.style.left = bx + "px";
        el.style.top = by + "px";
        el.style.backgroundColor = randomColor();
        const angle = (Math.PI * 2 * i) / 50;
        const dist = Math.random() * 250 + 100;
        el.style.setProperty("--ex", Math.cos(angle) * dist + "px");
        el.style.setProperty("--ey", Math.sin(angle) * dist + "px");
        el.style.animation = `explodeOut 1.2s ease-out forwards`;
        el.style.animationDelay = Math.random() * 0.3 + "s";
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1500);
    }
}

// --- Sau khi nổ: ghép trái tim ảnh + lời yêu ---
function afterExplode() {
    const scene = document.getElementById("heart-scene");
    scene.style.transition = "opacity 0.6s";
    scene.style.opacity = "0";

    setTimeout(() => {
        scene.style.display = "none";
        buildPhotoHeart();
        startAutoLoveMessages();
    }, 700);
}

function buildPhotoHeart() {
    const container = document.getElementById("photo-heart-container");
    const grid = document.getElementById("photo-heart-grid");
    container.classList.add("show");

    // Grid trái tim nhỏ hơn -> mỗi ô to hơn, ảnh rõ hơn
    const heartMap = [
        [0, 1, 0, 0, 0, 1, 0],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [0, 1, 1, 1, 1, 1, 0],
        [0, 0, 1, 1, 1, 0, 0],
        [0, 0, 0, 1, 0, 0, 0],
    ];

    const gridW = grid.offsetWidth || 500;
    const gridH = grid.offsetHeight || 480;
    const cols = 7, rows = 7;
    const tileW = gridW / cols;
    const tileH = gridH / rows;
    const photos = CONFIG.memoryPhotos;
    let idx = 0;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (heartMap[r][c] === 1) {
                const tile = document.createElement("div");
                tile.className = "photo-tile";
                tile.style.left = c * tileW + "px";
                tile.style.top = r * tileH + "px";
                tile.style.width = (tileW - 4) + "px";
                tile.style.height = (tileH - 4) + "px";
                tile.style.animationDelay = idx * 0.06 + "s";

                const img = document.createElement("img");
                img.src = photos[idx % photos.length];
                img.alt = "kỷ niệm";
                tile.appendChild(img);
                grid.appendChild(tile);
                idx++;
            }
        }
    }
}

function startAutoLoveMessages() {
    const container = document.getElementById("auto-love-message");
    const scrollEl = document.getElementById("love-text-scroll");
    container.classList.add("show");

    const messages = CONFIG.autoLoveMessages;
    let msgIdx = 0;

    function showNextLine() {
        if (msgIdx >= messages.length) {
            setTimeout(() => document.getElementById("btn-continue").classList.add("show"), 500);
            return;
        }

        // Tạo dòng mới
        const line = document.createElement("div");
        line.className = "love-line";
        scrollEl.appendChild(line);

        const cursor = document.createElement("span");
        cursor.className = "typing-cursor";
        line.appendChild(cursor);

        // Hiện dòng
        setTimeout(() => line.classList.add("visible"), 50);

        const text = messages[msgIdx];
        let charIdx = 0;

        // Typing effect
        const interval = setInterval(() => {
            if (charIdx < text.length) {
                line.insertBefore(document.createTextNode(text[charIdx]), cursor);
                charIdx++;
            } else {
                clearInterval(interval);
                cursor.remove();
                msgIdx++;

                // Giữ dòng hiện tại 2 giây rồi fade out, sau đó hiện dòng mới
                setTimeout(() => {
                    line.classList.remove("visible");
                    line.classList.add("fade-out");

                    setTimeout(() => {
                        line.remove();
                        showNextLine();
                    }, 800);
                }, 2000);
            }
        }, 50);
    }

    setTimeout(showNextLine, 800);
}




