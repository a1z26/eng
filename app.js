const { LESSONS, WORDS, TALKS } = window;
const KEY = "eng-state", STEPS = LESSONS.length * 2;
const app = document.getElementById("app"), live = document.getElementById("live");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = s => s.replace(/\*/g, "");
const marked = s => esc(s).replace(/\*(.+?)\*/g, "<mark>$1</mark>");
const en = s => `<span lang="en">${s}</span>`;
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const plural = (n, one, few, many) => {
  const d = n % 10, h = n % 100;
  return `${n} ${d === 1 && h !== 11 ? one : d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many}`;
};
const $ = s => app.querySelector(s);
const on = (s, f) => app.querySelectorAll(s).forEach(e => e.addEventListener("click", () => f(e)));

/* Сохранение */
const fresh = () => ({ v: 1, tested: false, weak: [], step: 0, done: {}, cards: [], log: {}, drafts: {}, pace: "fast", talk: 0 });
const valid = s => s && s.v === 1 && Number.isInteger(s.step) && s.step >= 0 && s.step <= STEPS &&
  Array.isArray(s.weak) && s.weak.every(i => LESSONS[i]) && Array.isArray(s.cards) &&
  s.cards.every(c => c && typeof c.en === "string" && typeof c.ru === "string" && ["due", "ivl", "ease", "reps", "lapses"].every(k => Number.isFinite(c[k]))) &&
  ["done", "log", "drafts"].every(k => s[k] && typeof s[k] === "object");
// В прогрессе из первой версии нет темпа: переводим на интенсив
function upgrade(s) {
  if (!Number.isInteger(s.talk) || s.talk < 0 || s.talk > TALKS.length) s.talk = 0;
  if (s.pace !== "fast" && s.pace !== "calm") setPace(s, "fast");
  return s;
}
// Интенсив проходит тему целиком за день, спокойный темп — за два занятия
function setPace(s, pace) {
  if (pace === "fast" && s.step % 2) { s.step--; s.done = { ...s.done, lesson: true, shadow: true }; }
  if (pace === "calm" && s.step < STEPS && s.done.lesson && s.done.shadow) s.step++;
  s.pace = pace;
}
const fast = () => state.pace === "fast";
const position = () => !fast() ? state.step : state.step < STEPS ? state.step / 2 : LESSONS.length + state.talk;
let state = fresh();
try { const s = JSON.parse(localStorage.getItem(KEY)); if (valid(s)) state = upgrade(s); } catch {}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch { toast("Браузер не сохраняет прогресс. Откройте приложение не в приватном окне."); }
}
function toast(t) { live.textContent = t; clearTimeout(toast.t); toast.t = setTimeout(() => live.textContent = "", 4000); }
function touch() { const d = Core.dayNum(); state.log[d] = (state.log[d] || 0) + 1; }
function finish(task) { if (task) state.done[task] = true; touch(); save(); location.hash === "#today" ? route() : location.hash = "today"; }
function addCards(pairs) {
  const have = new Set(state.cards.map(c => Core.norm(c.en)));
  let n = 0;
  for (const [e, r] of pairs) if (!have.has(Core.norm(e))) { have.add(Core.norm(e)); state.cards.push(Core.newCard(e, r)); n++; }
  save();
  return n;
}
const due = () => state.cards.filter(c => c.due <= Core.dayNum());

/* Озвучка */
let voice = null;
const synth = window.speechSynthesis;
function pickVoice() {
  const v = synth.getVoices().filter(v => /^en[-_](US|GB)/i.test(v.lang));
  voice = v.find(x => /premium|enhanced|natural|google/i.test(x.name)) || v.find(x => /samantha|daniel/i.test(x.name)) || v[0] || null;
}
if (synth) { pickVoice(); synth.addEventListener?.("voiceschanged", pickVoice); }
function say(text, rate = 0.95) {
  if (!synth) return toast("В этом браузере нет озвучки. Откройте приложение в Chrome или Safari.");
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = rate; if (voice) { u.voice = voice; u.lang = voice.lang; }
  synth.speak(u);
}
const icon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6"/></svg>`;
const sayBtn = t => `<button class="say" data-say="${esc(t)}" aria-label="Послушать">${icon}</button>`;
app.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) say(b.dataset.say); });

/* Общая рамка упражнений */
function screen(html, label = "") {
  synth?.cancel();
  app.innerHTML = `<div class="top"><button class="link" id="back">Выйти</button><span class="soft small">${label}</span></div><div class="sheet">${html}</div>`;
  $("#back").onclick = () => route();
  app.focus({ preventScroll: true }); scrollTo(0, 0);
}

// Ошибочные задания возвращаются в конец очереди, пока не получится
function drill(items, label, end) {
  const queue = items.map(i => ({ ...i })), total = items.length;
  let right = 0, passed = 0;
  const next = () => {
    if (!queue.length) return end(right, total);
    const q = queue.shift();
    screen(`<div class="bar"><div style="width:${passed / total * 100}%"></div></div>
      ${q.html}
      <form id="f"><label for="a">${q.label || "Ваш ответ"}</label>
      <input id="a" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
      <div class="row"><button>Проверить</button>${q.listen ? `<button type="button" class="plain" id="again">Ещё раз</button><button type="button" class="plain" id="slow">Медленнее</button>` : ""}</div></form>
      <div class="verdict" aria-live="polite"></div>`, label);
    const input = $("#a"); input.focus();
    if (q.listen) { say(q.listen); $("#again").onclick = () => { say(q.listen); input.focus(); }; $("#slow").onclick = () => { say(q.listen, 0.65); input.focus(); }; }
    $("#f").onsubmit = e => {
      e.preventDefault();
      if (!input.value.trim()) return input.focus();
      const ok = Core.isRight(input.value, q.answers);
      if (ok) { passed++; if (!q.retry) right++; } else queue.push({ ...q, retry: true });
      input.readOnly = true; $("#f .row").remove();
      const shown = q.listen && !ok ? Core.diff(input.value, q.full).map(d => d.ok ? esc(d.w) : `<span class="miss">${esc(d.w)}</span>`).join(" ") : esc(q.full);
      $(".verdict").innerHTML = `<p class="${ok ? "ok" : "bad"}">${ok ? "Верно" : "Пока нет, вернёмся к этому ещё раз"}</p>
        <p class="big">${en(shown)}</p>${q.note ? `<p>${esc(q.note)}</p>` : ""}<button id="n">Дальше</button>`;
      say(q.full); $("#n").onclick = next; $("#n").focus();
    };
  };
  next();
}
function result(title, text, button, then) {
  screen(`<h1>${title}</h1><p>${text}</p><div class="row"><button id="ok">${button}</button></div>`);
  $("#ok").onclick = then; $("#ok").focus();
}

/* Грамматика */
function lesson(i, task) {
  const l = LESSONS[i];
  screen(`<h1>${l.title}</h1><p>${l.why}</p>
    <ul class="rules">${l.rules.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
    <p class="trap"><b>Частая ошибка.</b> ${esc(l.trap)}</p>
    <h2>Примеры</h2><p class="soft">Послушайте каждый и повторите вслух.</p>
    <ul class="ex">${l.ex.map(([e, r]) => `<li><div>${en(marked(e))}<span class="soft">${esc(r)}</span></div>${sayBtn(clean(e))}</li>`).join("")}</ul>
    <div class="row"><button id="go">К упражнениям</button></div>`, `Тема ${i + 1} из ${LESSONS.length}`);
  $("#go").onclick = () => drill(l.tasks.map(([s, a, note]) => ({
    html: `<p class="big">${en(esc(s).replace("___", "<mark>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</mark>"))}</p>`,
    label: "Что пропущено?", answers: a, note,
    full: fill(s, a[0])
  })), l.title, (r, t) => {
    const n = addCards(l.ex.map(([e, ru]) => [clean(e), ru]));
    result(`${r} из ${t} с первого раза`, n ? `${plural(n, "пример попал", "примера попали", "примеров попали")} в карточки. Завтра вы их вспомните.` : "Примеры этой темы уже есть в карточках.", "Готово", () => finish(task));
  });
}
// Подставляет ответ и убирает подсказки в скобках
function fill(s, a) {
  const t = s.replace(/\s*\([^)]*\)/g, "").replace("___", a).replace(/\s+([?.!,])/g, "$1");
  return t.replace(/(^|[.!?] )([a-z])/g, (m, p, c) => p + c.toUpperCase());
}

/* Фразы */
function words(i, task) {
  const w = WORDS[i];
  screen(`<h1>${w.title}</h1><p>Прочитайте, послушайте и произнесите вслух. Потом попробуйте вспомнить каждую фразу.</p>
    <ul class="ex">${w.items.map(([e, r, x]) => `<li><div>${en(`<mark>${esc(e)}</mark>`)}${esc(r)}<br>${en(`<span class="soft" style="font-size:17px">${esc(x)}</span>`)}</div>${sayBtn(x)}</li>`).join("")}</ul>
    <div class="row"><button id="go">Вспомнить фразы</button></div>`, `Набор ${i + 1} из ${WORDS.length}`);
  $("#go").onclick = () => drill(shuffle(w.items).map(([e, r, x]) => ({
    html: `<p class="big">${esc(r)}</p>`, label: "Напишите по-английски",
    answers: [e, e.replace(/^(a|an|the|be) /, "")], full: e, note: x
  })), w.title, (r, t) => {
    const n = addCards(w.items.map(([e, ru]) => [e, ru]));
    result(`${r} из ${t} с первого раза`, n ? `${plural(n, "фраза попала", "фразы попали", "фраз попали")} в карточки.` : "Эти фразы уже есть в карточках.", "Готово", () => finish(task));
  });
}
function dictation(i, task) {
  drill(shuffle(WORDS[i].items).slice(0, 6).map(([, , x]) => ({
    html: `<h1>Что вы слышите?</h1>`, label: "Запишите предложение", answers: [x], full: x, listen: x
  })), "Диктант", (r, t) => result(`${r} из ${t} с первого раза`, "Не расслышали слово, которое знаете? Это нормально: в речи слова сливаются. Слух тренируется именно так.", "Готово", () => finish(task)));
}

/* Повтор за диктором */
function shadow(i, task) {
  const ex = LESSONS[i].ex; let k = 0;
  const step = () => {
    if (k >= ex.length) return finish(task);
    const text = clean(ex[k][0]), can = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
    screen(`<div class="bar"><div style="width:${k / ex.length * 100}%"></div></div>
      <p class="soft">Послушайте, потом говорите одновременно с диктором. Копируйте ритм, а не только звуки.</p>
      <p class="big">${en(marked(ex[k][0]))}</p>
      <div class="row"><button id="p">Послушать</button><button class="plain" id="s">Медленнее</button>${can ? `<button class="plain" id="r">Записать себя</button>` : ""}</div>
      <div id="rec"></div><div class="row"><button class="plain" id="n">${k === ex.length - 1 ? "Закончить" : "Следующая фраза"}</button></div>`, "Повтор вслух");
    let rec, url;
    const stop = () => { if (rec?.state === "recording") rec.stop(); };
    $("#p").onclick = () => say(text); $("#s").onclick = () => say(text, 0.65);
    $("#n").onclick = () => { stop(); if (url) URL.revokeObjectURL(url); k++; step(); };
    $("#back").onclick = () => { stop(); route(); };
    if (can) $("#r").onclick = async () => {
      const b = $("#r");
      if (rec?.state === "recording") return stop();
      b.disabled = true;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!b.isConnected) return stream.getTracks().forEach(t => t.stop());
        const parts = []; synth?.cancel();
        rec = new MediaRecorder(stream);
        rec.ondataavailable = e => parts.push(e.data);
        rec.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          if (!b.isConnected) return;
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(parts, { type: rec.mimeType }));
          $("#rec").innerHTML = `<p>Сравните с диктором:</p><audio controls src="${url}"></audio>`; b.textContent = "Записать ещё раз";
        };
        rec.start(); b.textContent = "Остановить запись";
      } catch { toast("Нет доступа к микрофону. Разрешите его в настройках браузера."); }
      b.disabled = false;
    };
    say(text);
  };
  step();
}

/* Письмо и разговор */
const mistakes = () => `<h2>Ваши ошибки — в карточки</h2><p>Выпишите до трёх исправленных предложений.</p>
    ${[0, 1, 2].map(n => `<div class="pair"><input lang="en" class="e" aria-label="Предложение ${n + 1} по-английски" placeholder="По-английски"><input class="r" aria-label="Перевод ${n + 1}" placeholder="По-русски"></div>`).join("")}`;
function readMistakes() {
  const pairs = [], e = [...app.querySelectorAll(".e")], r = [...app.querySelectorAll(".r")];
  for (let n = 0; n < 3; n++) {
    const a = e[n].value.trim(), b = r[n].value.trim();
    if (!a !== !b) { toast("Заполните и английский, и русский вариант."); (a ? r[n] : e[n]).focus(); return null; }
    if (a) pairs.push([a, b]);
  }
  return pairs;
}
const talkPrompt = (topic, min, role) => `Let's practise spoken English. ${role ? `My level is between A2 and B1. Role-play: you are ${role}. Stay in your role.` : `My level is A2. ${topic}`} Please:
- ${role ? "speak naturally but clearly, 2–3 sentences at a time; add one small surprise or problem" : "speak simply and slowly, 1–2 sentences at a time"};
- ask me one question at a time and wait for my answer;
- if I make an important mistake, repeat my sentence correctly and continue;
- after about ${min} minutes, stop and explain my 3 main mistakes in Russian, with corrected sentences for my flashcards.
Start with your first ${role ? "line" : "question"}.`;
function talk(i, second, task) {
  const title = second ? TALKS[i][0] : WORDS[i].task, min = second ? 30 : 20;
  screen(`<h1>${title}</h1>
    <ol class="rules"><li><b>Подготовка, 3 минуты.</b> Набросайте 5–7 слов, не предложения.</li>
    <li><b>Три раза вслух.</b> Расскажите об этом за 4 минуты, потом то же самое за 3 и за 2. Так речь становится быстрее и ровнее.</li>
    <li><b>Разговор, ${min} минут.</b> Скопируйте запрос, вставьте в Claude и включите голосовой режим. Забыли слово? Объясните другими словами, не переходите на русский.</li></ol>
    <p class="soft">Раз или два в неделю замените Claude живым собеседником: к настоящей речи нужно привыкнуть отдельно.</p>
    <div class="row"><button id="v">Скопировать запрос для разговора</button><a class="btn plain" href="https://claude.ai/new" target="_blank" rel="noopener">Открыть Claude</a></div>
    ${mistakes()}
    <div class="row"><button id="d">Сохранить и закончить</button></div>`, "Разговор");
  $("#v").onclick = () => copy(talkPrompt(`Topic: ${WORDS[i].title} (${WORDS[i].task}).`, min, second && TALKS[i][1]));
  $("#d").onclick = () => { const p = readMistakes(); if (p) { addCards(p); finish(task); } };
}
function write(i, task) {
  const w = WORDS[i], l = LESSONS[i];
  screen(`<h1>${w.task}</h1><p>Пишите по-английски, 5–8 предложений, без переводчика. Ошибки здесь полезны: по ним видно, что учить. Попробуйте использовать тему «${l.title}».</p>
    <label for="t">Ваш текст</label><textarea id="t" lang="en" spellcheck="false">${esc(state.drafts[i] || "")}</textarea>
    <div class="row"><button id="c">Скопировать текст с запросом на проверку</button><button class="plain" id="v">Скопировать запрос для разговора</button><a class="btn plain" href="https://claude.ai/new" target="_blank" rel="noopener">Открыть Claude</a></div>
    <p class="soft small">Вставьте запрос в Claude. Для разговора включите там голосовой режим.</p>
    ${mistakes()}
    <div class="row"><button id="d">Сохранить и закончить</button></div>`, "Своя речь");
  const t = $("#t");
  t.oninput = () => { state.drafts[i] = t.value; save(); };
  $("#c").onclick = () => {
    if (!t.value.trim()) { toast("Сначала напишите текст."); return t.focus(); }
    copy(`Ты мой преподаватель английского. Мой уровень A2, родной язык русский. Задание: «${w.task}». Сейчас изучаю тему «${l.title}».

Проверь мой текст:
1. Покажи исправленный вариант. Сохрани мой смысл и простые слова.
2. Выбери 3 самые важные ошибки и коротко объясни каждую по-русски. Мелочи пропусти.
3. Дай мне 3 предложения с пропусками на эти ошибки и подожди моих ответов.
4. В конце выпиши 3 исправленных предложения с переводом для карточек.

Мой текст:
${t.value.trim()}`);
  };
  $("#v").onclick = () => copy(talkPrompt(`Topic: ${w.title} (${w.task}).`, 10));
  $("#d").onclick = () => {
    const pairs = readMistakes(); if (!pairs) return;
    if (!t.value.trim() && !pairs.length) { toast("Напишите текст или добавьте предложения из разговора."); return t.focus(); }
    addCards(pairs); finish(task);
  };
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const a = document.createElement("textarea"); a.value = text; document.body.append(a); a.select();
    const ok = document.execCommand("copy"); a.remove();
    if (!ok) return toast("Не получилось скопировать. Разрешите доступ к буферу обмена.");
  }
  toast("Скопировано. Вставьте в Claude.");
}

/* Английский вокруг */
function input(task) {
  screen(`<h1>${fast() ? "Час" : "20 минут"} живого английского</h1>
    <p>Выберите то, что вам правда интересно и где понятна большая часть. Если понятно меньше половины, возьмите проще.</p>
    <ul class="rules"><li>Первый раз слушайте без текста и ловите общий смысл.</li><li>Второй раз — с английским текстом или субтитрами.</li><li>Выпишите не больше 3 полезных фраз. Не останавливайтесь на каждом слове.</li></ul>
    <h2>Где брать</h2>
    <ul class="rules"><li><a href="https://learnenglish.britishcouncil.org/" target="_blank" rel="noopener">British Council LearnEnglish</a>: аудио и тексты по уровням. Начните с A2.</li>
    <li><a href="https://www.bbc.co.uk/learningenglish/english/features/6-minute-english" target="_blank" rel="noopener">BBC 6 Minute English</a>: короткие выпуски с текстом. Ближе к середине курса.</li>
    <li>Знакомый сериал или мультфильм с английскими субтитрами.</li></ul>
    <div class="row"><button id="d">Сделано</button></div>`, "Слушать и читать");
  $("#d").onclick = () => finish(task);
}

/* Повторение */
function review() {
  const queue = shuffle(due()), total = queue.length; let passed = 0;
  const next = () => {
    if (!queue.length) return result("Повторение закончено", `${plural(total, "карточка", "карточки", "карточек")} сегодня. Каждая вернётся перед тем, как забудется.`, "Готово", () => finish());
    const c = queue.shift();
    screen(`<div class="bar"><div style="width:${passed / total * 100}%"></div></div><p class="big">${esc(c.ru)}</p>
      <form id="f"><label for="a">Напишите по-английски или скажите вслух</label><input id="a" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
      <div class="row"><button>Показать ответ</button></div></form><div class="verdict"></div>`, `Осталось ${queue.length + 1}`);
    const a = $("#a"); a.focus();
    $("#f").onsubmit = e => {
      e.preventDefault(); a.readOnly = true; $("#f .row").remove();
      const typed = a.value.trim(), ok = Core.isRight(typed, [c.en]);
      const shown = !typed || ok ? esc(c.en) : Core.diff(typed, c.en).map(d => d.ok ? esc(d.w) : `<span class="miss">${esc(d.w)}</span>`).join(" ");
      const names = ["Не помню", "С трудом", "Помню", "Легко"];
      $(".verdict").innerHTML = `${typed ? `<p class="${ok ? "ok" : "bad"}">${ok ? "Совпадает" : "Отличается от образца"}</p>` : ""}<p class="big">${en(shown)}</p>
        <div class="grades">${names.map((n, g) => { const d = Core.nextInterval(c, g); return `<button data-g="${g}">${n}<small>${d ? "через " + d + " дн." : "ещё раз"}</small></button>`; }).join("")}</div>`;
      say(c.en);
      on("[data-g]", b => {
        const g = +b.dataset.g, upd = Core.grade(c, g);
        Object.assign(c, upd); save();
        if (g === 0) queue.push(c); else passed++;
        next();
      });
      $(`[data-g="${typed && !ok ? 0 : 2}"]`).focus();
    };
  };
  next();
}
document.addEventListener("keydown", e => { if (/^[1-4]$/.test(e.key) && !e.metaKey && !e.ctrlKey) app.querySelector(`[data-g="${e.key - 1}"]`)?.click(); });

/* Стартовый тест */
function placement() {
  let i = 0; const weak = [];
  const next = () => {
    if (i >= LESSONS.length) return placed(weak);
    const [q, a, wrong] = LESSONS[i].test;
    screen(`<div class="bar"><div style="width:${i / LESSONS.length * 100}%"></div></div><p class="big">${en(esc(q))}</p>
      <div class="opts">${shuffle([a, ...wrong]).map(o => `<button class="plain" lang="en" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>
      <div class="row"><button class="link" data-o="">Не знаю</button></div>`, `Вопрос ${i + 1} из ${LESSONS.length}`);
    on("[data-o]", b => { if (b.dataset.o !== a) weak.push(i); i++; next(); });
  };
  next();
}
function placed(weak) {
  state.tested = true; state.weak = weak; save();
  const first = weak.length ? weak[0] : 0;
  screen(`<h1>${LESSONS.length - weak.length} из ${LESSONS.length} тем знакомы</h1>
    <p>${weak.length ? "Повторить стоит эти:" : "Грамматика этого курса вам знакома. Полезнее всего будут речь и аудирование."}</p>
    ${weak.length ? `<ul class="rules">${weak.map(i => `<li>${LESSONS[i].title}</li>`).join("")}</ul>` : ""}
    <p class="soft">Тест проверяет, узнаёте ли вы форму. Использовать её в речи труднее, поэтому начать с первой темы — надёжный вариант, даже если она кажется лёгкой.</p>
    <div class="row"><button data-s="0">Начать с первой темы</button>${first ? `<button class="plain" data-s="${first}">Начать с темы ${first + 1}</button>` : ""}</div>`);
  on("[data-s]", b => { state.step = b.dataset.s * 2; state.talk = 0; state.done = {}; save(); location.hash === "#today" ? route() : location.hash = "today"; });
}

/* Разделы */
function tasksFor() {
  const second = fast() && state.step >= STEPS, i = second ? state.talk : Math.floor(state.step / 2), l = LESSONS[i], w = WORDS[i], n = due().length;
  const first = { id: "review", name: "Вспомнить карточки", about: n ? plural(n, "карточка ждёт", "карточки ждут", "карточек ждут") : "На сегодня всё повторено", min: fast() ? 20 : 10, run: review, done: !n };
  const last = { id: "input", name: "Слушать и читать", about: "То, что интересно, на своём уровне", min: fast() ? 60 : 20, run: () => input("input") };
  const speak = { id: "talk", name: "Разговор", about: second ? TALKS[i][0] : w.task, min: second ? 45 : 35, run: () => talk(i, second, "talk") };
  const dict = { id: "dictation", name: "Диктант", about: "6 предложений на слух", min: 10, run: () => dictation(i, "dictation") };
  const grammar = [{ id: "lesson", name: l.title, about: second ? "Повторить правило и упражнения" : "Грамматика и 6 упражнений", min: 15, run: () => lesson(i, "lesson") },
    { id: "shadow", name: "Повторить за диктором", about: "5 фраз вслух, можно записать себя", min: 10, run: () => shadow(i, "shadow") }];
  const phrases = [{ id: "words", name: `Фразы: ${w.title.toLowerCase()}`, about: "10 готовых фраз с примерами", min: 10, run: () => words(i, "words") }, dict,
    { id: "write", name: fast() ? "Написать" : "Написать или поговорить", about: w.task, min: 15, run: () => write(i, "write") }];
  const mid = second ? [speak, ...grammar, dict] : fast() ? [...grammar, ...phrases, speak] : state.step % 2 ? phrases : grammar;
  return [first, ...mid, last].map(t => ({ ...t, done: t.done ?? !!state.done[t.id] }));
}
const paceBox = () => `<h2>Темп</h2><p class="small soft">${fast() ? "Интенсив: около 3 часов в день. Первый месяц — весь курс, второй — разговоры и повторение." : "Спокойный: около часа в день, курс за 8 недель."}</p>
  <button class="plain" id="pace">${fast() ? "Перейти на час в день" : "Перейти на интенсив"}</button>`;
function today() {
  if (!state.tested) {
    app.innerHTML = `<div class="sheet"><p class="big">${en("I <mark>have been learning</mark> English for two months.")}</p>
      <h1>Через 8 недель вы скажете это о себе</h1>
      <p>Интенсив: около 3 часов в день, 6 дней в неделю. За первый месяц вы пройдёте весь курс, во втором будете в основном говорить. Темп можно сменить в любой день.</p>
      <p>Сначала короткий тест: 24 вопроса, по одному на тему. Если не уверены, нажимайте «Не знаю».</p>
      <div class="row"><button id="t">Пройти тест</button><button class="plain" id="z">Начать с первой темы</button></div></div>`;
    $("#t").onclick = placement;
    $("#z").onclick = () => { state.tested = true; save(); route(); };
    return;
  }
  const pos = position(), over = pos >= STEPS, map = Array.from({ length: 8 }, (_, w) => `<span>Неделя ${w + 1}</span>` + Array.from({ length: 6 }, (_, d) => { const s = w * 6 + d; return `<i class="${s < pos ? "past" : s === pos ? "now" : ""}"></i>`; }).join("")).join("");
  const side = `<section><h2 style="margin-top:0">Весь курс</h2><div class="map" role="img" aria-label="Занятие ${Math.min(pos + 1, STEPS)} из ${STEPS}">${map}</div>${paceBox()}</section>`;
  const bindPace = () => $("#pace").onclick = () => { setPace(state, fast() ? "calm" : "fast"); save(); route(); };
  if (over) {
    app.innerHTML = `<div class="home"><section><h1>Курс пройден</h1><p>Дальше держите то, что выучили: карточки каждый день, разговор и интересный английский несколько раз в неделю.</p>
      <div class="row"><button id="r" ${due().length ? "" : "disabled"}>Вспомнить карточки (${due().length})</button><button class="plain" id="t">Пройти тест ещё раз</button></div></section>${side}</div>`;
    $("#r").onclick = review; $("#t").onclick = placement; bindPace(); return;
  }
  const ts = tasksFor(), left = ts.filter(t => !t.done), min = left.reduce((s, t) => s + t.min, 0);
  app.innerHTML = `<div class="home"><section><h1>${left.length ? `Занятие ${pos + 1}` : `Занятие ${pos + 1} готово`}</h1>
    <p>${left.length ? `Осталось примерно ${plural(min, "минута", "минуты", "минут")}. ${fast() ? "Разбейте на 3–4 подхода в течение дня." : "Можно разбить на два подхода."}` : "На сегодня достаточно. Новое лучше усвоится после сна."}</p>
    <ul class="tasks">${ts.map((t, k) => `<li class="${t.done ? "done" : ""}"><button class="task" data-k="${k}" ${t.id === "review" && t.done ? "disabled" : ""}><span class="box">${t.done ? "✓" : ""}</span><span><b>${t.name}</b><span class="soft small">${t.about}</span></span><span class="soft small">${t.done ? "готово" : t.min + " мин"}</span></button></li>`).join("")}</ul>
    <div class="row"><button class="${left.length ? "link" : ""}" id="next">${left.length ? "Пропустить и перейти к следующему занятию" : "Открыть следующее занятие"}</button></div></section>${side}</div>`;
  bindPace();
  on("[data-k]", b => ts[b.dataset.k].run());
  $("#next").onclick = () => {
    if (left.length && !confirm("Перейти дальше? Невыполненные задания этого занятия останутся в разделе «Темы».")) return;
    if (!fast()) state.step++; else if (state.step < STEPS) state.step += 2; else state.talk++;
    state.done = {}; save(); route(); scrollTo(0, 0);
  };
}
function topics() {
  app.innerHTML = `<h1>Темы</h1><p>Любую тему можно открыть отдельно, это не сдвинет курс.</p><ul class="list topics">${LESSONS.map((l, i) => `<li><div><b>${i + 1}. ${l.title}</b>${state.weak.includes(i) ? `<br><span class="small bad">Ошибка в тесте</span>` : ""}<br><span class="soft small">Фразы: ${WORDS[i].title.toLowerCase()}</span></div>
    <div class="row"><button class="link" data-l="${i}">Грамматика</button><button class="link" data-w="${i}">Фразы</button><button class="link" data-d="${i}">Диктант</button><button class="link" data-p="${i}">Письмо</button></div></li>`).join("")}</ul>`;
  on("[data-l]", b => lesson(+b.dataset.l)); on("[data-w]", b => words(+b.dataset.w)); on("[data-d]", b => dictation(+b.dataset.d)); on("[data-p]", b => write(+b.dataset.p));
}
function cards() {
  const n = due().length;
  app.innerHTML = `<h1>Карточки</h1><p>${state.cards.length ? (n ? `Сегодня ${plural(n, "карточка ждёт", "карточки ждут", "карточек ждут")}.` : "На сегодня всё повторено.") : "Карточки появятся после первой темы. Можно добавить и свои фразы."}</p>
    <div class="row"><button id="r" ${n ? "" : "disabled"}>Вспомнить карточки</button></div>
    <h2>Добавить свою</h2><p class="soft">Лучше целой фразой: её проще вспомнить и сразу использовать.</p>
    <form id="f"><div class="pair"><div><label for="e">По-английски</label><input id="e" lang="en" required></div><div><label for="u">По-русски</label><input id="u" required></div></div><button class="plain">Добавить карточку</button></form>
    ${state.cards.length ? `<h2>Все карточки (${state.cards.length})</h2><ul class="list">${state.cards.map((c, i) => `<li><div>${en(esc(c.en))}<br><span class="soft small">${esc(c.ru)}</span></div><button class="link" data-x="${i}" aria-label="Удалить: ${esc(c.en)}">Удалить</button></li>`).reverse().join("")}</ul>` : ""}`;
  $("#r").onclick = review;
  $("#f").onsubmit = e => {
    e.preventDefault(); const a = $("#e").value.trim(), b = $("#u").value.trim(); if (!a || !b) return;
    const k = addCards([[a, b]]); cards(); toast(k ? "Карточка добавлена. Появится завтра." : "Такая карточка уже есть."); $("#e").focus();
  };
  on("[data-x]", b => { if (confirm("Удалить карточку?")) { state.cards.splice(b.dataset.x, 1); save(); cards(); } });
}
function progress() {
  const d = Core.dayNum(); let streak = 0;
  for (let k = state.log[d] ? d : d - 1; state.log[k]; k--) streak++;
  const solid = state.cards.filter(c => c.ivl >= 14).length;
  app.innerHTML = `<h1>Прогресс</h1><dl class="facts">
    <dt>${position()}</dt><dd>занятий позади из ${STEPS}</dd><dt>${Object.keys(state.log).length}</dt><dd>дней с практикой</dd>
    <dt>${streak}</dt><dd>дней подряд</dd><dt>${solid}</dt><dd>карточек помните две недели и дольше, всего ${state.cards.length}</dd></dl>
    <h2>Проверить уровень</h2><p>Пройдите <a href="https://www.cambridgeenglish.org/test-your-english/general-english/" target="_blank" rel="noopener">бесплатный тест Cambridge</a> сейчас, после 4-й и после 8-й недели. Ещё запишите минуту рассказа о себе в первый день и сравните с последним.</p>
    <div class="row"><button class="plain" id="t">Пройти тест по темам ещё раз</button></div>
    <h2>Копия прогресса</h2><p>Прогресс хранится только в этом браузере. Раз в неделю сохраняйте копию; с ней же можно перейти на другое устройство.</p>
    <div class="row"><button class="plain" id="x">Сохранить копию</button><button class="plain" id="m">Загрузить копию</button><input type="file" id="file" accept="application/json,.json" hidden></div>`;
  $("#t").onclick = placement;
  $("#x").onclick = () => {
    const a = document.createElement("a"), u = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: "application/json" }));
    a.href = u; a.download = `english-${new Date().toLocaleDateString("sv")}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
  };
  $("#m").onclick = () => $("#file").click();
  $("#file").onchange = async e => {
    const f = e.target.files[0]; if (!f) return; e.target.value = "";
    let s; try { s = JSON.parse(await f.text()); } catch {}
    if (!valid(s)) return toast("Это не копия прогресса. Выберите файл english-….json.");
    if (confirm("Заменить текущий прогресс данными из копии?")) { state = upgrade(s); save(); progress(); toast("Копия загружена."); }
  };
}
const pages = { today, topics, cards, progress };
function route() {
  synth?.cancel();
  const p = pages[location.hash.slice(1)] ? location.hash.slice(1) : "today";
  document.querySelectorAll("#nav a").forEach(a => a.hash === "#" + p ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  pages[p](); scrollTo(0, 0);
}
// Повторный клик по текущему разделу закрывает упражнение
document.getElementById("nav").addEventListener("click", e => { const a = e.target.closest("a"); if (a && a.hash === location.hash) route(); });
addEventListener("hashchange", route);
route();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
