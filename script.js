// Initializacja Lucide Icons
lucide.createIcons();

// --- 1. TŁO PARTICLES CANVAS ---
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particles = [];
const particleCount = 40;

for (let i = 0; i < particleCount; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        alpha: Math.random() * 0.5 + 0.2
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(138, 43, 226, ${p.alpha})`;
        ctx.fill();
    });

    requestAnimationFrame(animateParticles);
}
animateParticles();

// --- 2. GENERATOR SMALLCAPS ---
const smallCapsMap = {
    'a': 'ᴀ', 'b': 'ʙ', 'c': 'ᴄ', 'd': 'ᴅ', 'e': 'ᴇ', 'f': 'ғ', 'g': 'ɢ', 'h': 'ʜ',
    'i': 'ɪ', 'j': 'ᴊ', 'k': 'ᴋ', 'l': 'ʟ', 'm': 'ᴍ', 'n': 'ɴ', 'o': 'ᴏ', 'p': 'ᴘ',
    'q': 'ǫ', 'r': 'ʀ', 's': 's', 't': 'ᴛ', 'u': 'ᴜ', 'v': 'ᴠ', 'w': 'ᴡ', 'x': 'x',
    'y': 'ʏ', 'z': 'ᴢ',
    'ą': 'ᴀ', 'ć': 'ᴄ', 'ę': 'ᴇ', 'ł': 'ʟ', 'ń': 'ɴ', 'ó': 'ᴏ', 'ś': 's', 'ź': 'ᴢ', 'ż': 'ᴢ'
};

const scInput = document.getElementById('sc-input');
const scOutput = document.getElementById('sc-output');
const btnCopy = document.getElementById('btn-copy');
const btnClear = document.getElementById('btn-clear');
const toast = document.getElementById('toast');

if (scInput && scOutput) {
    scInput.addEventListener('input', () => {
        const text = scInput.value.toLowerCase();
        let converted = '';
        for (let char of text) {
            converted += smallCapsMap[char] || char;
        }
        scOutput.value = converted;
    });
}

if (btnCopy && scOutput) {
    btnCopy.addEventListener('click', () => {
        if (!scOutput.value) return;
        navigator.clipboard.writeText(scOutput.value).then(() => {
            showToast("Skopiowano do schowka!");
        });
    });
}

if (btnClear && scInput && scOutput) {
    btnClear.addEventListener('click', () => {
        scInput.value = '';
        scOutput.value = '';
    });
}

function showToast(message) {
    if (!toast) return;
    toast.innerText = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// --- 3. INTERAKTYWNE FAQ (Accordion) ---
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});
