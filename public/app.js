/* ===== INIT ===== */

async function init() {
	let data;
	try {
		const res = await fetch('/api/content');
		data = await res.json();
	} catch (e) {
		console.error('Could not load content', e);
		return;
	}

	renderHeroStats(data.heroStats || []);
	renderRoster(data.roster || []);
	renderLeaderboard(data.leaderboard || []);
	renderBorrels(data.borrels || []);
	renderRules(data.rules || []);


	initBuzzCounter();
	initKicWall();
	initFoamSplash();
	initHamburger();
}

init();

/* ===== RENDER: HERO STATS ===== */

function renderHeroStats(stats) {
	document.getElementById('heroStrap').innerHTML = stats.map(s => `
    <div class="hero__strap-item">
      <span class="hero__strap-num">${s.num}</span>
      <span class="hero__strap-lbl">${s.lbl.replace(/\n/g, '<br/>')}</span>
    </div>
  `).join('');
}

/* ===== RENDER: ROSTER ===== */

function silhouette(num) {
	return `
    <svg viewBox="0 0 140 170" width="140" height="170" class="card__silhouette">
      <defs>
        <linearGradient id="jersey${num}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0B0B0E"/>
          <stop offset="1" stop-color="#1E1E26"/>
        </linearGradient>
      </defs>
      <path d="M 20 50 L 40 30 L 50 35 L 70 40 L 90 35 L 100 30 L 120 50 L 115 80 L 110 170 L 30 170 L 25 80 Z" fill="url(#jersey${num})" stroke="#0B0B0E" stroke-width="1"/>
      <path d="M 55 30 Q 70 48 85 30" fill="#F5B800" stroke="#0B0B0E" stroke-width="1"/>
      <text x="70" y="120" text-anchor="middle" font-family="Anton" font-size="60" fill="#F5B800" letter-spacing="-2">${num}</text>
      <rect x="25" y="55" width="14" height="6" fill="#F5B800"/>
      <rect x="101" y="55" width="14" height="6" fill="#F5B800"/>
    </svg>
  `;
}

function renderRoster(roster) {
	document.getElementById('rosterGrid').innerHTML = roster.map(p => `
    <article class="card">
      <div class="card__top">
        <span class="card__role">${p.role}</span>
        <span class="card__num">${p.num}</span>
        ${p.photo ? `<img class="card__photo" src="${p.photo}" alt="${p.name}"/>` : silhouette(p.num)}
      </div>
      <div class="card__body">
        <h3 class="card__name">${p.name}</h3>
        <p class="card__alias">"${p.alias}"</p>
        <p class="card__bio">${p.bio}</p>
        <div class="card__stats">
          <div class="card__stat"><span class="card__stat-val">${p.stats.flunks}</span><span class="card__stat-lbl">Flunks YTD</span></div>
          <div class="card__stat"><span class="card__stat-val">${p.stats.bpm}</span><span class="card__stat-lbl">BPM</span></div>
          <div class="card__stat"><span class="card__stat-val">${p.stats.accuracy}</span><span class="card__stat-lbl">Accuracy</span></div>
        </div>
      </div>
    </article>
  `).join('');
}

/* ===== RENDER: LEADERBOARD ===== */

function renderLeaderboard(lb) {
	document.getElementById('boardRows').innerHTML = lb.map((p, i) => `
    <div class="board__row${p.name === 'Sandro Ferrari' ? ' board__row--legend' : ''}">
      <span class="rank">${String(i + 1).padStart(2, '0')}</span>
      <span>
        <span class="athlete-name">${p.name}</span><br/>
        <span class="athlete-alias">${p.alias}</span>
      </span>
      <span class="right big">${p.flunks}</span>
      <span class="right mono acc-col">${p.acc}</span>
      <span class="right mono bpm-col">${p.bpm}</span>
      <span class="form form-col">${p.form.map(f => `<span class="${f}"></span>`).join('')}</span>
    </div>
  `).join('');
}

/* ===== RENDER: BORRELS ===== */

function renderBorrels(borrels) {
	document.getElementById('borrelsList').innerHTML = borrels.map(b => `
    <div class="borrel${b.status === 'sold' ? ' borrel--sold' : ''}">
      <div class="borrel__date">
        <span class="borrel__day">${b.day}</span>
        <span class="borrel__month">${b.month}</span>
      </div>
      <div>
        <h4 class="borrel__name">${b.name}</h4>
        <p class="borrel__desc">${b.desc}</p>
      </div>
      <div class="borrel__meta">
        <strong>${b.time}</strong><br/>${b.loc}
      </div>
      <a class="borrel__cta" href="#">${b.cta}</a>
    </div>
  `).join('');
}



/* ===== RENDER: RULES ===== */

function renderRules(rules) {
	document.getElementById('rulesList').innerHTML = rules.map((r, i) => `
    <li>
      <span class="rules__num">${String(i + 1).padStart(2, '0')}</span>
      <h4>${r.title}</h4>
      <p>${r.text}</p>
    </li>
  `).join('');
}

/* ===== LIVE BUZZ COUNTER ===== */

function initBuzzCounter() {
	const buzzEl = document.getElementById('liveBuzz');
	let buzzCount = 23;
	buzzEl.textContent = buzzCount;
	setInterval(() => {
		if (Math.random() > 0.55) {
			buzzCount += 1;
			buzzEl.textContent = buzzCount;
			buzzEl.style.transform = 'scale(1.25)';
			setTimeout(() => buzzEl.style.transform = 'scale(1)', 180);
		}
	}, 2500);
}

/* ===== "KEEP IT COMING" COUNTER ===== */

function initKicWall() {
	let kicCount = 0;
	const kicCountEl = document.getElementById('kicCount');
	const kicBtn = document.getElementById('kicBtn');
	kicBtn.addEventListener('click', () => {
		kicCount += 1;
		kicCountEl.textContent = kicCount;
		spawnYell('KEEP IT COMING!', kicBtn);
	});
}

function spawnYell(text, anchor) {
	const r = anchor.getBoundingClientRect();
	const el = document.createElement('div');
	el.textContent = text;
	el.style.cssText = `
    position:fixed;left:${r.left + r.width / 2}px;top:${r.top}px;
    transform:translate(-50%,0);font-family:'Anton',sans-serif;font-size:32px;
    letter-spacing:0.04em;color:#0B0B0E;background:#FFF1C2;padding:6px 14px;
    pointer-events:none;z-index:200;animation:yell 1.2s ease-out forwards;
  `;
	document.body.appendChild(el);
	setTimeout(() => el.remove(), 1200);
}

const yellStyle = document.createElement('style');
yellStyle.textContent = `
  @keyframes yell {
    0%   { transform:translate(-50%,0) scale(0.8) rotate(-3deg); opacity:0; }
    20%  { transform:translate(-50%,-30px) scale(1.1) rotate(2deg); opacity:1; }
    100% { transform:translate(-50%,-120px) scale(1) rotate(-2deg); opacity:0; }
  }
`;
document.head.appendChild(yellStyle);

/* ===== FOAM SPLASH ===== */

function initHamburger() {
	const btn = document.getElementById('navHamburger');
	const links = document.querySelector('.nav__links');
	if (!btn || !links) return;
	btn.addEventListener('click', () => {
		const open = links.classList.toggle('open');
		btn.setAttribute('aria-expanded', open);
		btn.textContent = open ? '✕' : '☰';
	});
	links.querySelectorAll('a').forEach(a => {
		a.addEventListener('click', () => {
			links.classList.remove('open');
			btn.setAttribute('aria-expanded', false);
			btn.textContent = '☰';
		});
	});
}

function initFoamSplash() {
	const splashHost = document.getElementById('splashHost');
	document.addEventListener('click', (e) => {
		const s = document.createElement('div');
		s.className = 'splash';
		s.style.left = e.clientX + 'px';
		s.style.top = e.clientY + 'px';
		splashHost.appendChild(s);
		setTimeout(() => s.remove(), 600);
	});
}

/* ===== WHATSAPP WIDGET ===== */
function initWaWidget() {
	const fab = document.getElementById('waFab');
	const card = document.getElementById('waCard');
	const closeBtn = document.getElementById('waClose');
	if (!fab || !card) return;

	function open() {
		card.setAttribute('aria-hidden', 'false');
		fab.setAttribute('aria-expanded', 'true');
	}
	function close() {
		card.setAttribute('aria-hidden', 'true');
		fab.setAttribute('aria-expanded', 'false');
	}

	fab.addEventListener('click', () => {
		card.getAttribute('aria-hidden') === 'true' ? open() : close();
	});
	closeBtn.addEventListener('click', close);

	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && card.getAttribute('aria-hidden') === 'false') close();
	});

	setTimeout(open, 1800);
}

initWaWidget();
