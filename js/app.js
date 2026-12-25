import { load, save, backup, restore } from './store.js';
import { showInstallHelp } from './install.js';
import { LESSONS, TRACKS, HELPS, DAILY, REPEATS, VET } from './lessons.js';

const NEED = 2; // good practices to pass a step
const WEEKS = 16;
const REVIEW = [7, 14, 30]; // days until a finished lesson comes back, longer each time it goes well
const SLOTS = { am: 'Morning', pm: 'Night' };
const RESULTS = { good: 'He did great', more: 'Not quite yet', scared: 'He got scared' };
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

const lesson = (id) => LESSONS.find((l) => l.id === id);

/* State, repaired on load so an old or damaged backup cannot break the app.
   log holds one entry per practice: { d: day, slot: am, pm or x (extra), id, step, r: result }.
   A set entry moves a lesson to a step by hand. */
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const whole = (n, max) => Math.min(Math.max(Math.trunc(Number(n)) || 0, 0), max);
function read() {
  const s = obj(load('state', {}));
  if (!isDay(s.start)) s.start = today();
  if (!isDay(s.born)) s.born = add(s.start, -61); // about two months old
  for (const k of ['days', 'repeats', 'vet']) s[k] = obj(s[k]);
  s.log = Array.isArray(s.log) ? s.log : [];
  if (s.lessons) { // the first version kept only the step reached and the good practices on it
    for (const [id, p] of Object.entries(obj(s.lessons))) {
      const l = lesson(id), step = l && whole(p?.step, l.steps.length);
      if (step) s.log.push({ d: s.start, slot: 'set', id, step });
      if (l && step < l.steps.length && p?.good > 0) s.log.push({ d: s.start, slot: 'x', id, step, r: 'good' });
    }
    delete s.lessons;
  }
  s.log = s.log.filter((x) => isDay(x?.d) && lesson(x.id) && Number.isInteger(x.step) && x.step >= 0 && (x.slot === 'set' ? x.step <= lesson(x.id).steps.length : ['am', 'pm', 'x'].includes(x.slot) && x.step < lesson(x.id).steps.length && Object.hasOwn(RESULTS, x.r)));
  for (const [k, d] of Object.entries(s.days)) { if (isDay(k)) s.days[k] = { care: obj(d?.care) }; else delete s.days[k]; }
  for (const k of ['repeats', 'vet']) for (const [id, v] of Object.entries(s[k])) if (!isDay(v)) delete s[k][id];
  return s;
}
let state = read();
save('state', state);
const store = () => { if (!save('state', state)) say('Could not save. Your device may be out of space.'); };

/* Lessons start by the calendar and close only when every step is passed. */
const entry = (d, slot) => state.log.find((x) => x.d === d && x.slot === slot);
const starts = (id) => add(state.start, ((TRACKS.am[id] || TRACKS.pm[id]) - 1) * 7);
function prog(id) { // replay the log: two good ones pass a step, a scary one goes back a step.
  // Once finished, a review that goes badly opens the last step again.
  const of = lesson(id).steps.length;
  let step = 0, good = 0, reviews = 0;
  for (const x of state.log.filter((e) => e.id === id).sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0))) {
    if (x.slot === 'set') { step = x.step; good = 0; }
    else if (step >= of) { if (x.r === 'good') reviews++; else { step = of - 1; good = x.r === 'more' ? NEED - 1 : 0; reviews = 0; } }
    else if (x.r === 'good' && x.step === step) { if (++good >= NEED) { step++; good = 0; } }
    else if (x.r === 'scared') { step = Math.max(0, Math.min(step, x.step) - 1); good = 0; }
  }
  return { step, good, reviews };
}
const done = (l) => prog(l.id).step >= l.steps.length;
const current = (l) => Math.min(prog(l.id).step, l.steps.length - 1);
const isOpen = (l, d) => !done(l) && (starts(l.id) <= d || state.log.some((x) => x.id === l.id && x.d <= d));
const lastDay = (id, d) => state.log.reduce((m, x) => (x.id === id && x.slot !== 'set' && x.d < d && x.d > m ? x.d : m), '');

const reviewDay = (l) => add(lastDay(l.id, '9999') || today(), REVIEW[Math.min(prog(l.id).reviews, REVIEW.length - 1)]);

/* Today's practice: the open lesson that has waited longest. Finished lessons come back when due,
   at most every other day while others are open. With none open, everything is review. */
function planned(d, slot) {
  const saved = entry(d, slot);
  if (saved) return saved;
  const other = slot === 'am' ? 'pm' : 'am', taken = entry(d, other)?.id || (slot === 'pm' ? planned(d, 'am').id : '');
  const pick = (ids, ok) => ids.map(lesson).filter((l) => l.id !== taken && ok(l)).sort((a, b) => (lastDay(a.id, d) < lastDay(b.id, d) ? -1 : lastDay(a.id, d) > lastDay(b.id, d) ? 1 : 0))[0];
  const mine = Object.keys(TRACKS[slot]), theirs = Object.keys(TRACKS[other]), open = (l) => isOpen(l, d), ready = (l) => open(l) && (!HELPS[l.id] || done(lesson(HELPS[l.id])));
  const resting = state.log.some((x) => x.review && (x.d === add(d, -1) || x.d === d)) || (slot === 'pm' && !entry(d, 'am') && planned(d, 'am').review);
  const old = !resting && pick(mine, (l) => done(l) && reviewDay(l) <= d);
  const l = old || pick(mine, ready) || pick(theirs, ready) || pick(mine, open) || pick(theirs, open) || pick(mine, done) || pick(theirs, done) || lesson(mine[0]);
  return { id: l.id, step: current(l), review: done(l) };
}

function record(d, slot, id, step, r) {
  const before = JSON.stringify(state), l = lesson(id), was = prog(id).step, item = { d, slot, id, step, r, ...(done(l) && { review: true }) };
  const at = slot === 'x' ? -1 : state.log.findIndex((x) => x.d === d && x.slot === slot);
  if (at >= 0) state.log[at] = item; else state.log.push(item);
  store();
  location.hash = slot === 'x' ? `#lesson/${id}` : d === today() ? '#today' : `#today/${d}`;
  draw();
  const p = prog(id);
  say(p.step > was ? (done(l) ? `Rusty finished “${l.name}”!` : `Step passed! Next: “${l.steps[p.step][0]}”.`)
    : p.step < was ? `Saved. Next time, back to “${l.steps[p.step][0]}”. That is normal.`
      : r === 'good' && !done(l) ? 'Saved. Half a stripe! One more good practice passes this step.' : r === 'scared' ? 'Saved. Give him a break, and keep the next one shorter.' : r === 'good' && was >= l.steps.length ? 'Saved. He still remembers!' : 'Saved.', before);
}

/* Small pieces of page */
const ageWeeks = () => Math.max(0, Math.floor(between(state.born, today()) / 7));
const stripes = (l) => `<span class="stripes" role="img" aria-label="${prog(l.id).step} of ${l.steps.length} stripes earned">${l.steps.map((_, i) => `<i class="${i < prog(l.id).step ? 'in' : i === prog(l.id).step && prog(l.id).good ? 'half' : ''}"></i>`).join('')}</span>`;
const check = (act, id, on, name, note) => `<li><button class="check" type="button" data-act="${act}" data-id="${id}" aria-pressed="${on}"><span class="box" aria-hidden="true"></span><span><b>${name}</b><small>${note}</small></span></button></li>`;
const due = (r) => (state.repeats[r[0]] ? add(state.repeats[r[0]], r[2]) : add(state.start, r[2]));
const when = (k) => { const n = between(today(), k); return n < 0 ? `Was due ${show(k)}` : n === 0 ? 'Due today' : n === 1 ? 'Due tomorrow' : `Due ${show(k)}`; };
const repeatRow = (r) => check('repeat', r[0], state.repeats[r[0]] === today(), r[1], `${state.repeats[r[0]] === today() ? `Done. Next ${show(due(r))}` : when(due(r))}. ${r[3]}`);
const vetDay = (v) => add(state.born, v[1] * 7);
const vetRow = (v) => check('vet', v[0], !!state.vet[v[0]], v[2], `${state.vet[v[0]] ? `Done ${show(state.vet[v[0]])}` : `Around ${show(vetDay(v))}, at ${v[1]} weeks old`}. ${v[3]}`);

const howTo = `<ol><li><b>Two practices a day,</b> one in the morning and one at night. Tap one to see what to do. It takes 2 to 5 minutes.</li><li><b>Tap how it went.</b> Each good practice fills half a stripe. After ${NEED}, he passes that step. Then the app shows you the next step.</li><li><b>New lessons start on set dates.</b> Each lesson stays open until he passes all its steps, however long that takes.</li><li><b>Reviews keep him from forgetting.</b> Finished lessons come back after 1 week, then 2 weeks, then about once a month.</li></ol>`;

/* The three answers, each with what the app will do next. */
function answers(l, step) {
  const p = prog(l.id), fin = done(l), on = step === p.step;
  return [
    ['good', fin || !on ? 'Keeps his skill fresh' : p.good + 1 < NEED ? `Good practice ${p.good + 1} of ${NEED}. Fills half a stripe` : step + 1 < l.steps.length ? 'He passes this step and moves up' : 'He passes the last step'],
    ['more', fin ? 'Opens this lesson again for more practice' : 'Same step again next time'],
    ['scared', fin ? 'Opens this lesson again, starting gently' : p.step ? 'Goes back one step, to something easier' : 'Same step next time, but shorter'],
  ];
}

/* One step: what to do, then how it went. slot x means extra practice. */
function stepPage(d, slot, id, step) {
  const l = lesson(id), [title, todo, goal] = l.steps[step], did = slot === 'x' ? null : entry(d, slot), p = prog(id), helper = HELPS[id] && lesson(HELPS[id]);
  return `<a class="back" href="${slot === 'x' ? `#lesson/${id}` : `#today${d === today() ? '' : `/${d}`}`}">‹ Back</a>
    <p class="when">${slot === 'x' ? 'Extra practice' : `${SLOTS[slot]} practice, ${show(d)}`}</p><h1 tabindex="-1">${title}</h1>
    <p>${l.name}, step ${step + 1} of ${l.steps.length}${done(l) ? ' (review)' : ''}</p>
    ${l.before ? `<p class="warn"><b>First:</b> ${l.before}</p>` : ''}
    ${helper && !done(helper) ? `<p class="warn">Rusty has not finished <a href="#lesson/${helper.id}">${helper.name}</a> yet. Practice that first, and go extra slowly here.</p>` : ''}
    <section class="step"><h2>Do this now</h2><ol class="do">${todo.map((x) => `<li>${x}</li>`).join('')}</ol><p class="goal"><b>It went well if:</b> ${goal}</p></section>
    <h2>${did ? 'You saved this. Tap to change it' : 'Done? Tap how it went'}</h2><div class="answers">${answers(l, step).map(([r, note]) => `<button class="${(did ? did.r === r : r === 'good') ? '' : 'quiet'}" type="button" data-act="record" data-id="${id}" data-r="${r}" data-d="${d}" data-slot="${slot}" data-step="${step}" ${did ? `aria-pressed="${did.r === r}"` : ''}><b>${RESULTS[r]}</b>${did ? '' : `<small>${note}</small>`}</button>`).join('')}</div>
    ${step === p.step ? `<p class="tip">Good practices on this step so far: ${p.good} of ${NEED}</p>` : ''}
    <h2>Good to know</h2><p>${l.tip}</p>
    ${slot === 'x' ? '' : `<p><a href="#lesson/${id}">See the whole “${l.name}” lesson</a></p>`}`;
}

const pages = {
  today(on) {
    const t = today(), d = isDay(on || '') && on >= state.start && on < t ? on : t, live = d === t, w = Math.floor(between(state.start, d) / 7) + 1;
    const next = live ? Object.keys(SLOTS).find((k) => !entry(d, k)) : '';
    const rows = Object.keys(SLOTS).map((k) => {
      const x = planned(d, k), did = entry(d, k), l = lesson(x.id);
      const line = did ? `✓ ${RESULTS[did.r]}` : done(l) ? 'Quick review, so he remembers' : `Step ${x.step + 1} of ${l.steps.length}: ${l.steps[x.step][0]}`;
      return `<li><a class="session ${did ? 'did' : ''} ${k === next ? 'next' : ''}" href="#practice/${d}/${k}"><small>${SLOTS[k]}${!live && !did ? ', nothing saved' : ''}</small><b>${l.name}</b><span>${line}</span></a></li>`;
    }).join('');
    const soon = REPEATS.filter((r) => due(r) <= t || state.repeats[r[0]] === t);
    const vet = VET.filter((v) => !state.vet[v[0]] && vetDay(v) <= add(t, 7));
    const all = LESSONS.reduce((sum, l) => sum + l.steps.length, 0), got = LESSONS.reduce((sum, l) => sum + prog(l.id).step, 0);
    const fresh = LESSONS.filter((l) => starts(l.id) > t).sort((a, b) => (starts(a.id) < starts(b.id) ? -1 : 1))[0];
    const to = (k) => (k === t ? '#today' : `#today/${k}`);
    return `<p class="when">${show(d, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      <h1 tabindex="-1">${!live ? 'Looking back' : next ? 'Rusty’s day' : 'Rusty is done for today'}</h1>
      <div class="band"><svg viewBox="0 0 120 100" aria-hidden="true"><use href="#cat"/></svg>
        <div><b>${w <= WEEKS ? `Week ${w} of ${WEEKS}` : 'Keeping him trained'}</b><span>${got} of ${all} stripes earned</span><span>${ageWeeks()} weeks old</span></div></div>
      ${state.knows2 ? '' : `<section class="step how"><h2>How it works</h2>${howTo}<button type="button" data-act="knows" data-id="x">Got it</button></section>`}
      <h2>Training <small>2 to 5 minutes each</small></h2><ol class="plain">${rows}</ol>
      <div class="days">${d > state.start ? `<a href="${to(add(d, -1))}">‹ ${show(add(d, -1))}</a>` : '<span></span>'}${live ? '' : `<a href="${to(add(d, 1))}">${show(add(d, 1))} ›</a>`}</div>
      ${live && fresh ? `<p class="tip">Next new lesson: <a href="#lesson/${fresh.id}">${fresh.name}</a>, ${show(starts(fresh.id))}</p>` : ''}
      ${live && vet.length ? `<h2>Vet</h2><ul class="plain">${vet.map(vetRow).join('')}</ul>` : ''}
      <h2>Daily care</h2><ul class="plain">${DAILY.map((c) => check('care', c[0], !!state.days[d]?.care[c[0]], c[1], c[2]).replace('<button', `<button data-d="${d}"`)).join('')}${live ? soon.map(repeatRow).join('') : ''}</ul>`;
  },
  practice(d, slot) {
    if (!isDay(d || '') || d < state.start || d > today() || !Object.hasOwn(SLOTS, slot || '')) return pages.today();
    const x = planned(d, slot);
    return stepPage(d, slot, x.id, x.step);
  },
  extra(id) { return lesson(id) ? stepPage(today(), 'x', id, current(lesson(id))) : pages.lessons(); },
  lessons() {
    const t = today(), kind = (l) => (done(l) ? 'done' : isOpen(l, t) ? 'open' : 'later');
    return `<h1 tabindex="-1">Lessons</h1><p>Lessons open on set dates and stay open until Rusty passes every step. One good practice fills half a stripe. Two fill it, and he passes that step.</p>${[['open', 'Open now'], ['later', 'Coming up'], ['done', 'Finished']].map(([k, title]) => {
      const some = LESSONS.filter((l) => kind(l) === k).sort((a, b) => (starts(a.id) < starts(b.id) ? -1 : starts(a.id) > starts(b.id) ? 1 : 0));
      return some.length ? `<h2>${title}</h2><ul class="plain">${some.map((l) => `<li><a class="card" href="#lesson/${l.id}"><b>${l.name}</b><small>${k === 'later' ? `Starts ${show(starts(l.id))}` : k === 'done' ? `Next review around ${show(reviewDay(l) < t ? t : reviewDay(l))}` : `Now on step ${prog(l.id).step + 1} of ${l.steps.length}: ${l.steps[current(l)][0]}`}</small>${k !== 'done' && prog(l.id).good ? `<span class="count">✓ ${prog(l.id).good} of ${NEED} good practices on this step</span>` : ''}${stripes(l)}</a></li>`).join('')}</ul>` : '';
    }).join('')}`;
  },
  lesson(id) {
    const l = lesson(id);
    if (!l) return pages.lessons();
    const p = prog(id), open = isOpen(l, today());
    return `<a class="back" href="#lessons">‹ All lessons</a><h1 tabindex="-1">${l.name}</h1><p>${l.why}</p>
      ${l.before ? `<p class="warn">${l.before}</p>` : ''}
      <p>${done(l) ? `Finished. It comes back for a quick review around ${show(reviewDay(l) < today() ? today() : reviewDay(l))}, so he does not forget.` : open ? 'Open now. It stays open until he passes every step.' : `Starts ${show(starts(id))}. You can start early with an extra practice.`}</p>
      ${HELPS[id] && !done(lesson(HELPS[id])) ? `<p>It joins your daily plan once he finishes <a href="#lesson/${HELPS[id]}">${lesson(HELPS[id]).name}</a>.</p>` : ''}
      <a class="button" href="#extra/${id}">${done(l) ? 'Review this lesson' : `Practice step ${p.step + 1} now`}</a>
      <h2>The steps, in order</h2>
      <ol class="plain path">${l.steps.map((x, i) => `<li class="${i < p.step ? 'past' : i === p.step ? 'here' : ''}" ${i === p.step ? 'aria-current="step"' : ''}><b>${i + 1}. ${x[0]}</b><small>${i < p.step ? 'Passed' : i === p.step ? `You are here, ${p.good} of ${NEED} good practices` : 'Later'}</small></li>`).join('')}</ol>
      <details><summary>On the wrong step? Change it</summary><p>Tap the step you want to practice.</p><div class="answers">${l.steps.map((x, i) => `<button class="quiet" type="button" data-act="jump" data-id="${id}" data-step="${i}">${i + 1}. ${x[0]}</button>`).join('')}</div></details>
      <h2>Good to know</h2><p>${l.tip}</p>`;
  },
  plan() {
    const now = Math.floor(between(state.start, today()) / 7);
    return `<h1 tabindex="-1">${WEEKS}-week plan</h1><p>This shows when new lessons start. Older ones keep going until Rusty passes them, so nothing gets cut short.</p>
      ${Array.from({ length: WEEKS }, (_, w) => {
        const from = add(state.start, w * 7), to = add(from, 6), fresh = LESSONS.filter((l) => starts(l.id) === from);
        const vet = VET.filter((v) => { const k = vetDay(v); return (k >= from || w === 0) && k <= to; }).map((v) => v[2]);
        const count = state.log.filter((x) => x.slot in SLOTS && x.d >= from && x.d <= to).length;
        return `<section class="week ${w === now ? 'now' : ''}"><h2>Week ${w + 1}${w === now ? ', this week' : ''}</h2><small>${show(from)} to ${show(to)}${w <= now ? `, ${count} of 14 practices done` : ''}</small>
          ${fresh.map((l) => `<a href="#lesson/${l.id}">Start: ${l.name}${done(l) ? ' ✓' : ''}</a>`).join('') || '<span>Keep going with open lessons</span>'}${vet.length ? `<span>Vet: ${vet.join(', ')}</span>` : ''}</section>`;
      }).join('')}
      <h2>Phone reminders</h2><p>This adds a morning and a night reminder to your calendar for ${WEEKS} weeks, at 8:00 AM and 8:00 PM. You can change the times there.</p><a class="button" href="reminders.ics">Add reminders to calendar</a>`;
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
      <h2>How training works</h2>${howTo}
      <h2>Rusty’s dates</h2><label>Birthday (a guess is fine)<input type="date" id="born" value="${state.born}" max="${today()}"></label><label>Training started<input type="date" id="start" value="${state.start}" max="${today()}"></label>
      <h2>Backup</h2><p>Everything is saved only on this device. Save a copy before you delete the app or change phones.</p><button class="quiet" type="button" data-act="backup">Save a backup</button><label>Restore a backup<input type="file" id="restore" accept=".json,application/json"></label>
      <p class="tip">This app gives general advice. It does not replace your vet.</p>`;
  },
};

let shown = '';
function draw() {
  const hash = location.hash.slice(1) || 'today', [name, ...args] = hash.split('/');
  const page = Object.hasOwn(pages, name) ? name : 'today';
  const a = document.activeElement, same = shown === hash;
  const back = same && a?.dataset?.act ? `[data-act="${a.dataset.act}"][data-id="${a.dataset.id}"]` : '';
  main.innerHTML = pages[page](...args);
  const tab = { lesson: 'lessons', extra: 'lessons', practice: 'today' }[page] || page;
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === `#${tab}`) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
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
  const { act, id, d } = b.dataset;
  if (act === 'record') return record(d, b.dataset.slot, id, +b.dataset.step, b.dataset.r);
  if (act === 'backup') return void saveBackup();
  if (act === 'care') flip((state.days[d] ??= { care: {} }).care, id);
  if (act === 'vet') flip(state.vet, id);
  if (act === 'repeat') { if (state.repeats[id] === today()) delete state.repeats[id]; else state.repeats[id] = today(); }
  if (act === 'knows') state.knows2 = true;
  const before = JSON.stringify(state);
  if (act === 'jump') state.log.push({ d: today(), slot: 'set', id, step: +b.dataset.step });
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
