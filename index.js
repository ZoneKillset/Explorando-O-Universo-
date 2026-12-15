/* ==========================================
   FUNDO ESTRELADO ANIMADO
   ========================================== */
const canvas = document.getElementById('canvas-estrelas');
const ctx = canvas.getContext('2d');

function redimensionar() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

redimensionar();
window.addEventListener('resize', redimensionar);

const numEstrelas = 200;
const estrelas = [];
const cores = ['#ffffff', '#00ffee', '#d8b4fe', '#b8ffff'];

for (let i = 0; i < numEstrelas; i++) {
  estrelas.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.8 + 0.5,
    cor: cores[Math.floor(Math.random() * cores.length)],
    velocidade: Math.random() * 0.3 + 0.05,
    opacidade: Math.random(),
    mudancaOpacidade: (Math.random() * 0.02 + 0.005) * (Math.random() < 0.5 ? 1 : -1)
  });
}

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  estrelas.forEach((e) => {
    e.opacidade += e.mudancaOpacidade;
    if (e.opacidade <= 0.2 || e.opacidade >= 1) {
      e.mudancaOpacidade *= -1;
    }

    e.y -= e.velocidade;
    if (e.y < 0) {
      e.y = canvas.height;
      e.x = Math.random() * canvas.width;
    }

    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fillStyle = e.cor;
    ctx.globalAlpha = e.opacidade;
    ctx.shadowBlur = e.r * 3;
    ctx.shadowColor = e.cor;
    ctx.fill();
  });

  ctx.globalAlpha = 1;
  requestAnimationFrame(animar);
}

animar();

/* ==========================================
   NAVEGAÇÃO POR ABAS E ATALHOS
   ========================================== */
const botoesAba = document.querySelectorAll('.aba-btn');
const secoesAba = document.querySelectorAll('.conteudo-aba');
const linksAtalho = document.querySelectorAll('[data-ir-aba]');

function abrirAba(nomeAba, idAlvo = null) {
  botoesAba.forEach((btn) => {
    btn.classList.toggle('ativa', btn.dataset.aba === nomeAba);
  });

  secoesAba.forEach((secao) => {
    secao.classList.toggle('ativa', secao.id === `aba-${nomeAba}`);
  });

  if (nomeAba === 'estrelas') {
    desenharTresMarias();
  }

  if (idAlvo) {
    const elementoAlvo = document.querySelector(idAlvo);
    if (elementoAlvo) {
      setTimeout(() => {
        elementoAlvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

botoesAba.forEach((btn) => {
  btn.addEventListener('click', () => {
    abrirAba(btn.dataset.aba);
  });
});

linksAtalho.forEach((link) => {
  link.addEventListener('click', (evento) => {
    evento.preventDefault();
    const abaDestino = link.dataset.irAba;
    const alvoId = link.getAttribute('href');
    abrirAba(abaDestino, alvoId);
  });
});

/* ==========================================
   ESQUEMA ILUSTRATIVO DAS TRÊS MARIAS
   ========================================== */
function desenharTresMarias() {
  const canvasMarias = document.getElementById('canvas-tres-marias');
  if (!canvasMarias) return;

  const ctxMarias = canvasMarias.getContext('2d');
  const w = canvasMarias.width;
  const h = canvasMarias.height;

  ctxMarias.clearRect(0, 0, w, h);

  // Fundo sutil
  ctxMarias.fillStyle = 'rgba(8, 12, 28, 0.8)';
  ctxMarias.fillRect(0, 0, w, h);

  // Estrelas de fundo decorativas
  for (let i = 0; i < 35; i++) {
    const sx = ((i * 73) % w);
    const sy = ((i * 41) % h);
    ctxMarias.beginPath();
    ctxMarias.arc(sx, sy, (i % 2) + 0.7, 0, Math.PI * 2);
    ctxMarias.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctxMarias.fill();
  }

  const estrelasMarias = [
    { nome: 'Mintaka', x: w * 0.25, y: h * 0.62, r: 7 },
    { nome: 'Alnilam', x: w * 0.50, y: h * 0.48, r: 8.5 },
    { nome: 'Alnitak', x: w * 0.75, y: h * 0.34, r: 7.5 }
  ];

  // Linha pontilhada de alinhamento
  ctxMarias.save();
  ctxMarias.setLineDash([5, 5]);
  ctxMarias.strokeStyle = 'rgba(0, 255, 238, 0.4)';
  ctxMarias.lineWidth = 1.5;
  ctxMarias.beginPath();
  ctxMarias.moveTo(estrelasMarias[0].x, estrelasMarias[0].y);
  ctxMarias.lineTo(estrelasMarias[1].x, estrelasMarias[1].y);
  ctxMarias.lineTo(estrelasMarias[2].x, estrelasMarias[2].y);
  ctxMarias.stroke();
  ctxMarias.restore();

  // Desenha as três estrelas e rótulos
  estrelasMarias.forEach((est) => {
    const grad = ctxMarias.createRadialGradient(est.x, est.y, 1, est.x, est.y, est.r * 3.2);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.35, '#00ffee');
    grad.addColorStop(1, 'rgba(0, 255, 238, 0)');

    ctxMarias.beginPath();
    ctxMarias.arc(est.x, est.y, est.r * 3.2, 0, Math.PI * 2);
    ctxMarias.fillStyle = grad;
    ctxMarias.fill();

    ctxMarias.beginPath();
    ctxMarias.arc(est.x, est.y, est.r * 0.55, 0, Math.PI * 2);
    ctxMarias.fillStyle = '#ffffff';
    ctxMarias.fill();

    ctxMarias.font = '600 13px system-ui, sans-serif';
    ctxMarias.fillStyle = '#d8b4fe';
    ctxMarias.textAlign = 'center';
    ctxMarias.fillText(est.nome, est.x, est.y + est.r * 2.6 + 12);
  });
}

/* ==========================================
   BOTÃO VOLTAR AO TOPO
   ========================================== */
const btnTopo = document.getElementById('btn-topo');

window.addEventListener('scroll', () => {
  btnTopo.style.display = window.scrollY > 300 ? 'block' : 'none';
});

btnTopo.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
