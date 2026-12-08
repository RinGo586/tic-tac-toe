(() => {
  'use strict';

  const MIN_SIZE = 3;
  const MAX_SIZE = 10;
  const MAX_PARTICIPANTS = 4;
  const BOT_DELAY = 420;

  const STORAGE = {
    size: 'tictactoe.size',
    line: 'tictactoe.line',
    humans: 'tictactoe.humans',
    bots: 'tictactoe.bots',
    symbols: 'tictactoe.symbols'
  };

  const SYMBOLS = [
    {
      id: 'x',
      name: 'Крестик',
      color: '#3ce8c8',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M27 27 73 73"/><path d="M73 27 27 73"/></svg>'
    },
    {
      id: 'o',
      name: 'Нолик',
      color: '#ff8095',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="10" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="29"/></svg>'
    },
    {
      id: 'triangle',
      name: 'Треугольник',
      color: '#ffc857',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="9" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M50 19 82 77H18Z"/></svg>'
    },
    {
      id: 'square',
      name: 'Квадрат',
      color: '#8fa8ff',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="9" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="22" y="22" width="56" height="56" rx="8"/></svg>'
    },
    {
      id: 'dot',
      name: 'Точка',
      color: '#d18bff',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="15" fill="currentColor" stroke="none"/></svg>'
    },
    {
      id: 'bar-v',
      name: 'Палочка |',
      color: '#62d0ff',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true" focusable="false"><rect x="42" y="17" width="16" height="66" rx="8" fill="currentColor" stroke="none"/></svg>'
    },
    {
      id: 'bar-h',
      name: 'Палочка —',
      color: '#ff9f5a',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true" focusable="false"><rect x="17" y="42" width="66" height="16" rx="8" fill="currentColor" stroke="none"/></svg>'
    },
    {
      id: 'tao',
      name: 'Даосизм',
      color: '#7fe0b0',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="30"/><path d="M50 20a15 15 0 0 1 0 30 15 15 0 0 0 0 30"/><circle cx="50" cy="35" r="3.4" fill="currentColor" stroke="none"/><circle cx="50" cy="65" r="3.4"/></svg>'
    },
    {
      id: 'orthodox',
      name: 'Православие',
      color: '#e6c46a',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M50 14v72"/><path d="M31 30h38"/><path d="M39 44h22"/><path d="M36 73l28-9"/></svg>'
    },
    {
      id: 'islam',
      name: 'Ислам',
      color: '#7fd3a8',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="M50 18a32 32 0 1 0 0 64 32 32 0 0 0 0-64Zm12 6a26 26 0 1 1 0 52 26 26 0 0 1 0-52Z" fill="currentColor" stroke="none"/><path d="m70 32 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.4 6.3-.9Z" fill="currentColor" stroke="none"/></svg>'
    },
    {
      id: 'catholic',
      name: 'Католицизм',
      color: '#c9a7ff',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M50 14v72"/><path d="M32 34h36"/></svg>'
    },
    {
      id: 'protestant',
      name: 'Протестантизм',
      color: '#9ecbff',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M50 16v68"/><path d="M32 34h36"/><circle cx="50" cy="16" r="4"/><circle cx="32" cy="34" r="4"/><circle cx="68" cy="34" r="4"/><circle cx="50" cy="84" r="4"/></svg>'
    },
    {
      id: 'tengri',
      name: 'Тенгрианство',
      color: '#ffd28a',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="15"/><path d="M50 13v12M50 75v12M13 50h12M75 50h12M24 24l8 8M68 68l8 8M76 24l-8 8M32 68l-8 8"/></svg>'
    },
    {
      id: 'confucian',
      name: 'Конфуцианство',
      color: '#f2a6a6',
      svg: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true" focusable="false"><text x="50" y="74" text-anchor="middle" font-size="64" font-family="\'Noto Serif SC\', \'Songti SC\', \'SimSun\', serif" fill="currentColor" stroke="none">仁</text></svg>'
    }
  ];

  const SYMBOL_BY_ID = new Map(SYMBOLS.map((symbol) => [symbol.id, symbol]));

  const els = {
    board: document.getElementById('board'),
    sizeOptions: document.getElementById('sizeOptions'),
    winOptions: document.getElementById('winOptions'),
    playerOptions: document.getElementById('playerOptions'),
    botOptions: document.getElementById('botOptions'),
    symbolsBody: document.getElementById('symbolsBody'),
    symbolsPreview: document.getElementById('symbolsPreview'),
    scoreboard: document.getElementById('scoreboard'),
    status: document.getElementById('status'),
    undo: document.getElementById('undo'),
    newGame: document.getElementById('newGame'),
    resetScore: document.getElementById('resetScore'),
    rule: document.getElementById('rule')
  };

  const state = {
    size: MIN_SIZE,
    winLength: 3,
    humans: 2,
    bots: 0,
    seats: [],
    board: [],
    turn: 0,
    moves: [],
    over: false,
    winner: null,
    scores: [],
    draws: 0,
    segments: [],
    segmentCounts: [],
    botTimer: null
  };

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function symbolInfo(id) {
    return SYMBOL_BY_ID.get(id) || SYMBOLS[0];
  }

  function labelForSeat(seat) {
    return seat < state.humans
      ? `Игрок ${seat + 1}`
      : `Бот ${seat - state.humans + 1}`;
  }

  function currentSymbol() {
    return state.seats[state.turn].symbol;
  }

  function isBotTurn() {
    return !state.over && Boolean(state.seats[state.turn]?.bot);
  }

  function minSize() {
    return Math.min(MAX_SIZE, state.seats.length + 1);
  }

  function makeSeats(humans, bots, preferred) {
    const total = humans + bots;
    const used = new Set();
    const seats = [];

    for (let i = 0; i < total; i += 1) {
      let id = preferred?.[i];

      if (!id || !SYMBOL_BY_ID.has(id) || used.has(id)) {
        id = SYMBOLS.find((symbol) => !used.has(symbol.id)).id;
      }

      used.add(id);
      seats.push({ symbol: id, bot: i >= humans });
    }

    return seats;
  }

  function loadSettings() {
    const settings = {
      size: MIN_SIZE,
      line: 3,
      humans: 2,
      bots: 0,
      symbols: null
    };

    try {
      const size = Number(localStorage.getItem(STORAGE.size));
      if (Number.isInteger(size) && size >= MIN_SIZE && size <= MAX_SIZE) {
        settings.size = size;
      }

      const humans = Number(localStorage.getItem(STORAGE.humans));
      if (Number.isInteger(humans) && humans >= 1 && humans <= MAX_PARTICIPANTS) {
        settings.humans = humans;
      }

      const bots = Number(localStorage.getItem(STORAGE.bots));
      if (Number.isInteger(bots) && bots >= 0 && bots < MAX_PARTICIPANTS) {
        settings.bots = bots;
      }

      const line = Number(localStorage.getItem(STORAGE.line));
      if (line === 3 || line === 4) {
        settings.line = line;
      }

      const rawSymbols = localStorage.getItem(STORAGE.symbols);
      if (rawSymbols) {
        const parsed = JSON.parse(rawSymbols);
        if (Array.isArray(parsed)) {
          settings.symbols = parsed;
        }
      }
    } catch {}

    settings.bots = Math.min(settings.bots, MAX_PARTICIPANTS - settings.humans);

    if (settings.humans + settings.bots < 2) {
      if (settings.humans === 1) {
        settings.bots = 1;
      } else {
        settings.humans = 2;
      }
    }

    const min = Math.min(MAX_SIZE, settings.humans + settings.bots + 1);
    if (settings.size < min) {
      settings.size = min;
    }

    if (settings.size < 4 || settings.line !== 4) {
      settings.line = 3;
    }

    return settings;
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE.size, String(state.size));
      localStorage.setItem(STORAGE.line, String(state.winLength));
      localStorage.setItem(STORAGE.humans, String(state.humans));
      localStorage.setItem(STORAGE.bots, String(state.bots));
      localStorage.setItem(STORAGE.symbols, JSON.stringify(state.seats.map((seat) => seat.symbol)));
    } catch {}
  }

  function labelFor(index, symbolId) {
    const row = Math.floor(index / state.size) + 1;
    const col = (index % state.size) + 1;
    const content = symbolId ? symbolInfo(symbolId).name : 'пусто';
    return `Клетка ${row}, ${col}: ${content}`;
  }

  function createSegments(n, k) {
    const segments = [];

    for (let row = 0; row < n; row += 1) {
      for (let col = 0; col + k <= n; col += 1) {
        const segment = [];
        for (let i = 0; i < k; i += 1) {
          segment.push(row * n + col + i);
        }
        segments.push(segment);
      }
    }

    for (let col = 0; col < n; col += 1) {
      for (let row = 0; row + k <= n; row += 1) {
        const segment = [];
        for (let i = 0; i < k; i += 1) {
          segment.push((row + i) * n + col);
        }
        segments.push(segment);
      }
    }

    for (let row = 0; row + k <= n; row += 1) {
      for (let col = 0; col + k <= n; col += 1) {
        const segment = [];
        for (let i = 0; i < k; i += 1) {
          segment.push((row + i) * n + col + i);
        }
        segments.push(segment);
      }
    }

    for (let row = 0; row + k <= n; row += 1) {
      for (let col = k - 1; col < n; col += 1) {
        const segment = [];
        for (let i = 0; i < k; i += 1) {
          segment.push((row + i) * n + col - i);
        }
        segments.push(segment);
      }
    }

    return segments;
  }

  function buildBoard() {
    const n = state.size;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < n * n; i += 1) {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'cell';
      cell.dataset.index = String(i);
      cell.tabIndex = i === 0 ? 0 : -1;
      cell.setAttribute('aria-label', labelFor(i, null));

      const ghost = document.createElement('span');
      ghost.className = 'ghost';
      ghost.setAttribute('aria-hidden', 'true');
      cell.appendChild(ghost);

      fragment.appendChild(cell);
    }

    els.board.replaceChildren(fragment);
    els.board.style.setProperty('--n', String(n));
    els.board.classList.remove('is-over');
    els.board.classList.remove('is-locked');
    els.board.setAttribute('aria-label', `Игровое поле ${n} на ${n}`);
  }

  function syncGhosts() {
    const info = symbolInfo(currentSymbol());

    for (const cell of els.board.children) {
      if (cell.classList.contains('taken')) {
        continue;
      }
      cell.dataset.ghost = info.id;
      cell.style.color = info.color;
      cell.firstElementChild.innerHTML = info.svg;
    }
  }

  function setRoving(cell) {
    for (const item of els.board.children) {
      item.tabIndex = item === cell ? 0 : -1;
    }
  }

  function paintMark(index, symbolId) {
    const info = symbolInfo(symbolId);
    const cell = els.board.children[index];
    cell.classList.add('taken');
    cell.dataset.mark = symbolId;
    cell.style.color = info.color;
    delete cell.dataset.ghost;
    setRoving(cell);
    cell.setAttribute('aria-disabled', 'true');
    cell.setAttribute('aria-label', labelFor(index, symbolId));

    const ghost = cell.querySelector('.ghost');
    ghost.innerHTML = '';

    const marker = document.createElement('span');
    marker.className = 'mark';
    marker.innerHTML = info.svg;
    cell.appendChild(marker);
  }

  function clearCell(index) {
    const cell = els.board.children[index];
    cell.classList.remove('taken');
    cell.style.removeProperty('color');
    delete cell.dataset.mark;
    delete cell.dataset.ghost;
    cell.removeAttribute('aria-disabled');
    cell.setAttribute('aria-label', labelFor(index, null));

    const marker = cell.querySelector('.mark');
    if (marker) {
      marker.remove();
    }

    const ghost = cell.querySelector('.ghost');
    if (ghost) {
      ghost.innerHTML = '';
    }

    setRoving(cell);
  }

  function findLine(index, mark) {
    const n = state.size;
    const need = state.winLength;
    const row = Math.floor(index / n);
    const col = index % n;
    const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];

    for (const [dr, dc] of directions) {
      const line = [index];

      for (const step of [1, -1]) {
        let r = row + dr * step;
        let c = col + dc * step;

        while (r >= 0 && r < n && c >= 0 && c < n) {
          const i = r * n + c;
          if (state.board[i] !== mark) {
            break;
          }
          if (step === 1) {
            line.push(i);
          } else {
            line.unshift(i);
          }
          r += dr * step;
          c += dc * step;
        }
      }

      if (line.length >= need) {
        return line;
      }
    }

    return null;
  }

  function remainingTurns(seat) {
    const empty = state.size * state.size - state.moves.length;
    const offset = (seat - state.turn + state.seats.length) % state.seats.length;

    if (empty <= offset) {
      return 0;
    }

    return Math.floor((empty - 1 - offset) / state.seats.length) + 1;
  }

  function canStillWin(seat) {
    const turns = remainingTurns(seat);
    if (turns === 0) {
      return false;
    }

    const symbolId = state.seats[seat].symbol;

    for (const segment of state.segments) {
      let empties = 0;
      let blocked = false;

      for (const i of segment) {
        const mark = state.board[i];
        if (!mark) {
          empties += 1;
        } else if (mark !== symbolId) {
          blocked = true;
          break;
        }
      }

      if (!blocked && empties > 0 && empties <= turns) {
        return true;
      }
    }

    return false;
  }

  function hasWinningChance() {
    return state.seats.some((seat, index) => canStillWin(index));
  }

  function setStatus(text, tone, color) {
    els.status.textContent = text;
    els.status.dataset.tone = tone || '';

    if (color) {
      els.status.style.setProperty('--status-color', color);
    } else {
      els.status.style.removeProperty('--status-color');
    }
  }

  function renderStatus() {
    if (state.over) {
      if (state.winner === 'D') {
        const full = state.moves.length === state.size * state.size;
        setStatus(full ? 'Ничья — поле заполнено' : 'Ничья — шансов на победу не осталось', 'draw');
      } else {
        const info = symbolInfo(state.seats[state.winner].symbol);
        setStatus(`Победил ${labelForSeat(state.winner)}!`, 'player', info.color);
      }
      return;
    }

    const info = symbolInfo(currentSymbol());

    if (isBotTurn()) {
      setStatus(`${labelForSeat(state.turn)} думает…`, 'player', info.color);
    } else {
      setStatus(`Ход: ${labelForSeat(state.turn)}`, 'player', info.color);
    }
  }

  function buildScoreboard() {
    const fragment = document.createDocumentFragment();

    state.seats.forEach((seat, index) => {
      const info = symbolInfo(seat.symbol);
      const card = document.createElement('article');
      card.className = 'score';
      card.dataset.seat = String(index);
      card.style.setProperty('--player-color', info.color);

      const mark = document.createElement('span');
      mark.className = 'score__mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.innerHTML = info.svg;

      const meta = document.createElement('span');
      meta.className = 'score__meta';

      const name = document.createElement('span');
      name.className = 'score__name';
      name.textContent = labelForSeat(index);

      const value = document.createElement('span');
      value.className = 'score__value';
      value.textContent = '0';

      meta.append(name, value);
      card.append(mark, meta);
      fragment.appendChild(card);
    });

    const draw = document.createElement('article');
    draw.className = 'score';
    draw.dataset.draw = 'true';
    draw.style.setProperty('--player-color', 'var(--draw)');

    const drawMark = document.createElement('span');
    drawMark.className = 'score__mark';
    drawMark.setAttribute('aria-hidden', 'true');
    drawMark.textContent = '—';

    const drawMeta = document.createElement('span');
    drawMeta.className = 'score__meta';

    const drawName = document.createElement('span');
    drawName.className = 'score__name';
    drawName.textContent = 'Ничьи';

    const drawValue = document.createElement('span');
    drawValue.className = 'score__value';
    drawValue.textContent = '0';

    drawMeta.append(drawName, drawValue);
    draw.append(drawMark, drawMeta);
    fragment.appendChild(draw);

    els.scoreboard.replaceChildren(fragment);
  }

  function renderSymbolsPreview() {
    const fragment = document.createDocumentFragment();

    for (const seat of state.seats) {
      const info = symbolInfo(seat.symbol);
      const wrap = document.createElement('span');
      wrap.style.color = info.color;
      wrap.innerHTML = info.svg;
      fragment.appendChild(wrap);
    }

    els.symbolsPreview.replaceChildren(fragment);
  }

  function buildSymbolsPanel() {
    const fragment = document.createDocumentFragment();

    state.seats.forEach((seat, index) => {
      const info = symbolInfo(seat.symbol);
      const row = document.createElement('div');
      row.className = 'symbol-row';
      row.dataset.seat = String(index);

      const badge = document.createElement('span');
      badge.className = 'symbol-row__badge';
      badge.style.setProperty('--player-color', info.color);
      badge.setAttribute('aria-hidden', 'true');
      badge.innerHTML = info.svg;

      const meta = document.createElement('span');
      meta.className = 'symbol-row__meta';

      const name = document.createElement('span');
      name.className = 'symbol-row__name';
      name.textContent = labelForSeat(index);

      const role = document.createElement('span');
      role.className = 'symbol-row__role';
      role.textContent = seat.bot ? 'бот' : 'человек';

      meta.append(name, role);

      const select = document.createElement('select');
      select.className = 'symbol-row__select';
      select.dataset.seat = String(index);
      select.setAttribute('aria-label', `Символ: ${labelForSeat(index)}`);

      for (const symbol of SYMBOLS) {
        const option = document.createElement('option');
        option.value = symbol.id;
        option.textContent = symbol.name;
        select.appendChild(option);
      }

      select.value = seat.symbol;
      select.addEventListener('change', onSymbolChange);

      row.append(badge, meta, select);
      fragment.appendChild(row);
    });

    els.symbolsBody.replaceChildren(fragment);
    renderSymbolsPreview();
  }

  function syncSymbolsPanel() {
    if (els.symbolsBody.children.length !== state.seats.length) {
      buildSymbolsPanel();
      return;
    }

    const rows = els.symbolsBody.children;

    state.seats.forEach((seat, index) => {
      const info = symbolInfo(seat.symbol);
      const row = rows[index];
      const badge = row.querySelector('.symbol-row__badge');
      const select = row.querySelector('.symbol-row__select');

      badge.style.setProperty('--player-color', info.color);
      badge.innerHTML = info.svg;
      select.value = seat.symbol;
      select.setAttribute('aria-label', `Символ: ${labelForSeat(index)}`);
      row.querySelector('.symbol-row__name').textContent = labelForSeat(index);
      row.querySelector('.symbol-row__role').textContent = seat.bot ? 'бот' : 'человек';
    });

    renderSymbolsPreview();
  }

  function syncHud() {
    for (const card of els.scoreboard.querySelectorAll('.score[data-seat]')) {
      const seat = Number(card.dataset.seat);
      const score = state.scores[seat] ?? 0;
      card.querySelector('.score__value').textContent = String(score);
      card.setAttribute('aria-label', `${labelForSeat(seat)}: побед ${score}`);
    }

    const drawCard = els.scoreboard.querySelector('.score[data-draw]');
    if (drawCard) {
      drawCard.querySelector('.score__value').textContent = String(state.draws);
      drawCard.setAttribute('aria-label', `Ничьих: ${state.draws}`);
    }

    const activeSeat = state.over
      ? (state.winner !== 'D' ? state.winner : null)
      : state.turn;

    for (const card of els.scoreboard.querySelectorAll('.score[data-seat]')) {
      card.classList.toggle('is-active', Number(card.dataset.seat) === activeSeat);
    }

    if (drawCard) {
      drawCard.classList.toggle('is-active', state.over && state.winner === 'D');
    }

    const locked = isBotTurn();
    els.board.classList.toggle('is-locked', locked);
    els.board.setAttribute('aria-busy', locked ? 'true' : 'false');
    els.undo.disabled = state.over || state.moves.length === 0;
  }

  function syncOptions() {
    const min = minSize();

    for (const btn of els.sizeOptions.children) {
      const size = Number(btn.dataset.size);
      const disabled = size < min;
      btn.setAttribute('aria-pressed', String(size === state.size));
      btn.disabled = disabled;
      btn.title = disabled
        ? `Минимум для ${state.seats.length} участников — ${min} × ${min}`
        : `Поле ${size} × ${size}`;
    }

    for (const btn of els.winOptions.children) {
      const value = Number(btn.dataset.win);
      const disabled = value === 4 && state.size < 4;
      btn.setAttribute('aria-pressed', String(value === state.winLength));
      btn.disabled = disabled;
      btn.title = disabled ? `На поле ${state.size} × ${state.size} линия из 4 невозможна` : '';
    }

    for (const btn of els.playerOptions.children) {
      const value = Number(btn.dataset.players);
      const botsAfter = value === 1
        ? Math.max(1, Math.min(state.bots, MAX_PARTICIPANTS - value))
        : Math.min(state.bots, MAX_PARTICIPANTS - value);
      btn.setAttribute('aria-pressed', String(value === state.humans));
      btn.title = `Людей: ${value}; ботов останется ${botsAfter}`;
    }

    for (const btn of els.botOptions.children) {
      const value = Number(btn.dataset.bots);
      const humansAfter = value === 0
        ? Math.max(2, Math.min(state.humans, MAX_PARTICIPANTS))
        : Math.min(state.humans, MAX_PARTICIPANTS - value);
      btn.setAttribute('aria-pressed', String(value === state.bots));
      btn.title = `Ботов: ${value}; людей останется ${humansAfter}`;
    }
  }

  function cancelBot() {
    if (state.botTimer !== null) {
      window.clearTimeout(state.botTimer);
      state.botTimer = null;
    }
  }

  function finish(line, seat) {
    cancelBot();
    state.over = true;
    state.winner = line ? seat : 'D';
    els.board.classList.add('is-over');

    if (line) {
      state.scores[seat] = (state.scores[seat] ?? 0) + 1;
      for (const i of line) {
        els.board.children[i].classList.add('win');
      }
    } else {
      state.draws += 1;
    }

    renderStatus();
    syncHud();
  }

  function play(index) {
    if (state.over || state.board[index]) {
      return;
    }

    const seat = state.turn;
    const symbolId = state.seats[seat].symbol;
    state.board[index] = symbolId;
    state.moves.push(index);
    paintMark(index, symbolId);

    const line = findLine(index, symbolId);
    if (line) {
      finish(line, seat);
      return;
    }

    state.turn = (seat + 1) % state.seats.length;

    if (!hasWinningChance()) {
      finish(null, null);
      return;
    }

    syncGhosts();
    renderStatus();
    syncHud();

    if (isBotTurn()) {
      scheduleBot();
    }
  }

  function scheduleBot() {
    cancelBot();
    state.botTimer = window.setTimeout(() => {
      state.botTimer = null;
      if (!isBotTurn()) {
        return;
      }
      const move = chooseBotMove();
      if (move !== null) {
        play(move);
      }
    }, BOT_DELAY);
  }

  function chooseBotMove() {
    const n = state.size;
    const k = state.winLength;
    const total = n * n;
    const me = currentSymbol();
    const weights = k === 3 ? [0, 1, 9] : [0, 1, 10, 90];
    const offense = new Float64Array(total);
    const defense = new Float64Array(total);
    const wins = [];
    const blocks = [];

    for (const segment of state.segments) {
      let mine = 0;
      let theirs = 0;
      let empties = 0;
      let empty = -1;
      let threat = null;
      let mixed = false;

      for (const i of segment) {
        const mark = state.board[i];

        if (!mark) {
          empties += 1;
          empty = i;
        } else if (mark === me) {
          mine += 1;
        } else {
          theirs += 1;
          if (threat === null) {
            threat = mark;
          } else if (threat !== mark) {
            mixed = true;
          }
        }
      }

      if (mine > 0 && theirs > 0) {
        continue;
      }

      if (mine > 0) {
        if (mine === k - 1 && empties === 1) {
          wins.push(empty);
        }
        for (const i of segment) {
          if (!state.board[i]) {
            offense[i] += weights[Math.min(mine, weights.length - 1)];
          }
        }
      } else if (theirs > 0 && !mixed) {
        if (theirs === k - 1 && empties === 1) {
          blocks.push(empty);
        }
        for (const i of segment) {
          if (!state.board[i]) {
            defense[i] += weights[Math.min(theirs, weights.length - 1)];
          }
        }
      }
    }

    const middle = (n - 1) / 2;
    const positionBonus = (i) => {
      const row = Math.floor(i / n);
      const col = i % n;
      const proximity = (n - Math.abs(row - middle) - Math.abs(col - middle)) * 0.12;
      return state.segmentCounts[i] * 0.45 + proximity;
    };

    if (wins.length > 0) {
      return wins.reduce((best, cell) => (offense[cell] > offense[best] ? cell : best));
    }

    if (blocks.length > 0) {
      return blocks.reduce((best, cell) => {
        const score = offense[cell] + positionBonus(cell) * 0.5;
        const bestScore = offense[best] + positionBonus(best) * 0.5;
        return score > bestScore ? cell : best;
      });
    }

    let best = -Infinity;
    let pool = [];

    for (let i = 0; i < total; i += 1) {
      if (state.board[i]) {
        continue;
      }

      const score = offense[i] + defense[i] * 1.06 + positionBonus(i) + Math.random() * 0.5;

      if (score > best + 1e-9) {
        best = score;
        pool = [i];
      } else if (Math.abs(score - best) <= 1e-9) {
        pool.push(i);
      }
    }

    if (pool.length === 0) {
      return null;
    }

    return pool[Math.floor(Math.random() * pool.length)];
  }

  function removeLastMove() {
    const index = state.moves.pop();
    state.board[index] = null;
    state.turn = (state.turn - 1 + state.seats.length) % state.seats.length;
    clearCell(index);
    return index;
  }

  function undo() {
    if (state.over || state.moves.length === 0) {
      return;
    }

    cancelBot();
    let last = null;

    do {
      last = removeLastMove();
    } while (state.moves.length > 0 && state.seats[state.turn].bot);

    syncGhosts();
    renderStatus();
    syncHud();

    if (isBotTurn()) {
      scheduleBot();
    }

    if (last !== null) {
      els.board.children[last].focus({ preventScroll: true });
    }
  }

  function updateRule() {
    const min = minSize();
    els.rule.innerHTML = `Участников: ${state.seats.length}. Соберите <strong>${state.winLength} в ряд</strong> — по горизонтали, вертикали или диагонали. Минимум поля — ${min} × ${min}.`;
  }

  function startGame(options = {}) {
    cancelBot();

    const min = minSize();
    if (state.size < min) {
      state.size = min;
    }
    state.size = clamp(state.size, MIN_SIZE, MAX_SIZE);

    if (state.winLength !== 4 || state.size < 4) {
      state.winLength = 3;
    }

    if (options.resetScores || state.scores.length !== state.seats.length) {
      state.scores = state.seats.map(() => 0);
      state.draws = 0;
    }

    state.board = new Array(state.size * state.size).fill(null);
    state.turn = 0;
    state.moves = [];
    state.over = false;
    state.winner = null;
    state.segments = createSegments(state.size, state.winLength);
    state.segmentCounts = new Uint16Array(state.size * state.size);
    for (const segment of state.segments) {
      for (const i of segment) {
        state.segmentCounts[i] += 1;
      }
    }

    saveSettings();
    buildBoard();
    buildScoreboard();
    syncSymbolsPanel();
    syncOptions();
    syncGhosts();
    renderStatus();
    syncHud();
    updateRule();
  }

  function setComposition(humans, bots) {
    const h = clamp(humans, 1, MAX_PARTICIPANTS);
    let b = clamp(bots, 0, MAX_PARTICIPANTS - h);

    if (h + b < 2) {
      b = 1;
    }

    if (h === state.humans && b === state.bots) {
      return;
    }

    const preferred = state.seats.map((seat) => seat.symbol);
    state.humans = h;
    state.bots = b;
    state.seats = makeSeats(h, b, preferred);

    if (state.size < minSize()) {
      state.size = minSize();
    }
    if (state.size < 4) {
      state.winLength = 3;
    }

    buildSymbolsPanel();
    startGame({ resetScores: true });
  }

  function setHumans(humans) {
    const h = clamp(humans, 1, MAX_PARTICIPANTS);
    const b = Math.min(state.bots, MAX_PARTICIPANTS - h);
    setComposition(h, h === 1 && b === 0 ? 1 : b);
  }

  function setBots(bots) {
    const b = clamp(bots, 0, MAX_PARTICIPANTS - 1);
    const h = Math.min(state.humans, MAX_PARTICIPANTS - b);
    const nextH = h + b < 2 ? 2 : h;
    setComposition(nextH, b);
  }

  function onSymbolChange(event) {
    const select = event.currentTarget;
    const seat = Number(select.dataset.seat);
    const id = select.value;
    const current = state.seats[seat];

    if (!current || !SYMBOL_BY_ID.has(id) || current.symbol === id) {
      return;
    }

    const holder = state.seats.findIndex((item) => item.symbol === id);
    if (holder !== -1) {
      state.seats[holder].symbol = current.symbol;
    }
    current.symbol = id;
    startGame();
  }

  function onBoardClick(event) {
    const cell = event.target.closest('.cell');
    if (!cell) {
      return;
    }

    const index = Number(cell.dataset.index);
    if (state.over || state.board[index] || isBotTurn()) {
      return;
    }

    play(index);
  }

  function onBoardKeydown(event) {
    const handled = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
    if (!handled.includes(event.key)) {
      return;
    }

    const cell = event.target.closest('.cell');
    if (!cell) {
      return;
    }

    const n = state.size;
    const index = Number(cell.dataset.index);
    let target = null;

    if (event.key === 'ArrowLeft' && index % n > 0) {
      target = index - 1;
    } else if (event.key === 'ArrowRight' && index % n < n - 1) {
      target = index + 1;
    } else if (event.key === 'ArrowUp' && index >= n) {
      target = index - n;
    } else if (event.key === 'ArrowDown' && index + n < n * n) {
      target = index + n;
    } else if (event.key === 'Home') {
      target = index - (index % n);
    } else if (event.key === 'End') {
      target = index - (index % n) + n - 1;
    }

    event.preventDefault();

    if (target === null || target === index) {
      return;
    }

    setRoving(els.board.children[target]);
    els.board.children[target].focus({ preventScroll: true });
  }

  function buildSizeOptions() {
    const fragment = document.createDocumentFragment();

    for (let size = MIN_SIZE; size <= MAX_SIZE; size += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'size__btn';
      btn.dataset.size = String(size);
      btn.textContent = String(size);
      btn.title = `Поле ${size} × ${size}`;
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', `Поле ${size} на ${size}`);
      fragment.appendChild(btn);
    }

    els.sizeOptions.replaceChildren(fragment);
  }

  els.sizeOptions.addEventListener('click', (event) => {
    const btn = event.target.closest('.size__btn');
    if (!btn || btn.disabled) {
      return;
    }

    const size = Number(btn.dataset.size);
    if (size === state.size || size < minSize()) {
      return;
    }

    state.size = size;
    if (state.size < 4) {
      state.winLength = 3;
    }
    startGame();
  });

  els.winOptions.addEventListener('click', (event) => {
    const btn = event.target.closest('.seg__btn');
    if (!btn || btn.disabled) {
      return;
    }

    const line = Number(btn.dataset.win);
    if (line === state.winLength || line === 4 && state.size < 4) {
      return;
    }

    state.winLength = line;
    startGame();
  });

  els.playerOptions.addEventListener('click', (event) => {
    const btn = event.target.closest('.seg__btn');
    if (!btn || btn.disabled) {
      return;
    }

    const humans = Number(btn.dataset.players);
    if (!Number.isInteger(humans)) {
      return;
    }

    setHumans(humans);
  });

  els.botOptions.addEventListener('click', (event) => {
    const btn = event.target.closest('.seg__btn');
    if (!btn) {
      return;
    }

    const bots = Number(btn.dataset.bots);
    if (!Number.isInteger(bots)) {
      return;
    }

    setBots(bots);
  });

  els.board.addEventListener('click', onBoardClick);
  els.board.addEventListener('keydown', onBoardKeydown);

  els.undo.addEventListener('click', undo);
  els.newGame.addEventListener('click', () => startGame());
  els.resetScore.addEventListener('click', () => {
    state.scores = state.seats.map(() => 0);
    state.draws = 0;
    syncHud();
  });

  buildSizeOptions();

  const saved = loadSettings();
  state.size = saved.size;
  state.winLength = saved.line;
  state.humans = saved.humans;
  state.bots = saved.bots;
  state.seats = makeSeats(saved.humans, saved.bots, saved.symbols);

  buildSymbolsPanel();
  startGame({ resetScores: true });
})();
