// Логика без интерфейса: даты, повторения, проверка ответов.
const Core = (() => {
  const dayNum = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);

  const newCard = (en, ru, day = dayNum()) => ({ en, ru, due: day + 1, ivl: 0, ease: 2.5, reps: 0, lapses: 0 });

  // Интервальное повторение по мотивам SM-2. grade: 0 не вспомнилось, 1 с трудом, 2 вспомнилось, 3 легко
  function nextInterval(c, grade) {
    if (grade === 0) return 0;
    if (!c.ivl) return [0, 1, 1, 4][grade];
    if (grade === 1) return Math.max(c.ivl + 1, Math.round(c.ivl * 1.2));
    const good = c.ivl === 1 ? 3 : Math.max(c.ivl + 1, Math.round(c.ivl * c.ease));
    return grade === 2 ? good : Math.max(good + 1, Math.round(good * 1.3));
  }
  function grade(c, g, day = dayNum()) {
    const ivl = nextInterval(c, g);
    return { ...c, ivl, due: day + ivl, reps: c.reps + 1, lapses: c.lapses + (g === 0 ? 1 : 0),
      ease: Math.max(1.3, Math.round((c.ease + [-0.2, -0.15, 0, 0.15][g]) * 100) / 100) };
  }

  // Сокращённые и полные формы считаются одним ответом
  function norm(s) {
    return s.toLowerCase().replace(/[’‘`ʼ]/g, "'")
      .replace(/\bwon't\b/g, "will not").replace(/\b(can't|cannot)\b/g, "can not")
      .replace(/n't\b/g, " not").replace(/'m\b/g, " am").replace(/'re\b/g, " are")
      .replace(/'ve\b/g, " have").replace(/'ll\b/g, " will").replace(/'d\b/g, " would").replace(/'s\b/g, " is")
      .replace(/[^a-zа-яё0-9' ]/gi, " ").replace(/\s+/g, " ").trim();
  }
  const isRight = (given, answers) => !!norm(given) && answers.some(a => norm(a) === norm(given));

  // Какие слова эталона пропущены (наибольшая общая подпоследовательность)
  function diff(given, target) {
    const words = target.split(/\s+/), a = norm(given).split(" ").filter(Boolean), b = [], owner = [];
    words.forEach((w, k) => norm(w).split(" ").filter(Boolean).forEach(x => { b.push(x); owner.push(k); }));
    const t = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
      t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    const ok = Array(b.length).fill(false);
    for (let i = 0, j = 0; i < a.length && j < b.length;) {
      if (a[i] === b[j]) { ok[j] = true; i++; j++; } else if (t[i + 1][j] >= t[i][j + 1]) i++; else j++;
    }
    return words.map((w, k) => ({ w, ok: owner.every((o, j) => o !== k || ok[j]) }));
  }
  return { dayNum, newCard, nextInterval, grade, norm, isRight, diff };
})();
if (typeof module !== "undefined") module.exports = Core;
