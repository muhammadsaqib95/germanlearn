/* Sprachweg – German course A1–C2. Vanilla JS, hash routing, progress in localStorage. */
(() => {
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const COURSE = window.COURSE || {};
  const STORE = 'sprachweg-progress-v1';
  const PASS = 70; // % needed to mark a unit complete
  const app = document.getElementById('app');

  /* Merge per-unit extras (key rules + model sentences) from js/content/extra-*.js */
  const EXTRA = window.EXTRA || {};
  for (const L of LEVELS) for (const u of COURSE[L]?.units || []) {
    const x = EXTRA[u.id];
    if (!x) continue;
    u.rules = (x.rules || []).map(([rule, ex]) => ({ rule, ex }));
    u.sentences = (x.sentences || []).map(([de, en, note]) => ({ de, en, note }));
  }
  /* Merge sentence breakdowns, explained grammar drills and scenarios from js/content/drill-*.js */
  const DRILL = window.DRILL || {};
  for (const L of LEVELS) for (const u of COURSE[L]?.units || []) {
    const d = DRILL[u.id];
    if (!d) continue;
    u.breakdown = d.breakdown || [];
    u.drills = d.drills || [];
    u.scenario = d.scenario || null;
  }

  /* Level grammar reference (pronouns, gender, cases, tenses…) from js/content/grammar-*.js */
  const GRAMMAR = window.GRAMMAR || {};
  // Back arrow shown before every breadcrumb; goes one step back in history (home if there is none).
  const BACK = `<button class="back" data-back title="Back" aria-label="Go back">←</button>`;
  // Each history entry remembers how deep into the app it is, so the arrow never leaves the site.
  let depth = 0;
  const markDepth = () => {
    if (history.state && typeof history.state.depth === 'number') depth = history.state.depth;
    else { history.replaceState({ depth }, ''); }
  };
  if (!(history.state && typeof history.state.depth === 'number')) history.replaceState({ depth: 0 }, '');
  else depth = history.state.depth;
  window.addEventListener('hashchange', () => {
    if (history.state && typeof history.state.depth === 'number') depth = history.state.depth;
    else { depth += 1; markDepth(); }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-back]')) return;
    if (depth > 0) history.back(); else location.hash = '#/';
  });

  /* ---------- helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = (s) => String(s).toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[.,!?;:"„“”'’‚‘«»()\-–—]/g, ' ').replace(/\s+/g, ' ').trim();
  const accepts = (input, answer) => (Array.isArray(answer) ? answer : [answer]).some((a) => norm(a) === norm(input));
  const first = (answer) => (Array.isArray(answer) ? answer[0] : answer);

  function findUnit(id) {
    for (const L of LEVELS) {
      const lvl = COURSE[L];
      if (!lvl) continue;
      const u = lvl.units.find((x) => x.id === id);
      if (u) return { level: lvl, unit: u };
    }
    return null;
  }

  /* ---------- progress ---------- */
  let state;
  try { state = JSON.parse(localStorage.getItem(STORE)) || {}; } catch { state = {}; }
  state.units ||= {}; state.gram ||= {}; state.xp ||= 0; state.streak ||= { count: 0, last: null };
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch {} renderStats(); };
  const today = () => new Date().toISOString().slice(0, 10);

  function touchStreak() {
    const t = today();
    if (state.streak.last === t) return;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    state.streak.count = state.streak.last === y ? state.streak.count + 1 : 1;
    state.streak.last = t;
  }
  function addXP(n) { state.xp += n; touchStreak(); save(); }
  function recordScore(unitId, pct) {
    const u = (state.units[unitId] ||= {});
    u.best = Math.max(u.best || 0, pct);
    if (pct >= PASS) u.done = true;
    save();
  }
  function renderStats() {
    const s = state.streak;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    const live = s.last === today() || s.last === y ? s.count : 0;
    document.getElementById('streak').textContent = live;
    document.getElementById('xp').textContent = state.xp;
  }
  function levelProgress(lvl) {
    const done = lvl.units.filter((u) => state.units[u.id]?.done).length;
    return { done, total: lvl.units.length, pct: Math.round((done / lvl.units.length) * 100) };
  }

  /* ---------- speech ---------- */
  let deVoice = null;
  function pickVoice() {
    const vs = window.speechSynthesis?.getVoices() || [];
    deVoice = vs.find((v) => v.lang === 'de-DE' && /google|anna|helena|katja|petra/i.test(v.name)) || vs.find((v) => v.lang?.startsWith('de')) || null;
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  /* Read several lines one after another (used for scenario dialogues). */
  function speakAll(lines, rate = 0.9) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    lines.forEach((t) => {
      const u = new SpeechSynthesisUtterance(t);
      u.lang = 'de-DE'; u.rate = rate;
      if (deVoice) u.voice = deVoice;
      speechSynthesis.speak(u);
    });
  }
  function speak(text, rate = 0.9) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE'; u.rate = rate;
    if (deVoice) u.voice = deVoice;
    speechSynthesis.speak(u);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-say]');
    if (b) { e.preventDefault(); e.stopPropagation(); speak(b.dataset.say); }
  });
  const sayBtn = (t) => `<button class="say" data-say="${esc(t)}" title="Listen">🔊</button>`;

  /* ---------- views ---------- */
  function home() {
    const allUnits = LEVELS.flatMap((L) => COURSE[L]?.units || []);
    const doneCount = allUnits.filter((u) => state.units[u.id]?.done).length;
    const next = allUnits.find((u) => !state.units[u.id]?.done);
    const nextInfo = next && findUnit(next.id);
    app.innerHTML = `
      <section class="hero">
        <div>
          <h1>Learn German, step by step.</h1>
          <p>A complete path through all six CEFR levels — from your first <i>„Hallo!“</i> to near-native mastery.
          Every unit has vocabulary with audio, a grammar lesson with key rules and sentence breakdowns, explained grammar drills, model sentences, a real-life scenario, interactive exercises and a reading text.</p>
          ${next ? `<a class="btn" href="#/unit/${next.id}/vocab">${doneCount ? 'Continue' : 'Start'}: ${esc(nextInfo.level.id)} · ${esc(next.title)} →</a>` : '<b>🎉 You completed every unit. Herzlichen Glückwunsch!</b>'}
        </div>
        <div class="card">
          <h3>Your progress</h3>
          <div class="row"><span>${doneCount} / ${allUnits.length} units completed</span></div>
          <div class="bar" style="margin:10px 0 14px"><i style="width:${allUnits.length ? (doneCount / allUnits.length) * 100 : 0}%"></i></div>
          <div class="muted" style="font-size:.92rem">Score ${PASS}% or more in a unit's exercises to complete it.</div>
        </div>
      </section>
      <h2>Choose your level</h2>
      <div class="levels">
        ${LEVELS.filter((L) => COURSE[L]).map((L) => {
          const lvl = COURSE[L]; const p = levelProgress(lvl);
          return `<a class="card level" href="#/level/${L}" style="--c:${lvl.color}">
            <div class="code">${L}</div>
            <div class="name">${esc(lvl.name)}</div>
            <p>${esc(lvl.desc)}</p>
            <div class="bar" style="--c:${lvl.color}"><i style="width:${p.pct}%"></i></div>
            <small>${p.done} / ${p.total} units · ${lvl.units.reduce((n, u) => n + u.vocab.length, 0)} words</small>
          </a>`;
        }).join('')}
      </div>
      <h2>Grammar reference</h2>
      <p class="muted" style="margin-top:-6px">Complete grammar for each level: pronouns, der/die/das and noun gender, cases, articles, verb tables, adjective endings and more — with examples and a quiz for every topic.</p>
      <div class="gram-levels">${LEVELS.filter((L) => GRAMMAR[L]).map((L) => `
        <a class="card gram-level" href="#/grammar/${L}" style="--c:${COURSE[L]?.color || 'var(--brand)'}">
          <div class="code">${L}</div><div><b>${GRAMMAR[L].length} topics</b><div class="muted small">${esc(GRAMMAR[L].slice(0, 3).map((t) => t.title.split(/[(:;]/)[0].trim()).join(' · '))} …</div></div>
        </a>`).join('')}</div>`;
  }

  function level(L) {
    const lvl = COURSE[L];
    if (!lvl) return notFound();
    const p = levelProgress(lvl);
    app.innerHTML = `
      <div class="crumb">${BACK}<a href="#/">Home</a> › ${L}</div>
      <div class="card levelhead" style="--c:${lvl.color}">
        <div class="row"><h1>${L} · ${esc(lvl.name)}</h1><span class="spacer"></span>
          ${GRAMMAR[L] ? `<a class="btn ghost small" href="#/grammar/${L}">📚 Grammar reference</a>` : ''}
          <a class="btn ghost small" href="#/rules/${L}">📖 Key rules</a>
          <a class="btn small" style="background:${lvl.color}" href="#/review/${L}">Level review quiz</a></div>
        <div class="muted">${esc(lvl.desc)}</div>
        <div class="bar" style="margin:14px 0 4px;--c:${lvl.color}"><i style="width:${p.pct}%"></i></div>
        <small class="muted">${p.done} of ${p.total} units completed</small>
        ${lvl.cando ? `<h3>At the end of ${L} you can…</h3><ul class="cando">${lvl.cando.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
      </div>
      <div class="units">
        ${lvl.units.map((u, i) => {
          const s = state.units[u.id];
          const badge = s?.done ? `<span class="badge done">✓ ${s.best}%</span>` : s?.best != null ? `<span class="badge">Best ${s.best}%</span>` : `<span class="badge">New</span>`;
          return `<a class="card unit" href="#/unit/${u.id}/vocab" style="--c:${lvl.color}">
            <div class="icon">${u.icon || '📘'}</div>
            <div><div class="t">Unit ${i + 1}: ${esc(u.title)}</div><div class="s">${esc(u.topic || '')}${u.grammar ? ' · Grammar: ' + esc(u.grammar.title) : ''}</div></div>
            <span class="spacer"></span>${badge}
          </a>`;
        }).join('')}
      </div>`;
  }

  function unitView(id, tab = 'vocab') {
    const f = findUnit(id);
    if (!f) return notFound();
    const { level: lvl, unit: u } = f;
    const idx = lvl.units.indexOf(u);
    const tabs = [['vocab', 'Wortschatz · Vocabulary'], ['grammar', 'Grammatik · Grammar'], ['sentences', 'Sätze · Sentences'], ['practice', 'Übungen · Practice'], ['scenario', 'Szenario · Scenario'], ['reading', 'Lesen · Reading']];
    app.innerHTML = `
      <div class="crumb">${BACK}<a href="#/">Home</a> › <a href="#/level/${lvl.id}">${lvl.id}</a> › Unit ${idx + 1}</div>
      <div class="row"><span style="font-size:2.2rem">${u.icon || '📘'}</span><div><h1>${esc(u.title)}</h1><div class="muted">${esc(u.topic || '')}</div></div></div>
      <nav class="tabs" style="--c:${lvl.color}">
        ${tabs.map(([k, label]) => `<a href="#/unit/${id}/${k}" class="${k === tab ? 'on' : ''}">${label}</a>`).join('')}
      </nav>
      <section id="pane" style="--c:${lvl.color}"></section>`;
    const pane = document.getElementById('pane');
    ({ vocab: vocabPane, grammar: grammarPane, sentences: sentencesPane, practice: practicePane, scenario: scenarioPane, reading: readingPane }[tab] || vocabPane)(pane, u, lvl);
  }

  function vocabPane(pane, u) {
    let mode = 'list';
    const draw = () => {
      if (mode === 'list') {
        pane.innerHTML = `
          <div class="row" style="margin-bottom:14px"><span class="muted">${u.vocab.length} words · tap 🔊 to hear the pronunciation</span><span class="spacer"></span>
            <button class="btn ghost small" id="fc">🃏 Flashcards</button><button class="btn small" id="quiz">Test yourself</button></div>
          <div class="vocab">${u.vocab.map((w) => `
            <div class="card word">
              <div class="row"><span class="de">${esc(w.de)}</span><span class="spacer"></span>${sayBtn(w.de)}</div>
              <span class="en">${esc(w.en)}</span>
              ${w.ex ? `<span class="ex">${esc(w.ex)} ${sayBtn(w.ex)}</span>` : ''}
            </div>`).join('')}</div>`;
        pane.querySelector('#fc').onclick = () => { mode = 'cards'; draw(); };
        pane.querySelector('#quiz').onclick = () => { mode = 'quiz'; draw(); };
      } else if (mode === 'cards') {
        const deck = shuffle(u.vocab); let i = 0;
        const card = () => {
          const w = deck[i];
          pane.innerHTML = `
            <div class="flash-wrap">
              <div class="muted">Card ${i + 1} of ${deck.length} · click the card to flip</div>
              <div class="flash" id="flash"><div class="inner">
                <div class="face"><div class="big">${esc(w.de)}</div><div style="margin-top:10px">${sayBtn(w.de)}</div></div>
                <div class="face back"><div class="big" style="font-size:1.4rem">${esc(w.en)}</div>${w.ex ? `<div class="muted" style="margin-top:10px;font-style:italic">${esc(w.ex)}</div>` : ''}</div>
              </div></div>
              <div class="row"><button class="btn ghost small" id="prev" ${i === 0 ? 'disabled' : ''}>← Back</button>
                <button class="btn small" id="next">${i === deck.length - 1 ? 'Finish' : 'Next →'}</button>
                <button class="btn ghost small" id="list">Word list</button></div>
            </div>`;
          pane.querySelector('#flash').onclick = (e) => { if (!e.target.closest('[data-say]')) e.currentTarget.classList.toggle('flipped'); };
          pane.querySelector('#prev').onclick = () => { i--; card(); };
          pane.querySelector('#next').onclick = () => { if (i < deck.length - 1) { i++; card(); } else { mode = 'list'; draw(); } };
          pane.querySelector('#list').onclick = () => { mode = 'list'; draw(); };
          speak(w.de);
        };
        card();
      } else {
        const qs = vocabQuiz(u.vocab, 8);
        runExercises(pane, qs, {
          onFinish: (c, t) => addXP(c * 5),
          onExit: () => { mode = 'list'; draw(); },
          exitLabel: 'Back to word list',
        });
      }
    };
    draw();
  }

  function vocabQuiz(vocab, n) {
    return shuffle(vocab).slice(0, n).map((w, k) => {
      const others = shuffle(vocab.filter((x) => x !== w)).slice(0, 3);
      const deToEn = k % 2 === 0;
      const opts = shuffle([w, ...others]);
      return {
        type: 'mc',
        q: deToEn ? `What does „${w.de}“ mean?` : `How do you say “${w.en}” in German?`,
        options: opts.map((o) => (deToEn ? o.en : o.de)),
        answer: opts.indexOf(w),
        say: w.de,
      };
    });
  }

  const rulesList = (rules) => `<ol class="rules">${rules.map((r) => `
      <li><div>${esc(r.rule)}</div>${r.ex ? `<div class="rex">${esc(r.ex)} ${sayBtn(r.ex)}</div>` : ''}</li>`).join('')}</ol>`;

  function grammarPane(pane, u, lvl) {
    if (!u.grammar) { pane.innerHTML = '<div class="empty">No grammar lesson in this unit.</div>'; return; }
    pane.innerHTML = `
      ${u.rules?.length ? `<div class="card rulebox">
        <div class="row"><h2 style="margin:0">📌 Key rules</h2><span class="spacer"></span><a class="muted" href="#/rules/${lvl.id}">All ${lvl.id} rules →</a></div>
        ${rulesList(u.rules)}</div>` : ''}
      <div class="card grammar"><h2>${esc(u.grammar.title)}</h2>${u.grammar.html}</div>
      ${u.breakdown?.length ? `<h2 style="margin-top:28px">🔍 Sentence breakdown</h2>
        <p class="muted" style="margin-top:-6px">Example sentences taken apart piece by piece, showing what each part does and why.</p>
        ${u.breakdown.map(breakdownCard).join('')}` : ''}
      ${u.drills?.length ? `<div class="card drillcta">
        <div><h3 style="margin:0">🎯 Grammar drill</h3>
        <div class="muted">${u.drills.length} questions on this grammar. Every answer comes with a full explanation.</div></div>
        <span class="spacer"></span><button class="btn" id="drill">Start drill</button></div>` : ''}
      <div class="row" style="margin-top:16px;justify-content:flex-end">
        ${u.sentences?.length ? `<a class="btn ghost" href="#/unit/${u.id}/sentences">See it in sentences</a>` : ''}
        <a class="btn" href="#/unit/${u.id}/practice">Practise it →</a></div>`;
    pane.querySelector('#drill')?.addEventListener('click', () => {
      runExercises(pane, u.drills, {
        onFinish: (c) => addXP(c * 10),
        onExit: () => grammarPane(pane, u, lvl),
        exitLabel: 'Back to grammar',
        nextHref: u.scenario ? `#/unit/${u.id}/scenario` : `#/unit/${u.id}/practice`,
        nextLabel: u.scenario ? 'Try the scenario →' : 'Go to exercises →',
      });
      pane.scrollIntoView({ behavior: 'smooth' });
    });
    pane.querySelectorAll('.grammar .ex').forEach((el) => {
      el.insertAdjacentHTML('beforeend', ' ' + sayBtn(el.textContent.trim()));
    });
  }

  function breakdownCard(b) {
    return `<div class="card bd">
      <div class="row"><span class="bd-de">${esc(b.de)}</span>${sayBtn(b.de)}</div>
      <div class="muted">${esc(b.en)}</div>
      <div class="bd-chips">${b.parts.map((p, k) => `<div class="bd-chip c${k % 6}"><div class="t">${esc(p[0])}</div><div class="r">${esc(p[1])}</div></div>`).join('')}</div>
      <ol class="bd-notes">${b.parts.filter((p) => p[2]).map((p) => `<li><b>${esc(p[0])}</b> – ${esc(p[2])}</li>`).join('')}</ol>
      ${b.why ? `<div class="bd-why">💡 ${esc(b.why)}</div>` : ''}
    </div>`;
  }

  function scenarioPane(pane, u) {
    const sc = u.scenario;
    if (!sc) { pane.innerHTML = '<div class="empty">No scenario in this unit.</div>'; return; }
    let hideEn = false;
    const draw = () => {
      pane.innerHTML = `
        <div class="card scene">
          <div class="row"><h2 style="margin:0">🎭 ${esc(sc.title)}</h2><span class="spacer"></span>
            <button class="btn ghost small" id="playall">▶ Play dialogue</button>
            <button class="btn ghost small" id="hide">${hideEn ? 'Show English' : 'Hide English'}</button></div>
          <p class="setting">${esc(sc.setting)}</p>
          <div class="chat ${hideEn ? 'hide-en' : ''}">${sc.lines.map(([who, de, en]) => `
            <div class="msg ${who === 'Du' ? 'me' : ''}">
              <div class="who">${who === 'Du' ? 'Du (you)' : esc(who)}</div>
              <div class="bubble"><span>${esc(de)}</span> ${sayBtn(de)}<div class="en">${esc(en)}</div></div>
            </div>`).join('')}</div>
        </div>
        <div class="card drillcta">
          <div><h3 style="margin:0">✍️ Scenario tasks</h3>
          <div class="muted">${sc.tasks.length} questions about the situation and the grammar used in it, each with an explanation.</div></div>
          <span class="spacer"></span><button class="btn" id="go">Start tasks</button></div>`;
      pane.querySelector('#hide').onclick = () => { hideEn = !hideEn; draw(); };
      pane.querySelector('#playall').onclick = () => speakAll(sc.lines.map((l) => l[1]), 0.9);
      pane.querySelectorAll('.chat .en').forEach((el) => el.onclick = () => el.classList.add('shown'));
      pane.querySelector('#go').onclick = () => runExercises(pane, sc.tasks, {
        onFinish: (c) => addXP(c * 10),
        onExit: draw,
        exitLabel: 'Back to the dialogue',
        nextHref: `#/unit/${u.id}/reading`,
        nextLabel: 'Continue to reading →',
      });
    };
    draw();
  }

  function sentencesPane(pane, u) {
    const list = u.sentences || [];
    if (!list.length) { pane.innerHTML = '<div class="empty">No model sentences in this unit.</div>'; return; }
    let hideEn = false;
    const draw = () => {
      pane.innerHTML = `
        <div class="row" style="margin-bottom:14px"><span class="muted">${list.length} useful sentences · tap 🔊 to listen and repeat</span><span class="spacer"></span>
          <button class="btn ghost small" id="hide">${hideEn ? 'Show English' : 'Hide English'}</button>
          <button class="btn small" id="drill">Practise sentences</button></div>
        <div class="sents ${hideEn ? 'hide-en' : ''}">${list.map((s, k) => `
          <div class="card sent">
            <div class="row"><span class="n">${k + 1}</span><span class="de">${esc(s.de)}</span><span class="spacer"></span>${sayBtn(s.de)}</div>
            <div class="en" tabindex="0" title="Click to reveal">${esc(s.en)}</div>
            ${s.note ? `<div class="note">💡 ${esc(s.note)}</div>` : ''}
          </div>`).join('')}</div>
        <div class="row" style="margin-top:16px;justify-content:flex-end"><a class="btn" href="#/unit/${u.id}/practice">Go to exercises →</a></div>`;
      pane.querySelector('#hide').onclick = () => { hideEn = !hideEn; draw(); };
      pane.querySelectorAll('.sent .en').forEach((el) => el.onclick = () => el.classList.add('shown'));
      pane.querySelector('#drill').onclick = () => runExercises(pane, sentenceQuiz(list), {
        onFinish: (c) => addXP(c * 5),
        onExit: draw,
        exitLabel: 'Back to sentences',
      });
    };
    draw();
  }

  /* Exercises built from model sentences: dictation, sentence building and meaning. */
  function sentenceQuiz(list) {
    let listens = 0;
    return shuffle(list).map((s) => {
      const n = s.de.split(/\s+/).length;
      if (listens < 2 && n <= 7) { listens++; return { type: 'listen', say: s.de }; }
      if (n <= 10 && !/[–-]/.test(s.de)) return { type: 'order', q: `Build the sentence: “${s.en}”`, answer: s.de, say: s.de };
      const opts = shuffle([s.en, ...shuffle(list.filter((o) => o !== s)).slice(0, 3).map((o) => o.en)]);
      return { type: 'mc', q: `What does this mean? „${s.de}“`, options: opts, answer: opts.indexOf(s.en), say: s.de };
    });
  }

  function rulesRef(L) {
    const lvl = COURSE[L];
    if (!lvl) return notFound();
    app.innerHTML = `
      <div class="crumb">${BACK}<a href="#/">Home</a> › <a href="#/level/${L}">${L}</a> › Grammar rules</div>
      <div class="row"><h1>${L} · Grammar rules</h1><span class="spacer"></span>
        <nav class="lvlpick">${LEVELS.filter((x) => COURSE[x]).map((x) => `<a href="#/rules/${x}" class="${x === L ? 'on' : ''}" style="--c:${COURSE[x].color}">${x}</a>`).join('')}</nav></div>
      <p class="muted">Every key rule of ${L} on one page, unit by unit. Tap 🔊 to hear the examples.</p>
      <input class="answer" id="rq" placeholder="Search rules, e.g. dative, weil, Perfekt…" style="margin-bottom:16px">
      <div id="rlist" style="--c:${lvl.color}">${lvl.units.map((u, i) => `
        <div class="card rulebox" data-unit>
          <div class="row"><h2 style="margin:0">${u.icon || '📘'} Unit ${i + 1}: ${esc(u.grammar?.title || u.title)}</h2><span class="spacer"></span>
            <a class="muted" href="#/unit/${u.id}/grammar">Full lesson →</a></div>
          ${rulesList(u.rules || [])}
        </div>`).join('')}</div>
      <div class="empty" id="rnone" hidden>No rule matches your search.</div>`;
    const q = app.querySelector('#rq');
    q.oninput = () => {
      const t = norm(q.value);
      let any = false;
      app.querySelectorAll('[data-unit]').forEach((card) => {
        let shown = 0;
        card.querySelectorAll('.rules li').forEach((li) => { const m = !t || norm(li.textContent).includes(t); li.hidden = !m; if (m) shown++; });
        const head = norm(card.querySelector('h2').textContent).includes(t);
        if (head && t) { card.querySelectorAll('.rules li').forEach((li) => { li.hidden = false; }); shown = 1; }
        card.hidden = !shown; if (shown) any = true;
      });
      app.querySelector('#rnone').hidden = any;
    };
  }

  /* ---------- grammar reference ---------- */
  const lvlPick = (L, base) => `<nav class="lvlpick">${LEVELS.filter((x) => GRAMMAR[x]).map((x) => `<a href="#/${base}/${x}" class="${x === L ? 'on' : ''}" style="--c:${COURSE[x]?.color}">${x}</a>`).join('')}</nav>`;
  const genderKey = `<div class="gkey"><span><ma>der</ma> masculine</span><span><fe>die</fe> feminine</span><span><ne>das</ne> neuter</span><span><pl>die</pl> plural</span></div>`;
  const plain = (html) => String(html).replace(/<[^>]+>/g, ' ');
  const gTable = (t) => `<div class="tablewrap"><table class="gtable">
      ${t.cap ? `<caption>${t.cap}</caption>` : ''}
      <thead><tr>${t.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${t.rows.map((r) => `<tr>${r.map((c, k) => `<td${k === 0 ? ' class="first"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  function grammarIndex(L) {
    const list = GRAMMAR[L];
    if (!list) return notFound();
    const color = COURSE[L]?.color || 'var(--brand)';
    app.innerHTML = `
      <div class="crumb">${BACK}<a href="#/">Home</a> › <a href="#/level/${L}">${L}</a> › Grammar reference</div>
      <div class="row"><h1>${L} · Grammar reference</h1><span class="spacer"></span>${lvlPick(L, 'grammar')}</div>
      <p class="muted">Every grammar topic of ${L} with full tables, rules, examples and a quiz. Colours show gender everywhere: ${genderKey}</p>
      <input class="answer" id="gq" placeholder="Search grammar, e.g. pronouns, dative, Perfekt, adjective endings…" style="margin-bottom:16px">
      <div class="gtopics" style="--c:${color}">${list.map((t, i) => {
        const best = state.gram[`${L}/${t.id}`];
        return `<a class="card gtopic" href="#/grammar/${L}/${t.id}" data-text="${esc(norm(plain([t.title, t.intro, ...(t.points || []), ...t.tables.flatMap((x) => [x.cap, ...x.head, ...x.rows.flat()])].join(' '))))}">
          <div class="gi">${t.icon || '📘'}</div>
          <div><div class="t">${i + 1}. ${esc(t.title)}</div><div class="s">${t.tables.length} table${t.tables.length > 1 ? 's' : ''} · ${(t.examples || []).length} examples · ${(t.quiz || []).length}-question quiz</div></div>
          <span class="spacer"></span>${best != null ? `<span class="badge ${best >= PASS ? 'done' : ''}">${best >= PASS ? '✓ ' : ''}${best}%</span>` : ''}
        </a>`;
      }).join('')}</div>
      <div class="empty" id="gnone" hidden>No topic matches your search.</div>`;
    const q = app.querySelector('#gq');
    q.oninput = () => {
      const t = norm(q.value);
      let any = false;
      app.querySelectorAll('.gtopic').forEach((c) => { const m = !t || c.dataset.text.includes(t); c.hidden = !m; if (m) any = true; });
      app.querySelector('#gnone').hidden = any;
    };
  }

  function grammarTopic(L, id) {
    const list = GRAMMAR[L];
    const i = list ? list.findIndex((t) => t.id === id) : -1;
    if (i < 0) return notFound();
    const t = list[i], prev = list[i - 1], next = list[i + 1];
    const color = COURSE[L]?.color || 'var(--brand)';
    const key = `${L}/${t.id}`;
    app.innerHTML = `
      <div class="crumb">${BACK}<a href="#/">Home</a> › <a href="#/level/${L}">${L}</a> › <a href="#/grammar/${L}">Grammar reference</a> › ${esc(t.title)}</div>
      <div class="gpage" style="--c:${color}">
        <div class="row"><h1>${t.icon || '📘'} ${esc(t.title)}</h1><span class="spacer"></span><span class="badge">${L} · topic ${i + 1} of ${list.length}</span></div>
        <div class="card gintro">${t.intro}${/<(ma|fe|ne|pl)>/.test(JSON.stringify(t)) ? genderKey : ''}</div>
        ${t.tables.map(gTable).join('')}
        ${t.points?.length ? `<div class="card rulebox"><h2 style="margin:0">📌 Rules to remember</h2><ol class="rules">${t.points.map((p) => `<li>${p}</li>`).join('')}</ol></div>` : ''}
        ${t.examples?.length ? `<div class="card gex"><div class="row"><h2 style="margin:0">💬 Examples</h2><span class="spacer"></span><button class="btn ghost small" id="playall">▶ Play all</button></div>
          <ul>${t.examples.map(([de, en]) => `<li><div class="row"><span class="de">${esc(de)}</span>${sayBtn(de)}</div><div class="en">${esc(en)}</div></li>`).join('')}</ul></div>` : ''}
        <section id="gquiz">${t.quiz?.length ? `<div class="card drillcta"><div><b>🎯 Check yourself</b><div class="muted">${t.quiz.length} questions on this topic, each with an explanation.</div></div><span class="spacer"></span><button class="btn" id="startq">Start quiz</button></div>` : ''}</section>
        <div class="row gnav">
          ${prev ? `<a class="btn ghost" href="#/grammar/${L}/${prev.id}">← ${esc(prev.title.split(/[(:;]/)[0].trim())}</a>` : `<a class="btn ghost" href="#/grammar/${L}">← All ${L} topics</a>`}
          <span class="spacer"></span>
          ${next ? `<a class="btn" href="#/grammar/${L}/${next.id}">${esc(next.title.split(/[(:;]/)[0].trim())} →</a>` : (LEVELS[LEVELS.indexOf(L) + 1] && GRAMMAR[LEVELS[LEVELS.indexOf(L) + 1]] ? `<a class="btn" href="#/grammar/${LEVELS[LEVELS.indexOf(L) + 1]}">Next level: ${LEVELS[LEVELS.indexOf(L) + 1]} grammar →</a>` : '')}
        </div>
      </div>`;
    app.querySelector('#playall')?.addEventListener('click', () => speakAll(t.examples.map(([de]) => de)));
    const start = app.querySelector('#startq');
    if (start) start.onclick = () => {
      const pane = app.querySelector('#gquiz');
      runExercises(pane, t.quiz, {
        onFinish: (c, n) => { addXP(c * 5); state.gram[key] = Math.max(state.gram[key] || 0, Math.round((c / n) * 100)); save(); },
        onExit: () => grammarTopic(L, id),
        exitLabel: 'Back to the topic',
        passText: 'Topic mastered ✓',
        ...(next ? { nextHref: `#/grammar/${L}/${next.id}`, nextLabel: 'Next topic →' } : {}),
      });
      pane.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  function practicePane(pane, u) {
    const best = state.units[u.id]?.best;
    pane.innerHTML = `
      <div class="card ex-box" style="text-align:center">
        <h2>Übungen</h2>
        <p class="muted">${u.exercises.length} exercises: multiple choice, gap fills, sentence building, matching and listening.
        ${best != null ? `<br>Your best score: <b>${best}%</b>` : ''}</p>
        <button class="btn" id="go">Start exercises</button>
      </div>`;
    pane.querySelector('#go').onclick = () => runExercises(pane, u.exercises, {
      onFinish: (c, t) => { addXP(c * 10); recordScore(u.id, Math.round((c / t) * 100)); },
      onExit: () => practicePane(pane, u),
      exitLabel: 'Done',
      nextHref: `#/unit/${u.id}/reading`,
      nextLabel: 'Continue to reading →',
    });
  }

  function readingPane(pane, u) {
    const r = u.reading;
    if (!r) { pane.innerHTML = '<div class="empty">No reading text in this unit.</div>'; return; }
    const paras = r.text.split(/\n\s*\n/).map((p) => `<p>${esc(p.trim())}</p>`).join('');
    pane.innerHTML = `
      <div class="card reading">
        <div class="row"><h2 style="margin:0">${esc(r.title)}</h2><span class="spacer"></span>
          <button class="btn ghost small" id="listen">🔊 Listen</button><button class="btn ghost small" id="stop">■ Stop</button></div>
        <div class="text" style="margin-top:14px">${paras}</div>
        ${r.glossary ? `<details style="margin-top:6px"><summary class="muted">Glossary</summary><ul>${r.glossary.map(([a, b]) => `<li><b>${esc(a)}</b> – ${esc(b)}</li>`).join('')}</ul></details>` : ''}
      </div>
      <div class="card" style="margin-top:16px">
        <h2>Leseverständnis · Comprehension</h2>
        <div class="qs">${r.questions.map((q, i) => `
          <div data-q="${i}"><div class="q">${i + 1}. ${esc(q.q)}</div>
          <div class="opts">${q.options.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>
        <div id="rres" class="feedback"></div>
      </div>`;
    pane.querySelector('#listen').onclick = () => speak(r.text, 0.85);
    pane.querySelector('#stop').onclick = () => speechSynthesis?.cancel();
    let answered = 0, correct = 0;
    pane.querySelectorAll('[data-q]').forEach((box) => {
      const q = r.questions[+box.dataset.q];
      box.querySelectorAll('.opt').forEach((b) => {
        b.onclick = () => {
          const j = +b.dataset.j;
          box.querySelectorAll('.opt').forEach((x) => { x.disabled = true; if (+x.dataset.j === q.answer) x.classList.add('right'); });
          if (j === q.answer) correct++; else b.classList.add('wrong');
          answered++;
          if (answered === r.questions.length) {
            const fb = pane.querySelector('#rres');
            fb.className = 'feedback show ' + (correct === answered ? 'ok' : 'no');
            fb.innerHTML = `${correct} of ${answered} correct. ${correct === answered ? 'Ausgezeichnet! 🎉' : 'Read the text again and try once more.'}
              <div class="row" style="margin-top:10px"><button class="btn small" id="again">Try again</button>
              <a class="btn ghost small" href="#/level/${findUnit(u.id).level.id}">Back to level</a></div>`;
            fb.querySelector('#again').onclick = () => readingPane(pane, u);
            addXP(correct * 5);
          }
        };
      });
    });
  }

  function review(L) {
    const lvl = COURSE[L];
    if (!lvl) return notFound();
    const pool = lvl.units.flatMap((u) => [...u.exercises.filter((e) => e.type !== 'match'), ...(u.drills || [])]);
    const vocab = lvl.units.flatMap((u) => u.vocab);
    const qs = shuffle([...shuffle(pool).slice(0, 10), ...vocabQuiz(vocab, 5)]);
    app.innerHTML = `
      <div class="crumb">${BACK}<a href="#/">Home</a> › <a href="#/level/${L}">${L}</a> › Review</div>
      <h1>${L} Level review</h1><p class="muted">15 mixed questions from every unit of ${L}.</p>
      <section id="pane" style="--c:${lvl.color}"></section>`;
    runExercises(document.getElementById('pane'), qs, {
      onFinish: (c) => addXP(c * 10),
      onExit: () => { location.hash = `#/level/${L}`; },
      exitLabel: 'Back to level',
    });
  }

  function notFound() {
    app.innerHTML = `<div class="empty"><h2>Page not found</h2><a class="btn" href="#/">Go home</a></div>`;
  }

  /* ---------- exercise runner ---------- */
  const TYPE_LABEL = { mc: 'Choose the right answer', fill: 'Fill in the gap', order: 'Build the sentence', match: 'Match the pairs', listen: 'Listen and write', translate: 'Translate' };

  function runExercises(pane, list, opts = {}) {
    let i = 0, correct = 0;
    const mistakes = [];

    const step = () => {
      if (i >= list.length) return finish();
      const ex = list[i];
      pane.innerHTML = `
        <div class="card ex-box">
          <div class="ex-progress"><span>${i + 1} / ${list.length}</span><div class="bar"><i style="width:${(i / list.length) * 100}%"></i></div><span>✓ ${correct}</span></div>
          <div class="ex-type">${TYPE_LABEL[ex.type] || 'Exercise'}</div>
          <div id="body"></div>
          <div class="feedback" id="fb"></div>
          <div class="ex-actions"><button class="btn ghost" id="skip">Skip</button><button class="btn" id="check" disabled>Check</button><button class="btn" id="next" style="display:none">Next →</button></div>
        </div>`;
      const body = pane.querySelector('#body');
      const checkBtn = pane.querySelector('#check');
      const nextBtn = pane.querySelector('#next');
      const skipBtn = pane.querySelector('#skip');
      let done = false;

      const resolve = (ok, shown) => {
        if (done) return; done = true;
        if (ok) correct++; else mistakes.push({ ex, shown });
        const fb = pane.querySelector('#fb');
        fb.className = 'feedback show ' + (ok ? 'ok' : 'no');
        fb.innerHTML = (ok ? '✓ Richtig!' : `✗ Correct answer: <b>${esc(shown)}</b>`) + (ex.explain ? `<div class="expl">${esc(ex.explain)}</div>` : '');
        checkBtn.style.display = 'none'; skipBtn.style.display = 'none'; nextBtn.style.display = '';
        nextBtn.focus();
        if (ex.say && ok) speak(ex.say);
      };
      nextBtn.onclick = () => { i++; step(); };
      skipBtn.onclick = () => resolve(false, answerText(ex));

      if (ex.type === 'mc') {
        body.innerHTML = `<div class="ex-q">${esc(ex.q)}</div><div class="opts">${ex.options.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}</div>`;
        checkBtn.style.display = 'none';
        body.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
          body.querySelectorAll('.opt').forEach((x) => { x.disabled = true; if (+x.dataset.j === ex.answer) x.classList.add('right'); });
          const ok = +b.dataset.j === ex.answer;
          if (!ok) b.classList.add('wrong');
          resolve(ok, ex.options[ex.answer]);
        });
      } else if (ex.type === 'fill' || ex.type === 'translate' || ex.type === 'listen') {
        const isListen = ex.type === 'listen';
        const prompt = isListen
          ? `<button class="play" id="play" title="Play">▶</button><div class="muted" style="text-align:center;margin-bottom:12px">Press play, then type exactly what you hear. <a href="#" id="slow">Play slowly</a></div>`
          : `<div class="ex-q">${esc(ex.q).replace(/_{2,}/g, '<u>&nbsp;&nbsp;?&nbsp;&nbsp;</u>')}</div>`;
        body.innerHTML = `${prompt}
          ${ex.hint ? `<div class="muted" style="margin:-8px 0 12px">Hint: ${esc(ex.hint)}</div>` : ''}
          <input class="answer" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${isListen ? 'Type the sentence…' : 'Type your answer…'}">
          <div class="umlauts">${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map((c) => `<button data-c="${c}">${c}</button>`).join('')}</div>`;
        const input = body.querySelector('#ans');
        if (isListen) {
          body.querySelector('#play').onclick = () => speak(ex.say, 0.85);
          body.querySelector('#slow').onclick = (e) => { e.preventDefault(); speak(ex.say, 0.6); };
          setTimeout(() => speak(ex.say, 0.85), 300);
        }
        body.querySelectorAll('[data-c]').forEach((b) => b.onclick = () => {
          const s = input.selectionStart ?? input.value.length;
          input.value = input.value.slice(0, s) + b.dataset.c + input.value.slice(input.selectionEnd ?? s);
          input.focus(); input.selectionStart = input.selectionEnd = s + 1; checkBtn.disabled = !input.value.trim();
        });
        input.oninput = () => { checkBtn.disabled = !input.value.trim(); };
        const check = () => {
          if (done || !input.value.trim()) return;
          const ans = isListen ? ex.say : ex.answer;
          const ok = accepts(input.value, ans);
          input.classList.add(ok ? 'right' : 'wrong'); input.disabled = true;
          resolve(ok, first(ans));
        };
        checkBtn.onclick = check;
        input.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); done ? nextBtn.click() : check(); } };
        input.focus();
      } else if (ex.type === 'order') {
        const words = ex.answer.replace(/[.!?]$/, '').split(/\s+/);
        const pool = shuffle(words.map((w, k) => ({ w, k })));
        const picked = [];
        body.innerHTML = `<div class="ex-q">${esc(ex.q || 'Put the words in the right order.')}</div><div class="chips target" id="tgt"></div><div class="chips" id="src"></div>`;
        const tgt = body.querySelector('#tgt'), src = body.querySelector('#src');
        const draw = () => {
          tgt.innerHTML = picked.map((p, n) => `<button class="chip" data-n="${n}">${esc(p.w)}</button>`).join('');
          src.innerHTML = pool.filter((p) => !picked.includes(p)).map((p) => `<button class="chip" data-k="${p.k}">${esc(p.w)}</button>`).join('');
          tgt.querySelectorAll('.chip').forEach((b) => b.onclick = () => { if (done) return; picked.splice(+b.dataset.n, 1); draw(); });
          src.querySelectorAll('.chip').forEach((b) => b.onclick = () => { if (done) return; picked.push(pool.find((p) => p.k === +b.dataset.k)); draw(); });
          checkBtn.disabled = picked.length !== words.length;
        };
        draw();
        checkBtn.onclick = () => {
          const said = picked.map((p) => p.w).join(' ');
          resolve(accepts(said, [ex.answer, ...(ex.alt || [])]), ex.answer);
        };
      } else if (ex.type === 'match') {
        const left = shuffle(ex.pairs.map((p, k) => ({ t: p[0], k })));
        const right = shuffle(ex.pairs.map((p, k) => ({ t: p[1], k })));
        let sel = null, errors = 0, matched = 0;
        body.innerHTML = `<div class="ex-q">${esc(ex.q || 'Match the pairs.')}</div>
          <div class="match"><div class="col">${left.map((x) => `<button class="mi" data-side="l" data-k="${x.k}">${esc(x.t)}</button>`).join('')}</div>
          <div class="col">${right.map((x) => `<button class="mi" data-side="r" data-k="${x.k}">${esc(x.t)}</button>`).join('')}</div></div>`;
        checkBtn.style.display = 'none';
        body.querySelectorAll('.mi').forEach((b) => b.onclick = () => {
          if (b.classList.contains('done')) return;
          if (!sel || sel.dataset.side === b.dataset.side) {
            body.querySelectorAll('.mi.sel').forEach((x) => x.classList.remove('sel'));
            sel = b; b.classList.add('sel');
            if (b.dataset.side === 'l') speak(b.textContent);
            return;
          }
          if (sel.dataset.k === b.dataset.k) {
            sel.className = 'mi done'; b.className = 'mi done'; matched++;
            if (matched === ex.pairs.length) resolve(errors <= 1, ex.pairs.map((p) => `${p[0]} = ${p[1]}`).join(' · '));
          } else {
            errors++;
            const a = sel; a.classList.add('err'); b.classList.add('err');
            setTimeout(() => { a.classList.remove('err', 'sel'); b.classList.remove('err'); }, 500);
          }
          sel = null;
        });
      }
    };

    const finish = () => {
      const pct = list.length ? Math.round((correct / list.length) * 100) : 0;
      opts.onFinish?.(correct, list.length);
      const msg = pct === 100 ? 'Perfekt! 🏆' : pct >= PASS ? `Sehr gut! ${opts.passText || 'Unit passed ✓'}` : pct >= 40 ? 'Nicht schlecht – keep practising!' : 'Weiter üben – review the lesson and try again.';
      pane.innerHTML = `
        <div class="card ex-box result">
          <div class="muted">Your score</div>
          <div class="score" style="color:${pct >= PASS ? 'var(--ok)' : 'var(--bad)'}">${pct}%</div>
          <div>${correct} of ${list.length} correct · ${msg}</div>
          <div class="row" style="justify-content:center;margin-top:18px">
            <button class="btn ghost" id="retry">Try again</button>
            ${opts.nextHref ? `<a class="btn" href="${opts.nextHref}">${opts.nextLabel}</a>` : ''}
            <button class="btn ${opts.nextHref ? 'ghost' : ''}" id="exit">${esc(opts.exitLabel || 'Done')}</button>
          </div>
          ${mistakes.length ? `<div class="mistakes"><h3>Review your mistakes</h3><ul>${mistakes.map((m) => `<li>${esc(promptText(m.ex))}<br><b>→ ${esc(m.shown)}</b></li>`).join('')}</ul></div>` : ''}
        </div>`;
      pane.querySelector('#retry').onclick = () => runExercises(pane, list, opts);
      pane.querySelector('#exit').onclick = () => opts.onExit?.();
    };
    step();
  }
  function answerText(ex) {
    if (ex.type === 'mc') return ex.options[ex.answer];
    if (ex.type === 'listen') return ex.say;
    if (ex.type === 'match') return ex.pairs.map((p) => `${p[0]} = ${p[1]}`).join(' · ');
    return first(ex.answer);
  }
  function promptText(ex) {
    if (ex.type === 'listen') return '🔊 Dictation';
    if (ex.type === 'match') return ex.q || 'Matching';
    if (ex.type === 'order') return ex.q || 'Sentence order';
    return ex.q;
  }

  /* ---------- router ---------- */
  function route() {
    speechSynthesis?.cancel?.();
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    window.scrollTo(0, 0);
    if (!parts[0]) home();
    else if (parts[0] === 'level') level(parts[1]);
    else if (parts[0] === 'unit') unitView(parts[1], parts[2]);
    else if (parts[0] === 'review') review(parts[1]);
    else if (parts[0] === 'rules') rulesRef(parts[1]);
    else if (parts[0] === 'grammar') parts[2] ? grammarTopic(parts[1], parts[2]) : grammarIndex(parts[1] || 'A1');
    else notFound();
  }
  window.addEventListener('hashchange', route);
  renderStats();
  route();
})();
