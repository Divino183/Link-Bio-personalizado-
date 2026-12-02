function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString();
  const date = now.toLocaleDateString();
  document.getElementById('clock').textContent = `${time}\n${date}`;
}

setInterval(updateClock, 1000);
updateClock();

/* ---------- Relógio ---------- */
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString();
  const date = now.toLocaleDateString();
  document.getElementById('clock').textContent = `${time}\n${date}`;
}
setInterval(updateClock, 1000);
updateClock();

/* ---------- Array de links ---------- */
const links = [
  {
    name: 'TikTok',
    icon: 'fab fa-tiktok',
    url: 'https://www.tiktok.com/@divino_183'
  },
  {
    name: 'Faça Um Estudo Bíblico',
    icon: 'fab fa-whatsapp',
    url: 'https://matias.novotempo.com/links/estudar.php?id=63813dfd6447a000082467e8'
  },
  {
    name: 'Como tudo começou | Filme',
    icon: 'fab fa-youtube',
    url: 'https://youtu.be/llVU37yjPBQ'
  },
  {
    name: 'A Última Oportunidade | Filme',
    icon: 'fab fa-youtube',
    url: 'https://youtu.be/7PoqDyQOCM4'
  },
  {
    name: 'Uma Garota de Fé | Filme',
    icon: 'fab fa-youtube',
    url: 'https://youtu.be/BhuKIOCgbnY'
  }
];

/* ---------- Renderização ---------- */
const linksContainer = document.querySelector('.links-container');

function renderLinks() {
  const fragment = document.createDocumentFragment();

  links.forEach(({ name, icon, url }) => {
    const a = document.createElement('a');
    a.className = 'link-button';
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';

    const i = document.createElement('i');
    i.className = icon;

    const textBox = document.createElement('span');
    textBox.className = 'link-text';

    const marquee = document.createElement('span');
    marquee.className = 'marquee';

    const item = document.createElement('span');
    item.className = 'marquee-item';
    item.textContent = name;

    // cópia para o loop ficar contínuo
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');

    marquee.append(item, clone);
    textBox.appendChild(marquee);
    a.append(i, textBox);

    fragment.appendChild(a);
  });

  linksContainer.appendChild(fragment);
}

/* ---------- Ativa o scroll só quando o texto não cabe ---------- */
function setupMarquees() {
  document.querySelectorAll('.link-button').forEach((btn) => {
    const textBox = btn.querySelector('.link-text');
    const marquee = btn.querySelector('.marquee');
    const item = marquee.querySelector('.marquee-item');

    // reset
    btn.classList.remove('is-scrolling');
    marquee.style.animationDuration = '';

    const textWidth = item.getBoundingClientRect().width;
    const boxWidth = textBox.clientWidth;

    if (textWidth > boxWidth + 1) {          // +1 evita erro de arredondamento
      const duration = Math.max(6, textWidth / 10); // ~40px por segundo
      marquee.style.animationDuration = `${duration}s`;
      btn.classList.add('is-scrolling');
    }
  });
}

renderLinks();

// espera as fontes/ícones carregarem antes de medir
window.addEventListener('load', () => setTimeout(setupMarquees, 150));

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(setupMarquees, 200);
});

// Theme Switcher
const themeSwitch = document.getElementById('themeSwitch');
const html = document.documentElement;

themeSwitch.addEventListener('click', () => {
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

  html.setAttribute('data-theme', newTheme);
  themeSwitch.textContent = newTheme === 'dark' ? '🌙' : '☀️';

  localStorage.setItem('theme', newTheme);
});

const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
themeSwitch.textContent = savedTheme === 'dark' ? '🌙' : '☀️';