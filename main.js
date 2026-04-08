// ─── AULA 1 ──────────────────────────────────────────────────────────────────

function runFila() {
  const fila = ["Ana", "Bruno", "Carlos", "Diana", "Eduardo", "Fernanda", "Gabriel", "Helena"];
  const out = document.getElementById('filaOut');
  out.textContent = '';
  let i = 0;

  function step() {
    if (i >= fila.length) {
      out.textContent += '\n✓ Todos foram chamados!';
      return;
    }
    out.textContent += 'Senha ' + i + ' → ' + fila[i] + ' — Chamado!\n';
    i++;
    setTimeout(step, 500);
  }

  step();
}

// ─── AULA 2 ──────────────────────────────────────────────────────────────────

function runSorteioCom() {
  const out = document.getElementById('sorteioOut');
  out.textContent = '';
  let sorted = [], reps = 0;

  function step() {
    if (sorted.length >= 10) {
      out.textContent += '\n⚠️  Repetições: ' + reps + ' (pessoas chamadas de novo à toa!)\n';
      out.textContent += 'Sorteados: [' + sorted.join(', ') + ']\n';
      return;
    }
    const n = Math.floor(Math.random() * 10) + 1;
    if (sorted.includes(n)) {
      reps++;
      out.textContent += 'Bilhete ' + n + ' → JA FOI CHAMADO! (repetição #' + reps + ')\n';
    } else {
      sorted.push(n);
      out.textContent += 'Bilhete ' + n + ' → Sorteado! (' + sorted.length + '/10)\n';
    }
    setTimeout(step, 120);
  }

  step();
}

function runSorteioSem() {
  const out = document.getElementById('sorteioOut');
  const all = Array.from({ length: 20 }, (_, i) => i + 1);
  out.textContent = 'Bilhetes: [' + all.join(', ') + ']\n';

  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }

  const chosen = all.slice(0, 10);
  setTimeout(() => {
    out.textContent += 'Embaralhados: [' + all.join(', ') + ']\n\n';
    out.textContent += '✓ Sorteados (sem repetição): [' + chosen.join(', ') + ']\n';
    out.textContent += '🎉 10 únicos, zero repetição!';
  }, 400);
}

function clearOut(id) {
  document.getElementById(id).textContent = '';
}

// ─── AULA 3 — BUBBLE SORT (animação) ─────────────────────────────────────────

const nums = [
  { name: '5', value: 5 },
  { name: '3', value: 3 },
  { name: '2', value: 2 },
  { name: '4', value: 4 },
  { name: '1', value: 1 },
];

let sortSteps = [], sortCur = 0, sortPlaying = false, sortTimer = null;

function buildSortSteps() {
  let a = nums.map(c => ({ ...c }));

  sortSteps = [{
    arr: a.map(c => ({ ...c })),
    type: 'start',
    msg: 'Lista fora de ordem — vamos ordenar!',
    cmp: '—', rd: '—', sorted: []
  }];

  let sorted = [];

  for (let r = 0; r < a.length; r++) {
    for (let i = 0; i < a.length - 1 - r; i++) {
      const n1 = a[i].name, n2 = a[i + 1].name;

      sortSteps.push({
        arr: a.map(c => ({ ...c })),
        type: 'compare', i, j: i + 1, rd: r,
        msg: n1 + ' > ' + n2 + '?',
        cmp: n1 + ' vs ' + n2,
        sorted: [...sorted]
      });

      if (a[i].value > a[i + 1].value) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        sortSteps.push({
          arr: a.map(c => ({ ...c })),
          type: 'swap', i, j: i + 1, rd: r,
          msg: 'Troca! ' + a[i + 1].name + ' ↔ ' + a[i].name,
          cmp: a[i + 1].name + ' <-> ' + a[i].name,
          sorted: [...sorted]
        });
      } else {
        sortSteps.push({
          arr: a.map(c => ({ ...c })),
          type: 'noswap', i, j: i + 1, rd: r,
          msg: 'Sem troca — já está na ordem certa',
          cmp: '—',
          sorted: [...sorted]
        });
      }
    }
    sorted.push(a.length - 1 - r);
  }

  sortSteps.push({
    arr: a.map(c => ({ ...c })),
    type: 'done',
    msg: 'Lista ordenada! [1, 2, 3, 4, 5]',
    cmp: '—', rd: '—', sorted: [0, 1, 2, 3, 4]
  });
}

function renderSort(idx) {
  const s = sortSteps[idx];
  const arena = document.getElementById('sortArena');
  arena.innerHTML = '';

  const mx = Math.max(...s.arr.map(c => c.value));

  s.arr.forEach((item, k) => {
    let state = 'default';
    if (s.sorted && s.sorted.includes(k)) state = 'sorted';
    if (s.type === 'compare' && (k === s.i || k === s.j)) state = 'compare';
    if (s.type === 'swap'    && (k === s.i || k === s.j)) state = 'swap';
    if (s.type === 'done') state = 'sorted';

    const height = 80 + (item.value / mx) * 180;
    const col = document.createElement('div');
    col.className = 'sort-col';
    col.innerHTML =
      '<div class="sort-bar s-' + state + '" style="height:' + height + 'px">' +
        '<span class="sort-bar-name" style="font-size:2rem;font-weight:700">' + item.name + '</span>' +
      '</div>' +
      '<span class="sort-idx">i=' + k + '</span>';
    arena.appendChild(col);
  });

  const dotColors = {
    start: 'var(--text3)', compare: 'var(--blue)',
    swap: 'var(--red)', noswap: 'var(--text3)', done: 'var(--green)'
  };

  document.getElementById('sLogDot').style.background = dotColors[s.type] || 'var(--text3)';
  document.getElementById('sLog').textContent = s.msg;
  document.getElementById('sRd').textContent = (s.rd !== '—' && s.rd !== undefined) ? s.rd : '—';
  document.getElementById('sCmp').textContent = s.cmp || '—';
  document.getElementById('sSwaps').textContent = sortSteps.slice(0, idx + 1).filter(x => x.type === 'swap').length;
  document.getElementById('sStep').textContent = idx + ' / ' + (sortSteps.length - 1);
  document.getElementById('sPrev').disabled = idx === 0;
  document.getElementById('sNext').disabled = idx === sortSteps.length - 1;

  if (idx === sortSteps.length - 1 && sortPlaying) sortStopPlay();
}

function sortNext() { if (sortCur < sortSteps.length - 1) { sortCur++; renderSort(sortCur); } }
function sortPrev() { if (sortCur > 0) { sortCur--; renderSort(sortCur); } }

function sortStartPlay() {
  sortPlaying = true;
  document.getElementById('sPlay').textContent = 'Pausar';
  sortTick();
}

function sortStopPlay() {
  sortPlaying = false;
  clearTimeout(sortTimer);
  document.getElementById('sPlay').textContent = 'Reproduzir';
}

function sortTick() {
  if (!sortPlaying) return;
  if (sortCur >= sortSteps.length - 1) { sortStopPlay(); return; }
  sortNext();
  sortTimer = setTimeout(sortTick, parseInt(document.getElementById('sSpeed').value));
}

function sortTogglePlay() {
  if (sortPlaying) sortStopPlay(); else sortStartPlay();
}

function sortReset() {
  sortStopPlay();
  sortCur = 0;
  renderSort(0);
}

// Init
buildSortSteps();
renderSort(0);

// ─── DESAFIO — AULA 5 ────────────────────────────────────────────────────────

function runBaralho() {
  const out = document.getElementById('baralhoOut');
  out.textContent = '';
  const base = Array.from({ length: 10 }, (_, i) => i + 1);
  out.textContent += 'range(1, 11)  →  [' + base.join(', ') + ']\n';
  setTimeout(() => {
    const baralho = [...base, ...base];
    out.textContent += '\n× 2           →  [' + baralho.join(', ') + ']\n';
    setTimeout(() => {
      out.textContent += '\nlen(baralho)  =  ' + baralho.length + '  ✓  20 cartas!';
    }, 500);
  }, 600);
}

// ─── DESAFIO — AULA 6 ────────────────────────────────────────────────────────

function runEmbaralhar() {
  const out = document.getElementById('embaralharOut');
  const deck = [];
  for (let i = 1; i <= 10; i++) deck.push(i, i);
  out.textContent = 'Antes:   [' + deck.join(', ') + ']\n';
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  setTimeout(() => {
    out.textContent += '\nDepois:  [' + deck.join(', ') + ']\n';
    out.textContent += '\n🔀 random.shuffle() embaralhou no lugar!';
  }, 500);
}

// ─── DESAFIO — AULA 7 ────────────────────────────────────────────────────────

window.gameHand1 = [];
window.gameHand2 = [];

function resetDeal() {
  const stage = document.getElementById('dealStage');
  stage.querySelectorAll('.deal-card-fly').forEach(e => e.remove());
  document.getElementById('dealDeckCount').textContent = '20';
  document.getElementById('dealP1Count').textContent = '0';
  document.getElementById('dealP2Count').textContent = '0';
  document.getElementById('dealOut').textContent = '';
  document.getElementById('btnDistribuir').disabled = false;
  window.gameHand1 = [];
  window.gameHand2 = [];
}

function runDistribuir() {
  const btn = document.getElementById('btnDistribuir');
  btn.disabled = true;

  const deck = [];
  for (let i = 1; i <= 10; i++) deck.push(i, i);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  window.gameHand1 = [];
  window.gameHand2 = [];

  const stage = document.getElementById('dealStage');
  stage.querySelectorAll('.deal-card-fly').forEach(e => e.remove());
  const deckCountEl = document.getElementById('dealDeckCount');
  const p1CountEl  = document.getElementById('dealP1Count');
  const p2CountEl  = document.getElementById('dealP2Count');
  const dealOut    = document.getElementById('dealOut');
  deckCountEl.textContent = '20';
  p1CountEl.textContent   = '0';
  p2CountEl.textContent   = '0';
  dealOut.textContent     = '';

  const stageRect = stage.getBoundingClientRect();
  const deckRect  = document.getElementById('dealDeckEl').getBoundingClientRect();
  const p1Rect    = document.getElementById('dealP1Pile').getBoundingClientRect();
  const p2Rect    = document.getElementById('dealP2Pile').getBoundingClientRect();

  const CW = 50, CH = 70;
  const startL = deckRect.left - stageRect.left + deckRect.width  / 2 - CW / 2;
  const startT = deckRect.top  - stageRect.top  + deckRect.height / 2 - CH / 2;
  const p1CX   = p1Rect.left   - stageRect.left + p1Rect.width   / 2 - CW / 2;
  const p1CY   = p1Rect.top    - stageRect.top  + p1Rect.height  / 2 - CH / 2;
  const p2CX   = p2Rect.left   - stageRect.left + p2Rect.width   / 2 - CW / 2;
  const p2CY   = p2Rect.top    - stageRect.top  + p2Rect.height  / 2 - CH / 2;

  deck.forEach((val, idx) => {
    const isP1     = idx % 2 === 0;
    const stackIdx = Math.floor(idx / 2);
    if (isP1) window.gameHand1.push(val);
    else      window.gameHand2.push(val);

    setTimeout(() => {
      deckCountEl.textContent = Math.max(0, 20 - idx - 1);

      const card = document.createElement('div');
      card.className = 'deal-card-fly';
      card.style.width  = CW + 'px';
      card.style.height = CH + 'px';
      card.style.left   = startL + 'px';
      card.style.top    = startT + 'px';
      stage.appendChild(card);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const off = stackIdx * 2;
          if (isP1) {
            card.style.left = (p1CX - off) + 'px';
            card.style.top  = (p1CY - off) + 'px';
            p1CountEl.textContent = stackIdx + 1;
          } else {
            card.style.left = (p2CX + off) + 'px';
            card.style.top  = (p2CY - off) + 'px';
            p2CountEl.textContent = stackIdx + 1;
          }
        });
      });

      if (idx === 19) {
        setTimeout(() => {
          dealOut.textContent  = 'Jogador 1: [' + window.gameHand1.join(', ') + ']\n';
          dealOut.textContent += 'Jogador 2: [' + window.gameHand2.join(', ') + ']\n';
          dealOut.textContent += '\n✓ Distribuição concluída! Prontos para jogar.';
          btn.disabled = false;
        }, 800);
      }
    }, idx * 720);
  });
}

// ─── DESAFIO — AULA 8 ────────────────────────────────────────────────────────

function runJogo() {
  const btn = document.getElementById('btnJogar');
  btn.disabled = true;

  const deck = [];
  for (let i = 1; i <= 10; i++) deck.push(i, i);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  const h1 = deck.filter((_, i) => i % 2 === 0);
  const h2 = deck.filter((_, i) => i % 2 === 1);

  let score1 = 0, score2 = 0;
  const out = document.getElementById('jogoOut');
  const s1El = document.getElementById('gameScore1');
  const s2El = document.getElementById('gameScore2');
  out.textContent = '';
  s1El.textContent = '0';
  s2El.textContent = '0';

  function playRound(round) {
    if (round > 10) {
      setTimeout(() => {
        out.textContent += '\n' + '─'.repeat(36) + '\n';
        out.textContent += 'PLACAR FINAL  →  J1 ' + score1 + ' × ' + score2 + ' J2\n\n';
        if (score1 > score2)      out.textContent += '🏆 Jogador 1 venceu!';
        else if (score2 > score1) out.textContent += '🏆 Jogador 2 venceu!';
        else                      out.textContent += '🤝 Empate!';
        out.scrollTop = out.scrollHeight;
        btn.disabled = false;
      }, 400);
      return;
    }

    const delay = round === 1 ? 0 : 550;
    setTimeout(() => {
      const c1 = h1.shift();
      const c2 = h2.shift();
      let result;
      if      (c1 > c2) { score1++; result = '→ J1 ganha (+1)'; }
      else if (c2 > c1) { score2++; result = '→ J2 ganha (+1)'; }
      else               result = '→ Empate';

      s1El.textContent = score1;
      s2El.textContent = score2;

      const pad = n => String(n).padStart(2, ' ');
      out.textContent += 'Rodada ' + pad(round) + ':  J1 [' + c1 + ']  vs  J2 [' + c2 + ']   ' + result + '\n';
      out.scrollTop = out.scrollHeight;

      playRound(round + 1);
    }, delay);
  }

  out.textContent = 'Distribuindo e embaralhando...\n\n';
  setTimeout(() => playRound(1), 500);
}

// ─── AULA 4 ──────────────────────────────────────────────────────────────────

function runBubbleCode() {
  const out = document.getElementById('codeOut');
  out.textContent = '';
  let nums = [5, 3, 2, 4, 1];
  out.textContent += 'Inicial: [' + nums.join(', ') + ']\n\n';

  let steps = [], swapCount = 0;

  for (let r = 0; r < nums.length; r++) {
    for (let i = 0; i < nums.length - 1 - r; i++) {
      if (nums[i] > nums[i + 1]) {
        [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];
        swapCount++;
        steps.push('Troca #' + swapCount + ': [' + nums.join(', ') + ']');
      }
    }
  }

  let i = 0;
  function show() {
    if (i >= steps.length) {
      out.textContent += '\n✓ Ordenado em ' + swapCount + ' trocas!\n';
      out.textContent += 'Final: [' + nums.join(', ') + ']';
      return;
    }
    out.textContent += steps[i] + '\n';
    i++;
    setTimeout(show, 500);
  }

  show();
}
