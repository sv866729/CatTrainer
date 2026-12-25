import { load, save, backup, restore } from './store.js';
import { showInstallHelp } from './install.js';
import { LESSONS, WEEK_GOALS, DAILY, REPEATS, VET } from './lessons.js';

const NEED = 3; // relaxed sessions to pass a step
const SLOTS = ['Morning, before breakfast', 'Midday', 'Evening, before dinner', 'Bedtime'];
const main = document.getElementById('main'), toast = document.getElementById('toast');

/* Dates are local days written as YYYY-MM-DD. */
const pad = (n) => String(n).padStart(2, '0');
const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const day = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const add = (k, n) => { const d = day(k); d.setDate(d.getDate() + n); return key(d); };
const between = (a, b) => Math.round((day(b) - day(a)) / 864e5);
const show = (k, o = { month: 'short', day: 'numeric' }) => day(k).toLocaleDateString(undefined, o);
const today = () => key(new Date());
const isDay = (k) => /^\d{4}-\d\d-\d\d$/.test(k) && key(day(k)) === k;

/* State, repaired on load so an old or damaged backup cannot break the app. */
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
function read() {
  const s = obj(load('state', {}));
  if (!isDay(s.start)) s.start = today();
  if (!isDay(s.born)) s.born = add(s.start, -61); // about two months old
  for (const k of ['lessons', 'days', 'repeats', 'vet']) s[k] = obj(s[k]);
  for (const l of LESSONS) {
    const p = obj(s.lessons[l.id]), whole = (n, max) => Math.min(Math.max(Math.trunc(Number(n)) || 0, 0), max);
    s.lessons[l.id] = { step: whole(p.step, l.steps.length), good: whole(p.good, NEED - 1), off: !!p.off, early: !!p.early, last: isDay(p.last) ? p.last : '' };
  }
  for (const [k, d] of Object.entries(s.days)) {
    if (!isDay(k)) { delete s.days[k]; continue; }
    s.days[k] = { plan: (Array.isArray(d?.plan) ? d.plan : []).filter((x) => LESSONS.some((l) => l.id === x?.id)), care: obj(d?.care) };
  }
  for (const k of ['repeats', 'vet']) for (const [id, v] of Object.entries(s[k])) if (!isDay(v)) delete s[k][id];
  return s;
}
let state = read();
const store = () => { if (!save('state', state)) say('Could not save. Your device may be out of space.'); };

const lesson = (id) => LESSONS.find((l) => l.id === id);
const prog = (id) => state.lessons[id];
const done = (l) => prog(l.id).step >= l.steps.length;
const week = () => Math.max(1, Math.floor(between(state.start, today()) / 7) + 1);
function status(l) {
  const p = prog(l.id);
  if (p.off) return 'off';
  if (done(l)) return 'done';
  if (p.early || p.step || p.good) return 'on';
  if (l.week > week()) return 'later';
  return l.after && !done(lesson(l.after)) ? 'waiting' : 'on';
}

/* Pick the lessons that have waited longest. Finished ones come back now and then. */
function planToday() {
  const t = today();
  const d = (state.days[t] ??= { plan: [], care: {} });
  d.plan = d.plan.filter((x) => x.r || !['off', 'later', 'waiting'].includes(status(lesson(x.id))));
  const room = SLOTS.length - d.plan.length;
  if (room > 0) {
    const score = (l) => (prog(l.id).last ? Math.min(between(prog(l.id).last, t), 30) : 4) * (done(l) ? 0.2 : 1);
    const free = LESSONS.filter((l) => ['on', 'done'].includes(status(l)) && !d.plan.some((x) => x.id === l.id));
    d.plan.push(...free.sort((a, b) => score(b) - score(a)).slice(0, room).map((l) => ({ id: l.id })));
  }
  return d;
}

function record(id, r) {
  const before = JSON.stringify(state), l = lesson(id), p = prog(id), d = planToday();
  let note = 'Saved. Same step next time.';
  if (!done(l)) {
    if (r === 'good' && ++p.good >= NEED) {
      p.step++; p.good = 0;
      note = done(l) ? `Rusty finished “${l.name}”!` : 'Rusty earned a stripe. On to the next step.';
    } else if (r === 'good') note = `Good session. ${NEED - p.good} more to pass this step.`;
    else if (r === 'scared') {
      note = p.step ? 'We will go back one step. That is normal.' : 'We will keep this step, shorter and easier.';
      p.step = Math.max(0, p.step - 1); p.good = 0;
    }
  } else if (r === 'scared') {
    p.step = l.steps.length - 1; p.good = 0; note = 'We will practice the last step again.';
  }
  p.last = today();
  const slot = d.plan.find((x) => x.id === id && !x.r);
  if (slot) slot.r = r;
  store();
  location.hash = '#today';
  draw();
  say(note, before);
}

/* Small pieces of page */
const ageWeeks = () => Math.max(0, Math.floor(between(state.born, today()) / 7));
const stripes = (n, of, label) => `<span class="stripes" role="img" aria-label="${label}">${Array.from({ length: of }, (_, i) => `<i class="${i < n ? 'in' : ''}"></i>`).join('')}</span>`;
const stepStripes = (l) => stripes(prog(l.id).step, l.steps.length, `${prog(l.id).step} of ${l.steps.length} steps passed`);
const check = (act, id, on, name, note) => `<li><button class="check" type="button" data-act="${act}" data-id="${id}" aria-pressed="${on}"><span class="box" aria-hidden="true"></span><span><b>${name}</b><small>${note}</small></span></button></li>`;
const due = (r) => (state.repeats[r[0]] ? add(state.repeats[r[0]], r[2]) : add(state.start, r[2]));
const when = (k) => { const n = between(today(), k); return n < 0 ? `Was due ${show(k)}` : n === 0 ? 'Due today' : n === 1 ? 'Due tomorrow' : `Due ${show(k)}`; };
const repeatRow = (r) => check('repeat', r[0], state.repeats[r[0]] === today(), r[1], `${state.repeats[r[0]] === today() ? `Done. Next ${show(due(r))}` : when(due(r))}. ${r[3]}`);
const vetDay = (v) => add(state.born, v[1] * 7);
const vetRow = (v) => check('vet', v[0], !!state.vet[v[0]], v[2], `${state.vet[v[0]] ? `Done ${show(state.vet[v[0]])}` : `Around ${show(vetDay(v))}, at ${v[1]} weeks old`}. ${v[3]}`);

const pages = {
  today() {
    const d = planToday(), did = d.plan.filter((x) => x.r).length;
    store();
    const next = d.plan.findIndex((x) => !x.r);
    const rows = d.plan.map((x, i) => {
      const l = lesson(x.id), step = l.steps[Math.min(prog(x.id).step, l.steps.length - 1)];
      const word = { good: 'Went well', more: 'Needs practice', scared: 'Too much today' }[x.r];
      return `<li><a class="session ${x.r ? 'did' : ''} ${i === next ? 'next' : ''}" href="#lesson/${l.id}"><small>${SLOTS[i]}</small><b>${l.name}</b><span>${word || (done(l) ? 'Quick refresher' : step[0])}</span></a></li>`;
    }).join('');
    const soon = REPEATS.filter((r) => due(r) <= today() || state.repeats[r[0]] === today());
    const vet = VET.filter((v) => !state.vet[v[0]] && vetDay(v) <= add(today(), 7));
    const passed = LESSONS.reduce((n, l) => n + prog(l.id).step, 0), all = LESSONS.reduce((n, l) => n + l.steps.length, 0);
    const w = week();
    return `<p class="when">${show(today(), { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      <h1 tabindex="-1">${did && did === d.plan.length ? 'Rusty is done for today' : 'Rusty’s day'}</h1>
      <div class="band"><svg viewBox="0 0 120 100" aria-hidden="true"><use href="#cat"/></svg>
        <div><b>${w <= 12 ? `Week ${w} of 12` : 'Keeping it up'}</b><span>${w <= 12 ? WEEK_GOALS[w - 1] : 'Short refreshers and any steps left'}</span><span>${ageWeeks()} weeks old, ${passed} of ${all} stripes earned</span></div></div>
      <h2>Training <small>2 to 5 minutes each</small></h2>
      ${rows ? `<ol class="plain">${rows}</ol>` : '<p>No lessons are on. Turn some on in Lessons.</p>'}
      ${vet.length ? `<h2>Vet</h2><ul class="plain">${vet.map(vetRow).join('')}</ul>` : ''}
      <h2>Daily care</h2><ul class="plain">${DAILY.map((c) => check('care', c[0], !!d.care[c[0]], c[1], c[2])).join('')}${soon.map(repeatRow).join('')}</ul>`;
  },
  lessons() {
    const groups = [['on', 'Working on now'], ['waiting', 'Waiting on another lesson'], ['later', 'Coming up'], ['done', 'Finished'], ['off', 'Turned off']];
    return `<h1 tabindex="-1">Lessons</h1><p>Rusty earns one stripe for each step he passes.</p>${groups.map(([s, title]) => {
      const some = LESSONS.filter((l) => status(l) === s);
      return some.length ? `<h2>${title}</h2><ul class="plain">${some.map((l) => `<li><a class="card" href="#lesson/${l.id}"><b>${l.name}</b><small>${s === 'later' ? `Starts week ${l.week}` : s === 'waiting' ? `After “${lesson(l.after).name}”` : s === 'done' ? 'All steps passed' : s === 'off' ? 'Not in his schedule' : l.steps[prog(l.id).step][0]}</small>${stepStripes(l)}</a></li>`).join('')}</ul>` : '';
    }).join('')}`;
  },
  lesson(id) {
    const l = lesson(id);
    if (!l) return pages.lessons();
    const p = prog(id), s = status(l), at = Math.min(p.step, l.steps.length - 1), step = l.steps[at];
    return `<a class="back" href="#lessons">‹ All lessons</a><h1 tabindex="-1">${l.name}</h1>${stepStripes(l)}<p>${l.why}</p>
      ${l.before ? `<p class="warn">${l.before}</p>` : ''}
      ${s === 'later' || s === 'waiting' ? `<p>${s === 'later' ? `This starts in week ${l.week}.` : `This starts after “${lesson(l.after).name}”.`}</p><button class="quiet" type="button" data-act="early" data-id="${id}">Start this now</button>` : ''}
      ${s === 'off' ? `<button type="button" data-act="toggle" data-id="${id}">Turn this lesson on</button>` : ''}
      <section class="step"><p class="when">${done(l) ? 'Refresher' : `Step ${at + 1} of ${l.steps.length}`}</p><h2>${step[0]}</h2><ol>${step[1].map((x) => `<li>${x}</li>`).join('')}</ol><p><b>He is ready to move on when:</b> ${step[2]}</p>${done(l) ? '' : `<p>${p.good} of ${NEED} relaxed sessions so far.</p>`}</section>
      ${s === 'on' || s === 'done' ? `<h2>How did it go?</h2><div class="answers"><button type="button" data-act="record" data-r="good" data-id="${id}">He was relaxed</button><button class="quiet" type="button" data-act="record" data-r="more" data-id="${id}">He needs more practice</button><button class="quiet" type="button" data-act="record" data-r="scared" data-id="${id}">He was scared or upset</button></div>` : ''}
      <p class="tip">${l.tip}</p>
      <h2>All steps</h2><ul class="plain steps">${l.steps.map((x, i) => `<li><button type="button" data-act="jump" data-id="${id}" data-i="${i}" ${i === p.step ? 'aria-current="step"' : ''}><b>${i + 1}. ${x[0]}</b><small>${i < p.step ? 'Passed. Tap to go back to it' : i === p.step ? 'You are here' : 'Tap to skip ahead to it'}</small></button></li>`).join('')}</ul>
      ${s === 'off' ? '' : `<button class="quiet" type="button" data-act="toggle" data-id="${id}">Turn this lesson off</button>`}`;
  },
  plan() {
    const w = week();
    return `<h1 tabindex="-1">12-week plan</h1><p>Weeks show when lessons start. Rusty sets the pace after that, so do not worry if one takes longer.</p>
      <ol class="plain weeks">${WEEK_GOALS.map((g, i) => {
        const from = add(state.start, i * 7), to = add(from, 6), fresh = LESSONS.filter((l) => l.week === i + 1);
        const vet = VET.filter((v) => { const k = vetDay(v); return (k >= from || i === 0) && k <= to; });
        return `<li class="${i + 1 === w ? 'now' : ''}"><small>Week ${i + 1}, ${show(from)} to ${show(to)}${i + 1 === w ? ' (this week)' : ''}</small><b>${g}</b>${fresh.length ? `<span>New: ${fresh.map((l) => `<a href="#lesson/${l.id}">${l.name}</a>`).join("&nbsp; ")}</span>` : '<span>Keep working on open lessons</span>'}${vet.length ? `<span>Vet: ${vet.map((v) => v[2]).join(', ')}</span>` : ''}</li>`;
      }).join('')}</ol>
      <h2>Phone reminders</h2><p>This adds four training reminders a day to your calendar for 12 weeks, at 8:00, 1:00, 6:00 and 8:30. You can change the times there.</p><a class="button" href="reminders.ics">Add reminders to calendar</a>`;
  },
  care() {
    return `<h1 tabindex="-1">Care</h1><h2>Vet visits</h2><p>Dates are a guide. Your vet’s schedule comes first.</p><ul class="plain">${VET.map(vetRow).join('')}</ul>
      <h2>Regular jobs</h2><ul class="plain">${REPEATS.map(repeatRow).join('')}</ul>
      <h2>His room</h2><ul class="dots"><li>Keep food and water well away from the litter box.</li><li>Tie up blind cords and hide electric cables.</li><li>Fit window screens firmly and remove small things he could swallow.</li><li>Check the washer and dryer before you start them.</li></ul>
      <h2>Reading Rusty</h2><p><b>Happy:</b> tail up, slow blinks, loose body, kneading.</p><p><b>Stop now:</b> flat ears, swishing tail, crouching, wide eyes, hissing.</p><p>Never hit, shout or rub his nose in a mess. He will not link it to what he did, and he will trust you less.</p>`;
  },
  help() {
    return `<h1 tabindex="-1">Help</h1><section class="step urgent"><h2>Call a vet right away if he</h2><ul class="dots"><li>Strains to pee or cannot pee</li><li>Has trouble breathing, collapses or has a seizure</li><li>Has not eaten for 12 hours, or is limp or cold</li><li>Keeps vomiting or has bloody diarrhea</li><li>Swallowed string or something poisonous</li></ul>
      <p><b>Poison help, US, day and night. A fee may apply.</b></p><a class="button" href="tel:+18884264435">ASPCA: (888) 426-4435</a><a class="button" href="tel:+18557647661">Pet Poison Helpline: <span class="nowrap">(855) 764-7661</span></a></section>
      <h2>Never in reach</h2><p>Lilies (even the pollen or vase water), human medicine, antifreeze, essential oils, onion, garlic, grapes, chocolate, string, and flea products made for dogs.</p>
      <h2>Rusty’s dates</h2><label>Birthday (a guess is fine)<input type="date" id="born" value="${state.born}" max="${today()}"></label><label>Training started<input type="date" id="start" value="${state.start}" max="${today()}"></label>
      <h2>Backup</h2><p>Everything is saved only on this device. Save a copy before you delete the app or change phones.</p><button class="quiet" type="button" data-act="backup">Save a backup</button><label>Restore a backup<input type="file" id="restore" accept=".json,application/json"></label>
      <p class="tip">This app gives general advice. It does not replace your vet.</p>`;
  },
};

let shown = '';
function draw() {
  const hash = location.hash.slice(1) || 'today', [name, id] = hash.split('/');
  const page = Object.hasOwn(pages, name) ? name : 'today';
  const a = document.activeElement, same = shown === hash;
  const back = same && a?.dataset?.act ? `[data-act="${a.dataset.act}"][data-id="${a.dataset.id}"]` : '';
  main.innerHTML = pages[page](id);
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === `#${page === 'lesson' ? 'lessons' : page}`) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  }
  if (back) main.querySelector(back)?.focus({ preventScroll: true });
  else if (!same && shown) { scrollTo(0, 0); main.querySelector('h1')?.focus({ preventScroll: true }); }
  shown = hash;
}

let timer = 0;
function say(text, before) {
  toast.replaceChildren(Object.assign(document.createElement('span'), { textContent: text }));
  if (before) {
    const undo = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Undo' });
    undo.addEventListener('click', () => { state = JSON.parse(before); store(); draw(); toast.hidden = true; });
    toast.append(undo);
  }
  toast.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => { toast.hidden = true; }, 7000);
}

async function saveBackup() {
  const file = new File([backup()], `rusty-backup-${today()}.json`, { type: 'application/json' });
  if (navigator.maxTouchPoints && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return; } catch (error) { if (error.name === 'AbortError') return; }
  }
  const url = URL.createObjectURL(file);
  Object.assign(document.createElement('a'), { href: url, download: file.name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

const flip = (box, id) => { if (box[id]) delete box[id]; else box[id] = today(); };
main.addEventListener('click', (event) => {
  const b = event.target.closest('[data-act]');
  if (!b) return;
  const { act, id } = b.dataset, before = JSON.stringify(state);
  if (act === 'record') return record(id, b.dataset.r);
  if (act === 'backup') return void saveBackup();
  if (act === 'care') flip(planToday().care, id);
  if (act === 'vet') flip(state.vet, id);
  if (act === 'repeat') { if (state.repeats[id] === today()) delete state.repeats[id]; else state.repeats[id] = today(); }
  if (act === 'early') prog(id).early = true;
  if (act === 'toggle') prog(id).off = !prog(id).off;
  if (act === 'jump') { if (+b.dataset.i === prog(id).step) return; Object.assign(prog(id), { step: +b.dataset.i, good: 0, early: true }); }
  store();
  draw();
  if (act === 'jump') { scrollTo(0, 0); say('Moved to that step.', before); }
});
main.addEventListener('change', async ({ target }) => {
  if (target.id === 'born' || target.id === 'start') {
    if (!isDay(target.value) || target.value > today()) { say('Pick a date that is not in the future.'); target.value = state[target.id]; return; }
    state[target.id] = target.value; store(); say('Saved.');
  }
  if (target.id === 'restore' && target.files[0]) {
    try { restore(await target.files[0].text()); state = read(); store(); draw(); say('Backup restored.'); } catch { say('That file is not a backup from this app.'); }
  }
});
addEventListener('hashchange', draw);
let drawnOn = today();
document.addEventListener('visibilitychange', () => { if (!document.hidden && drawnOn !== today()) { drawnOn = today(); draw(); } });
draw();

showInstallHelp();
navigator.serviceWorker?.register('sw.js').catch((error) => console.warn('Offline copy is off:', error));
