const secretBtn = document.getElementById('secretBtn');
const secret = document.getElementById('secret');
secretBtn.addEventListener('click', () => {
    secret.hidden = !secret.hidden;
    secretBtn.setAttribute('aria-expanded', String(!secret.hidden));
    secretBtn.textContent = secret.hidden ? 'Открыть сюрприз 🎁' : 'Закрыть послание';
});
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('toggle', () => {
        if (card.open) cards.forEach(other => { if (other !== card) other.open = false; });
    });
});
const music = document.getElementById('music');
const musicBtn = document.getElementById('musicBtn');
music.addEventListener('canplay', () => { musicBtn.hidden = false; });
music.addEventListener('error', () => { musicBtn.hidden = true; });
musicBtn.addEventListener('click', async () => {
    if (music.paused) {
        try { await music.play(); musicBtn.textContent = '♫ Пауза'; }
        catch { musicBtn.textContent = 'Музыка недоступна'; }
    } else { music.pause(); musicBtn.textContent = '♫ Музыка'; }
});
// Добавь свои файлы в папку images и укажи их имена здесь.
const photos = ['images/photo1.jpg', 'images/photo2.jpg', 'images/photo3.jpg'];
photos.forEach((src, i) => {
    const img = new Image();
    img.alt = 'Воспоминание ' + (i + 1);
    img.onload = () => { document.getElementById('gallery').appendChild(img); document.getElementById('memories').hidden = false; };
    img.src = src;
});
// Положи music.mp3 рядом с index.html, чтобы включить музыку.
if (location.protocol !== 'file:') { music.src = 'music.mp3'; }
else { music.src = 'music.mp3'; }

// Появление элементов при прокрутке (без скрытия контента без JS).
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const elements = document.querySelectorAll('.section h2, .letter, .card, .gallery, .final h2, .final p, .section > .btn');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });
    elements.forEach((el, i) => {
        el.classList.add('reveal');
        if (el.classList.contains('card')) el.style.transitionDelay = (i % 2) * 90 + 'ms';
        observer.observe(el);
    });
}

// Мягкие золотые частицы. Canvas не перехватывает нажатия.
if (!reducedMotion.matches) {
    const canvas = document.createElement('canvas');
    canvas.id = 'particles';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    if (ctx) {
        let width, height, particles = [], frame = 0, last = 0;
        function resize() {
            width = window.innerWidth;
            height = window.innerHeight;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.min(85, Math.round(width * height / 16000));
            particles = Array.from({length: count}, () => ({
                x: Math.random() * width, y: Math.random() * height,
                r: .6 + Math.random() * 1.8, speed: 7 + Math.random() * 15,
                phase: Math.random() * Math.PI * 2
            }));
        }
        function draw(time) {
            const dt = last ? Math.min((time - last) / 1000, .05) : 0;
            last = time;
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.y -= p.speed * dt;
                p.phase += dt * .8;
                p.x += Math.sin(p.phase) * dt * 7;
                if (p.y < -5) { p.y = height + 5; p.x = Math.random() * width; }
                const alpha = .25 + .4 * (Math.sin(p.phase) + 1) / 2;
                ctx.beginPath();
                ctx.fillStyle = `rgba(245, 205, 120, ${alpha})`;
                ctx.shadowColor = '#e8c680'; ctx.shadowBlur = 8;
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
            });
            frame = requestAnimationFrame(draw);
        }
        function visibility() {
            cancelAnimationFrame(frame); last = 0;
            if (!document.hidden && !reducedMotion.matches) frame = requestAnimationFrame(draw);
        }
        resize();
        window.addEventListener('resize', resize);
        document.addEventListener('visibilitychange', visibility);
        reducedMotion.addEventListener('change', () => { canvas.hidden = reducedMotion.matches; visibility(); });
        visibility();
    }
}
