const start = new Date(2026, 6, 25, 0, 0, 0);

const pad = n => String(n).padStart(2, '0');

function calendarMonths(a, b) {

    let m =
        (b.getFullYear() - a.getFullYear()) * 12 +
        (b.getMonth() - a.getMonth());

    if (
        b.getDate() < a.getDate() ||
        (
            b.getDate() === a.getDate() &&
            b.getHours() < a.getHours()
        )
    ) {
        m--;
    }

    return Math.max(0, m);
}

function update() {

    const now = new Date();

    const d = Math.max(0, now - start);

    const days = Math.floor(d / 86400000);

    const hours = Math.floor(d / 3600000) % 24;

    const mins = Math.floor(d / 60000) % 60;

    const secs = Math.floor(d / 1000) % 60;

    document.getElementById('days').textContent =
        days.toLocaleString('pt-BR');

    document.getElementById('hours').textContent =
        pad(hours);

    document.getElementById('minutes').textContent =
        pad(mins);

    document.getElementById('seconds').textContent =
        pad(secs);

    const months = calendarMonths(start, now);

    document.getElementById('months').textContent =
        `${months} ${months === 1 ? 'mês' : 'meses'} de história · ${days} dias juntos`;
}

update();

setInterval(update, 1000);

function toggleMusic() {
    const musica = document.getElementById("musica");
    const botao = document.getElementById("musicButton");

    if (musica.paused) {
        musica.play();
        botao.textContent = "♫ Pausar nossa música";
    } else {
        musica.pause();
        botao.textContent = "♡ Tocar nossa música";
    }
}