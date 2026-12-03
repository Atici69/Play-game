(() => {
  const $ = (s) => document.querySelector(s);
  const modal = $('#modal'), title = $('#modalTitle'), message = $('#modalText');
  const close = $('#closeModal');
  const scoreKey = 'playgame.points.v1';
  let points = Number(localStorage.getItem(scoreKey) || 0);
  const questions = [
    { q: 'Bir futbol takımında sahada aynı anda kaç oyuncu bulunur?', a: ['9', '10', '11'], correct: 2 },
    { q: 'Şampiyonlar Ligi hangi spor dalındadır?', a: ['Futbol', 'Tenis', 'Basketbol'], correct: 0 },
    { q: 'Basketbolda üç sayı çizgisinin gerisinden başarılı atış kaç puandır?', a: ['1', '2', '3'], correct: 2 }
  ];
  function open(t, html) { title.textContent = t; message.innerHTML = html; modal.classList.add('open'); }
  function award(n) {
    points += n;
    localStorage.setItem(scoreKey, String(points));
    const notice = document.createElement('p');
    notice.textContent = '+' + n + ' puan kazandın. Toplam: ' + points + ' puan.';
    notice.className = 'notice';
    message.appendChild(notice);
  }
  function button(label, fn) {
    const b = document.createElement('button'); b.className = 'cta'; b.textContent = label; b.addEventListener('click', fn); return b;
  }
  function startQuiz() {
    let i = 0, correct = 0;
    function render() {
      if (i >= questions.length) {
        const earned = correct * 10;
        open('Spor Bilgi Yarışması', '<p>Sonuç: ' + correct + '/' + questions.length + ' doğru.</p>');
        if (earned) award(earned);
        return;
      }
      const q = questions[i];
      open('Spor Bilgi Yarışması', '<p>Soru ' + (i + 1) + '/' + questions.length + ': ' + q.q + '</p>');
      q.a.forEach((answer, idx) => {
        const b = button(answer, () => { if (idx === q.correct) correct++; i++; render(); });
        message.appendChild(b);
      });
    }
    render();
  }
  function startPenalty() {
    let attempts = 5, goals = 0;
    function render() {
      if (!attempts) {
        open('Penaltı Atışı', '<p>5 atışta ' + goals + ' gol!</p>');
        if (goals) award(goals * 5);
        return;
      }
      open('Penaltı Atışı', '<p>Kalan atış: ' + attempts + ' · Gol: ' + goals + '</p><p>Şut yönünü seç:</p>');
      ['Sol', 'Orta', 'Sağ'].forEach((direction) => message.appendChild(button(direction, () => {
        const saved = ['Sol', 'Orta', 'Sağ'][Math.floor(Math.random() * 3)];
        const goal = direction !== saved;
        if (goal) goals++;
        attempts--;
        render();
      })));
    }
    render();
  }
  function startMemory() {
    const symbols = ['⚽','🏀','🎾','🏆','⚽','🏀','🎾','🏆'];
    const deck = symbols.sort(() => Math.random() - .5);
    let first = null, locked = false, matched = 0;
    open('Hafıza Oyunu', '<p>Aynı sembolleri eşleştir. Eşleşen kartlar açık kalır.</p>');
    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px';
    const cards = [];
    deck.forEach((symbol, idx) => {
      const b = button('?', () => {
        if (locked || b.dataset.open || b.dataset.done) return;
        b.textContent = symbol; b.dataset.open = '1';
        if (!first) { first = { b, symbol }; return; }
        if (first.symbol === symbol) {
          first.b.dataset.done = '1'; b.dataset.done = '1'; matched += 2; first = null;
          if (matched === deck.length) { award(20); const p = document.createElement('p'); p.textContent = 'Tebrikler, tüm çiftleri buldun!'; message.appendChild(p); }
        } else {
          locked = true; const previous = first.b; first = null;
          setTimeout(() => { previous.textContent = '?'; b.textContent = '?'; delete previous.dataset.open; delete b.dataset.open; locked = false; }, 700);
        }
      });
      b.style.cssText += ';min-height:54px;font-size:22px;padding:8px';
      cards.push(b); grid.appendChild(b);
    });
    message.appendChild(grid);
  }
  function startReflex() {
    open('Refleks Oyunu', '<p>Başlat’a bas. Yeşil hedef belirdiğinde olabildiğince hızlı dokun.</p>');
    let started = 0, target = null, timer = null;
    const b = button('Başlat', () => {
      b.disabled = true; b.textContent = 'Bekle...';
      timer = setTimeout(() => {
        b.disabled = false; b.textContent = 'ŞİMDİ DOKUN!';
        started = performance.now(); b.style.background = '#19d879'; b.style.color = '#03160d';
        target = true;
      }, 900 + Math.random() * 2200);
    });
    b.addEventListener('click', () => {
      if (target) {
        const ms = Math.round(performance.now() - started); target = false;
        b.style.background = ''; b.style.color = '';
        b.textContent = ms + ' ms — Tekrar dene';
        if (ms < 650) award(10);
      }
    });
    message.appendChild(b);
    const cancel = () => { if (timer) clearTimeout(timer); };
    close.addEventListener('click', cancel, { once: true });
  }
  const games = { penalty: startPenalty, quiz: startQuiz, memory: startMemory, reflex: startReflex };
  document.querySelectorAll('[data-game]').forEach(el => el.addEventListener('click', () => games[el.dataset.game]?.()));
  $('#startBtn')?.addEventListener('click', () => open('Play Game', '<p>Spor istatistiklerini keşfet veya mini oyunlardan birini seç. Bu sürümde skorlar demo verisidir.</p>'));
  $('#profileBtn')?.addEventListener('click', () => open('Oyuncu Profili', '<p>Toplam sanal puanın: ' + points + '</p><p>Puanlar yalnızca bu cihazdaki tarayıcıda saklanır; nakit değeri yoktur.</p>'));
  $('#allMatches')?.addEventListener('click', () => open('Maç Merkezi', '<p>Canlı skor servisi henüz yapılandırılmadı. Ekrandaki maçlar örnek veridir.</p>'));
  $('#gamesBtn')?.addEventListener('click', () => open('Mini Oyunlar', '<p>Penaltı, spor bilgi yarışması, hafıza ve refleks oyunlarından birini seç.</p>'));
  close?.addEventListener('click', () => modal.classList.remove('open'));
  modal?.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
})();