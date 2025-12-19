const storage = {
  get: k => {try {return JSON.parse(localStorage.getItem(k))} catch {return null}},
  set: (k, v) => {try {localStorage.setItem(k, JSON.stringify(v)); return true} catch {return false}},
  remove: k => {try {localStorage.removeItem(k); return true} catch {return false}}
};

const app = {
  state: {
    mode: null,
    gameType: null,
    cards: [],
    current: 0,
    completed: [],
    players: [],
    currentPlayer: 0
  },

  init() {
    const saved = storage.get('noticing_state');
    if (saved && saved.cards.length > 0) {
      if (confirm('Continue previous session?')) {
        this.state = saved;
        this.showCard();
        return;
      }
    }
    this.show('intro');
  },

  save() {
    storage.set('noticing_state', this.state);
  },

  show(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
  },

  start() {
    this.show('mode-select');
  },

  setMode(mode) {
    this.state.mode = mode;
    this.show('game-type');
  },

  startSolo() {
    this.state.gameType = 'solo';
    this.state.cards = draw(5);
    this.state.current = 0;
    this.state.completed = [];
    this.save();
    this.showCard();
  },

  startPassPlay() {
    this.show('passplay-setup');
  },

  addPlayer() {
    const input = document.getElementById('player-input');
    const name = input.value.trim();
    if (!name) return;
    this.state.players.push(name);
    const li = document.createElement('li');
    li.textContent = name;
    document.getElementById('player-list').appendChild(li);
    input.value = '';
  },

  startGame() {
    if (this.state.players.length < 2) {
      alert('Need at least 2 players');
      return;
    }
    this.state.gameType = 'passplay';
    this.state.cards = draw(this.state.players.length * 2);
    this.state.current = 0;
    this.state.currentPlayer = 0;
    this.state.completed = this.state.players.map(() => []);
    this.save();
    this.showCard();
  },

  showCard() {
    this.show('card-view');
    const card = this.state.cards[this.state.current];
    if (!card) {
      this.complete();
      return;
    }

    document.querySelector('.card-suit').textContent = card.suit;
    document.querySelector('.card-title').textContent = card.title;
    document.querySelector('.card-prompt').textContent = card.prompt;
    
    const context = this.state.mode === 'ANCHORED' ? card.anchored : card.roaming;
    document.querySelector('.card-context').textContent = `${this.state.mode}: ${context}`;
    
    const total = this.state.cards.length;
    const done = this.state.current;
    document.getElementById('card-count').textContent = `${done}/${total}`;

    if (this.state.gameType === 'passplay') {
      const player = this.state.players[this.state.currentPlayer];
      alert(`${player}'s turn!`);
    }
  },

  completeCard() {
    const card = this.state.cards[this.state.current];
    
    if (this.state.gameType === 'passplay') {
      this.state.completed[this.state.currentPlayer].push({
        card: card.id,
        timestamp: Date.now()
      });
      this.state.currentPlayer = (this.state.currentPlayer + 1) % this.state.players.length;
    } else {
      this.state.completed.push({
        card: card.id,
        timestamp: Date.now()
      });
    }

    this.state.current++;
    this.save();
    
    // Add to history
    this.addHistory(card);
    
    this.showCard();
  },

  skipCard() {
    this.state.current++;
    this.save();
    this.showCard();
  },

  complete() {
    this.show('complete');
    const msg = this.state.gameType === 'solo' 
      ? 'You completed your session. What did you notice?'
      : `All players completed their cards. What did you notice together?`;
    document.querySelector('.completion-msg').textContent = msg;
  },

  addHistory(card) {
    const hist = storage.get('noticing_history') || [];
    hist.unshift({
      card: card.title,
      mode: this.state.mode,
      timestamp: Date.now(),
      date: new Date().toLocaleDateString()
    });
    storage.set('noticing_history', hist.slice(0, 50)); // Keep last 50
  },

  viewHistory() {
    this.show('history');
    const hist = storage.get('noticing_history') || [];
    const list = document.getElementById('history-list');
    list.innerHTML = hist.length === 0 
      ? '<p style="text-align:center;color:var(--accent)">No history yet</p>'
      : hist.map(h => `
        <div class="history-item">
          <strong>${h.date}</strong>
          <p>${h.card} (${h.mode})</p>
        </div>
      `).join('');
  },

  printSession() {
    const cards = this.state.cards;
    const mode = this.state.mode;
    const html = `<!DOCTYPE html>
<html>
<head>
  <title>NOTICING Session - ${new Date().toLocaleDateString()}</title>
  <style>
    @media print {
      body { font-family: Georgia, serif; max-width: 8in; margin: 0.5in auto; }
      h1 { font-size: 2rem; text-transform: uppercase; letter-spacing: 0.1em; }
      .card { page-break-inside: avoid; border: 2px solid #000; padding: 1.5rem; 
              margin: 1rem 0; }
      .card h3 { margin: 0 0 0.5rem 0; font-size: 1.5rem; }
      .prompt { font-size: 1.2rem; font-weight: bold; margin: 1rem 0; }
      .context { font-style: italic; color: #666; margin: 0.5rem 0; }
      .notes { min-height: 2in; border-top: 1px solid #ccc; margin-top: 1rem; 
               padding-top: 0.5rem; }
      .notes::before { content: "Notes:"; font-size: 0.9rem; color: #999; }
      @page { margin: 0.5in; }
    }
  </style>
</head>
<body>
  <h1>NOTICING Session</h1>
  <p>Date: ${new Date().toLocaleDateString()} | Mode: ${mode}</p>
  ${cards.map((c, i) => `
    <div class="card">
      <h3>${c.suit} ${c.title}</h3>
      <div class="prompt">${c.prompt}</div>
      <div class="context">${mode === 'ANCHORED' ? c.anchored : c.roaming}</div>
      <div class="notes"></div>
    </div>
  `).join('')}
  <p style="margin-top:2rem;font-style:italic;text-align:center;">
    What did you notice?
  </p>
</body>
</html>`;
    
    const w = window.open('', '_blank');
    w.document.write(html);
    w.document.close();
    setTimeout(() => w.print(), 100);
  },

  reset() {
    if (confirm('Start new session? (Current session will be saved to history)')) {
      storage.remove('noticing_state');
      this.state = {
        mode: null,
        gameType: null,
        cards: [],
        current: 0,
        completed: [],
        players: [],
        currentPlayer: 0
      };
      document.getElementById('player-list').innerHTML = '';
      this.show('intro');
    }
  }
};

// Init on load
window.addEventListener('load', () => app.init());

// Handle swipes on card view
let touchStart = 0;
document.addEventListener('touchstart', e => {
  if (e.target.closest('#card-view')) {
    touchStart = e.touches[0].clientX;
  }
});

document.addEventListener('touchend', e => {
  if (!e.target.closest('#card-view') || !touchStart) return;
  const diff = touchStart - e.changedTouches[0].clientX;
  if (Math.abs(diff) < 50) return;
  
  if (diff > 0) app.completeCard(); // Swipe left = complete
  touchStart = 0;
});
