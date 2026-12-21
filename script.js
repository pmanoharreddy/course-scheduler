'use strict';

const $ = id => document.getElementById(id);
const icons = {
  plus: 'M5 12h14M12 5v14',
  minus: 'M5 12h14',
  close: 'M6 6l12 12M18 6 6 18',
  right: 'm9 6 6 6-6 6',
  down: 'm6 9 6 6 6-6',
  arrow: 'M3 12h17m-6-6 6 6-6 6',
  list: 'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
  steps: 'M3 18h6v-6h6V6h6M4 11V4h7M4 4l5 5',
  panel: 'M3 5h18v14H3zM9 5v14',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9.2 9a2.85 2.85 0 1 1 4.3 2.45Q12 12.3 12 14m0 3h.01',
  check: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM7.6 12.2l3 3 6-6.1',
  warning: 'M12 3 1.8 21h20.4ZM12 10v4m0 3h.01',
  expand: 'M14 4h6v6m0-6-7 7M4 14v6h6m-6 0 7-7',
  shrink: 'M20 4l-7 7m0-6v6h6M4 20l7-7m-6 0h6v6',
  fit: 'M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5M8 9h8v6H8z',
  trash: 'M3.5 6.5h17M9 6V3.5h6V6m-9.5 1L7 21h10l1.5-14M10 10v7m4-7v7',
  book: 'M12 6C8 3 4 4 2 4v15q5-1 10 1 5-2 10-1V4q-6-1-10 2v14',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  cpu: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  layers: 'm2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
  tree: 'M9 3h6v5H9zM2 16h6v5H2zm14 0h6v5h-6zM12 8v4m-7 4v-4h14v4',
  terminal: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM6 9l3 3-3 3m6 0h5',
  network: 'M14.5 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM7 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm15 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM11 7 6 15.5m7-8.5 5 8.5M7 18h10',
  algo: 'M12 2 6 8l6 6 6-6-6-6Zm0 12v4m-7 3v-3h14v3M5 8H2v5m17-5h3v5',
  monitor: 'M4 4h16q2 0 2 2v10q0 1-2 1H4q-2 0-2-1V6q0-2 2-2ZM8 21h8m-4-4v4',
  box: 'm12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12l9-5m-9 5L3 7m4.5-2.5 9 5',
  database: 'M20 6a8 3.5 0 1 1-16 0 8 3.5 0 1 1 16 0ZM4 6v12a8 3.5 0 0 0 16 0V6M4 12a8 3.5 0 0 0 16 0',
};

function icon(key) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

const examples = {
  systems: {
    courses: [
      ['CS101', 'Intro to Programming'],
      ['CS102', 'Computer Architecture'],
      ['CS201', 'Data Structures'],
      ['CS202', 'Systems Programming'],
      ['CS203', 'Computer Networks'],
      ['CS301', 'Algorithms'],
      ['CS302', 'Operating Systems'],
      ['CS401', 'Distributed Systems']
    ],
    prereqs: [
      ['CS101', 'CS201'], ['CS101', 'CS202'], ['CS102', 'CS202'], ['CS102', 'CS203'],
      ['CS201', 'CS301'], ['CS202', 'CS301'], ['CS202', 'CS302'], ['CS203', 'CS302'],
      ['CS301', 'CS401'], ['CS302', 'CS401']
    ]
  },
  extended: {
    courses: [
      ['CS101', 'Programming Fundamentals'], ['CS102', 'Object-Oriented Programming'],
      ['CS201', 'Data Structures'], ['CS202', 'Algorithms'], ['CS203', 'Database Systems'],
      ['CS301', 'Operating Systems'], ['CS302', 'Computer Networks'],
      ['CS401', 'Distributed Systems'], ['CS499', 'Technical Elective']
    ],
    prereqs: [
      ['CS101', 'CS102'], ['CS102', 'CS201'], ['CS201', 'CS202'], ['CS201', 'CS203'],
      ['CS101', 'CS301'], ['CS301', 'CS203'], ['CS203', 'CS302'], ['CS302', 'CS401']
    ]
  },
  empty: { courses: [], prereqs: [] }
};

function createPlan(key) {
  const {courses, prereqs} = examples[key];
  return {
    courses: courses.map(([id, name]) => ({id, name})),
    prereqs: prereqs.map(([from, to]) => ({from, to})),
    example: key !== 'empty'
  };
}

// The schedule, the map columns, and the optional walkthrough use the same pass.
// Queue snapshots are only needed when the walkthrough is open.
function solve({courses, prereqs}, record = false) {
  const ids = courses.map(c => c.id);
  const incoming = new Map(ids.map(id => [id, []]));
  const outgoing = new Map(ids.map(id => [id, []]));
  for (const {from, to} of prereqs) {
    incoming.get(to).push(from);
    outgoing.get(from).push(to);
  }
  const degrees = new Map(ids.map(id => [id, incoming.get(id).length]));
  const level = new Map(ids.map(id => [id, 0]));
  const order = ids.filter(id => !degrees.get(id)).sort();
  const steps = [];
  for (let i = 0; i < order.length; i++) {
    const id = order[i];
    const changes = [];
    for (const next of outgoing.get(id)) {
      const left = degrees.get(next) - 1;
      degrees.set(next, left);
      level.set(next, Math.max(level.get(next), level.get(id) + 1));
      if (!left) order.push(next);
      if (record) changes.push({next, left});
    }
    if (record) steps.push({id, changes, queue: order.slice(i + 1)});
  }

  // A node downstream of a cycle is blocked too. Follow unmet prerequisites
  // until a repeat to recover an actual closed loop for the error message.
  const blocked = new Set(ids.filter(id => degrees.get(id) > 0));
  let cycle = [];
  if (blocked.size) {
    let at = blocked.values().next().value;
    const seen = new Map();
    while (!seen.has(at)) {
      seen.set(at, seen.size);
      at = incoming.get(at).find(id => blocked.has(id));
    }
    cycle = [...seen.keys()].slice(seen.get(at)).reverse();
    cycle.push(cycle[0]);
  }
  return {incoming, outgoing, order, steps, level, blocked, cycle};
}

let state = createPlan('systems');
let result = solve(state);
let tab = 'courses';
let undoState = null;
let noticeTimer;
const dialog = $('dialog');
const mobile = matchMedia('(max-width: 960px)');

function escapeText(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function subjectIcon(name) {
  const subjects = [
    [/architect|digital|hardware/i, 'cpu', 'blue'],
    [/data struct|graph/i, 'tree', 'purple'],
    [/systems programming|compiler/i, 'terminal', 'amber'],
    [/network|communication/i, 'network', 'cyan'],
    [/algorithm|math|logic/i, 'algo', 'rose'],
    [/operating|software/i, 'monitor', 'blue'],
    [/distributed|cloud/i, 'box', 'purple'],
    [/database/i, 'database', 'cyan'],
    [/object|design/i, 'layers', 'amber'],
    [/programming|coding/i, 'code', 'jade']
  ];
  const [, key, color] = subjects.find(([re]) => re.test(name)) || [null, 'book', 'jade'];
  return `<span class="badge-icon ${color}">${icon(key)}</span>`;
}

function selectTab(next) {
  const courses = next === 'courses';
  tab = next;
  $('coursesTab').setAttribute('aria-pressed', courses);
  $('rulesTab').setAttribute('aria-pressed', !courses);
  $('addLabel').textContent = courses ? 'Add course' : 'Add prerequisite';
  $('items').scrollTop = 0;
  renderItems();
}

function renderItems() {
  const {courses, prereqs} = state;
  if (tab === 'courses') {
    $('items').innerHTML = courses.map(({id, name}) => `
      <div class="item" data-course="${id}">
        <button class="item-main" title="Edit ${id} · ${escapeText(name)}" data-edit="${id}">
          ${subjectIcon(name)}
          <span class="item-text"><strong>${id}</strong><span>${escapeText(name)}</span></span>
        </button>
        <button class="icon-button remove" title="Remove ${id}" aria-label="Remove ${id}" data-remove="${id}">${icon('close')}</button>
      </div>`).join('') || '<p class="muted">Add your first course to get started.</p>';
  } else {
    const hint = courses.length < 2 ? 'Add two courses before connecting them.' : 'Choose which course must come first.';
    $('items').innerHTML = prereqs.map(({from, to}, index) => `
      <div class="item rule" data-from="${from}" data-to="${to}">
        <div class="pair" aria-label="${from} before ${to}"><span>${from}</span>${icon('arrow')}<span>${to}</span></div>
        <button class="icon-button remove" aria-label="Remove ${from} before ${to}" title="Remove prerequisite" data-rule="${index}">${icon('close')}</button>
      </div>`).join('') || `<p class="muted">${hint}</p>`;
  }
}

function renderOrder() {
  const {order, blocked, cycle} = result;
  const empty = !state.courses.length;
  $('status').classList.toggle('error', !!blocked.size);
  $('status').innerHTML = empty ? '' : blocked.size ? icon('warning') + 'Cycle found' : icon('check') + 'Valid';
  $('blockedKey').hidden = !blocked.size;
  $('schedule').disabled = $('trace').disabled = $('clear').disabled = empty;
  $('sequence').innerHTML = empty ? '<p>Your order will update as you add courses.</p>' : blocked.size
    ? `<p class="error-text">${cycle.join(' → ')}. Remove a prerequisite in this loop to continue.</p>`
    : order.map(id => `<button data-course="${id}" data-edit="${id}" title="Edit ${id}">${id}</button>`).join(icon('arrow'));
  $('sequence').scrollLeft = 0;
}

function render() {
  result = solve(state);
  $('courseCount').textContent = state.courses.length;
  $('ruleCount').textContent = state.prereqs.length;
  $('planName').textContent = state.example ? 'Example plan' : 'My plan';
  $('smallPlan').textContent = $('planName').textContent;
  renderItems();
  renderOrder();
  drawMap();
}

function change(update, message) {
  const previous = state;
  state = {...state, example: false, ...update};
  clearTimeout(noticeTimer);
  undoState = message ? previous : null;
  $('notice').hidden = !message;
  if (message) {
    $('message').textContent = message;
    noticeTimer = setTimeout(() => {
      $('notice').hidden = true;
      undoState = null;
    }, 6500);
  }
  render();
}

$('undo').onclick = () => { if (undoState) change(undoState); };
$('coursesTab').onclick = () => selectTab('courses');
$('rulesTab').onclick = () => selectTab('rules');


// Remove DFS back edges only for positioning. The schedule always uses all rules.
function mapLevels() {
  if (!result.blocked.size) return result.level;
  const active = new Set(), visited = new Set(), forward = [];
  function visit(id) {
    if (visited.has(id)) return;
    visited.add(id);
    active.add(id);
    for (const to of result.outgoing.get(id)) {
      if (active.has(to)) continue;
      forward.push({from: id, to});
      visit(to);
    }
    active.delete(id);
  }
  state.courses.forEach(({id}) => visit(id));
  return solve({courses: state.courses, prereqs: forward}).level;
}

// Assign each course to the earliest column that follows its prerequisites.
// On narrow screens the same columns become rows, with arrows running downward.
function layout(width, height) {
  const vertical = width < 690 && height > width * .8;
  const compact = vertical || width < 885;
  const cardW = vertical ? 140 : compact ? 154 : 192;
  const cardH = compact ? 94 : 88;
  const levels = mapLevels();
  const groups = [];
  for (const {id} of state.courses) {
    const depth = levels.get(id);
    (groups[depth] ??= []).push(id);
  }
  if (!state.prereqs.length) {
    const perGroup = Math.max(1, Math.ceil(Math.sqrt(state.courses.length)));
    const ids = groups.shift();
    for (let i = 0; i < ids.length; i += perGroup) groups.push(ids.slice(i, i + perGroup));
  }

  const cols = groups.length;
  const rows = Math.max(...groups.map(group => group.length));
  const major = vertical ? cardH : cardW;
  const minor = vertical ? cardW : cardH;
  const span = vertical ? height : width;
  const cross = vertical ? width : height;
  const hasDetour = state.prereqs.some(({from, to}) => levels.get(to) - levels.get(from) !== 1);
  const margin = result.blocked.size ? 29 : 0;
  const offset = hasDetour ? 34 : 0;
  const padding = (vertical ? 22 : 60) + 2 * margin;
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const gap = clamp((span - padding - major * cols) / Math.max(1, cols - 1), compact ? 44 : 64, vertical ? 100 : 130);
  const space = clamp((cross - (vertical ? 22 : 60) - 2 * offset - minor * rows) / Math.max(1, rows - 1), vertical ? 15 : 58, vertical ? 45 : 126);
  const length = cols * major + (cols - 1) * gap + 2 * margin;
  const breadth = rows * minor + (rows - 1) * space;
  const positions = new Map();
  groups.forEach((group, col) => {
    group.forEach((id, row) => {
      const a = margin + col * (major + gap);
      const b = offset + (breadth - minor) / 2 + (row - (group.length - 1) / 2) * (minor + space);
      positions.set(id, {a, b, x: vertical ? b : a, y: vertical ? a : b});
    });
  });
  return {vertical, compact, positions, major, minor, cardW, cardH, levels, breadth, offset,
    width: vertical ? breadth + 2 * offset : length, height: vertical ? length : breadth + 2 * offset};
}

function drawLinks(grid) {
  const {positions, vertical, major, minor} = grid;
  const point = (a, b) => vertical ? `${b} ${a}` : `${a} ${b}`;
  const markers = [['arr', '#8c9e9c'], ['err', '#cb5546'], ['active', '#106a59']];
  let svg = '<defs>' + markers.map(([id, color]) =>
    `<marker id="${id}" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
      <path d="M0 0L9 5 0 10 2 5Z" fill="${color}"/></marker>`).join('') + '</defs>';
  function makePorts(neighbors) {
    const ports = new Map();
    for (const [id, list] of neighbors) {
      const sorted = list.slice().sort((a, b) => positions.get(a).b - positions.get(b).b);
      const step = Math.min(24, (minor - 28) / list.length);
      const center = positions.get(id).b + minor / 2;
      ports.set(id, new Map(sorted.map((other, i) => [other, center + (i - (list.length - 1) / 2) * step])));
    }
    return ports;
  }
  const outputs = makePorts(result.outgoing);
  const inputs = makePorts(result.incoming);
  const ports = new Set();
  for (const {from, to} of state.prereqs) {
    const start = positions.get(from);
    const end = positions.get(to);
    const a = start.a + major;
    const b = outputs.get(from).get(to);
    const c = end.a - 6;
    const d = inputs.get(to).get(from);
    let path;
    if (grid.levels.get(to) - grid.levels.get(from) !== 1) {
      // Keep long and returning connections outside the occupied rows.
      const track = b + d > grid.breadth + 2 * grid.offset ? grid.breadth + grid.offset + 21 : 10;
      const direction = c > a ? 1 : -1;
      const u = a + 20, v = c - 14;
      const side = track < b ? -1 : 1;
      path = `M${point(a,b)} Q${point(u,b)} ${point(u,b+side*14)}
        L${point(u,track-side*12)} Q${point(u,track)} ${point(u+direction*12,track)}
        L${point(v-direction*12,track)} Q${point(v,track)} ${point(v,track-side*12)}
        L${point(v,d+side*14)} Q${point(v,d)} ${point(c,d)}`;
    } else {
      const bend = (c - a) * .52;
      path = `M${point(a,b)} C${point(a+bend,b)} ${point(c-bend,d)} ${point(c,d)}`;
    }
    const blocked = result.blocked.has(from);
    svg += `<path class="link${blocked ? ' error' : ''}" d="${path}" data-from="${from}" data-to="${to}"/>`;
    ports.add(point(a + 3, b));
  }
  for (const pos of ports) {
    const [x, y] = pos.split(' ');
    svg += `<circle class="port" r="3.3" cx="${x}" cy="${y}"/>`;
  }
  $('lines').innerHTML = svg;
}

const view = $('viewport');
let grid, drag = null;
let scale = 1, panX = 0, panY = 0;

function drawMap() {
  const empty = !state.courses.length;
  $('empty').hidden = !empty;
  document.querySelector('.map-footer').hidden = empty;
  $('graph').hidden = $('legend').hidden = empty;
  for (const button of document.querySelectorAll('.tools button')) button.disabled = empty;
  if (empty) {
    grid = null;
    $('cards').replaceChildren();
    $('lines').replaceChildren();
    $('zoom').textContent = '100%';
    return;
  }
  grid = layout(view.clientWidth, view.clientHeight);
  $('graph').classList.toggle('compact', grid.compact);
  $('cards').innerHTML = state.courses.map(({id, name}) => {
    const {x, y} = grid.positions.get(id);
    const type = result.blocked.has(id) ? 'blocked' : !result.incoming.get(id).length ? 'start' : '';
    const label = escapeText(name);
    return `<button class="node ${type}" data-course="${id}" data-edit="${id}" title="${id} · ${label}"
      style="left:${x}px;top:${y}px;width:${grid.cardW}px;height:${grid.cardH}px">
      <span class="node-top">${subjectIcon(name)}<strong>${id}</strong></span>
      <span class="node-name">${label}</span></button>`;
  }).join('');
  drawLinks(grid);
  fit();
}

function transform() {
  if (!grid) return;
  const left = (view.clientWidth - grid.width * scale) / 2 + panX;
  const top = (view.clientHeight - grid.height * scale) / 2 + panY;
  $('graph').style.transform = `translate(${left}px, ${top}px) scale(${scale})`;
  $('zoom').textContent = Math.round(scale * 100) + '%';
  $('minus').disabled = scale <= .1;
  $('plus').disabled = scale >= 2;
}

function fit() {
  if (!grid) return;
  const pad = grid.vertical ? 18 : 44;
  scale = Math.min(1, (view.clientWidth - pad) / grid.width, (view.clientHeight - 24) / grid.height);
  scale = Math.max(.03, scale);
  panX = panY = 0;
  transform();
}

function zoom(factor) {
  panX = panY = 0;
  scale = Math.max(.1, Math.min(2, factor));
  transform();
}
$('fit').onclick = fit;
$('zoom').onclick = () => zoom(1);
$('plus').onclick = () => zoom(scale + .15);
$('minus').onclick = () => zoom(scale - .15);

view.onkeydown = e => {
  if (!grid) return;
  const keys = {ArrowLeft: [32,0], ArrowRight: [-32,0], ArrowUp: [0,32], ArrowDown: [0,-32]};
  if (Object.hasOwn(keys, e.key)) {
    e.preventDefault();
    panX += keys[e.key][0];
    panY += keys[e.key][1];
    transform();
  } else if (!e.ctrlKey && !e.metaKey) {
    if (e.key === '0') fit();
    if (e.key === '+' || e.key === '=') zoom(scale + .15);
    if (e.key === '-') zoom(scale - .15);
  }
};
view.onpointerdown = e => {
  if (!grid || e.button !== 0 || !e.isPrimary || e.target.closest('button')) return;
  view.setPointerCapture(e.pointerId);
  drag = {x: e.clientX - panX, y: e.clientY - panY};
  view.classList.add('panning');
};
view.onpointermove = e => {
  if (!drag || !e.isPrimary) return;
  panX = e.clientX - drag.x;
  panY = e.clientY - drag.y;
  transform();
};
view.onlostpointercapture = () => {
  drag = null;
  view.classList.remove('panning');
};
function expandMap() {
  const open = document.body.classList.toggle('big-map');
  $('expand').innerHTML = icon(open ? 'shrink' : 'expand');
  $('expand').title = open ? 'Exit expanded map' : 'Expand map';
  $('expand').setAttribute('aria-label', $('expand').title);
  $('expand').setAttribute('aria-pressed', open);
  document.querySelector('.order').inert = open;
  document.querySelector('header').inert = open;
  $('editor').inert = open;
}
$('expand').onclick = expandMap;
new ResizeObserver(drawMap).observe(view);

function highlight(el, on) {
  const item = el.closest('[data-course], .rule');
  if (!item) return;
  const {course, from, to} = item.dataset;
  document.querySelectorAll('[data-course], [data-from]').forEach(node => {
    const n = node.dataset;
    const match = course ? [n.course, n.from, n.to].includes(course)
      : n.course === from || n.course === to || (n.from === from && n.to === to);
    if (match) node.classList.toggle('related', on);
  });
}
for (const name of ['pointerover', 'pointerout', 'focusin', 'focusout']) {
  document.addEventListener(name, e => highlight(e.target, name === 'pointerover' || name === 'focusin'));
}


// Forms and schedule details use native dialogs for focus handling and Escape.
function show(title, html, large = false) {
  $('dialogTitle').textContent = title;
  $('content').innerHTML = html;
  dialog.classList.toggle('large', large);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('input, select, [autofocus]')?.focus();
}
$('dismiss').onclick = () => dialog.close();
dialog.onclick = e => {
  if (e.target.closest('[data-cancel]')) dialog.close();
  if (e.target !== dialog) return;
  const {left, right, top, bottom} = dialog.getBoundingClientRect();
  if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) dialog.close();
};

function form(title, fields, label, submit, extra = '') {
  show(title, `<form novalidate>${fields}
    <p id="problem" role="alert"></p>
    <div class="form-actions">${extra}
      <button type="button" data-cancel class="outline">Cancel</button>
      <button type="submit" class="primary">${label}</button>
    </div>
  </form>`);
  dialog.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const error = submit();
    if (error) $('problem').textContent = error;
    else dialog.close();
  };
}

function courseForm(original = '') {
  const course = state.courses.find(c => c.id === original);
  const requires = result.incoming.get(original) || [];
  const details = course ? `<h3>Prerequisites</h3><div id="requires">${requires.length
      ? requires.map(id => `<span>${id}</span>`).join('') : '<p>None</p>'}</div>` : '';
  form(course ? 'Edit course' : 'Add course', `
    <label>Course ID<input id="code" placeholder="e.g. CS101" maxlength="20" autocomplete="off" value="${original}" required></label>
    <label>Course name<input id="name" placeholder="e.g. Data Structures" maxlength="40" autocomplete="off"
      value="${escapeText(course?.name || '')}" required></label>${details}`,
    course ? 'Save changes' : 'Add course', () => {
      const id = $('code').value.trim().toUpperCase();
      const name = $('name').value.trim();
      if (!id || !name) return 'Enter a course ID and name.';
      if (!/^[A-Z0-9_-]{1,20}$/.test(id)) return 'Use letters, numbers, hyphens or underscores in the ID.';
      if (state.courses.some(c => c.id === id && c.id !== original)) return `${id} is already in this plan.`;
      if (course) {
        const courses = state.courses.map(c => c.id === original ? {id, name} : c);
        const rename = key => key === original ? id : key;
        const prereqs = state.prereqs.map(p => ({from: rename(p.from), to: rename(p.to)}));
        change({courses, prereqs});
      } else {
        selectTab('courses');
        change({courses: [...state.courses, {id, name}]});
        $('items').scrollTop = $('items').scrollHeight;
      }
    }, course ? '<button type="button" class="delete" id="deleteCourse">Remove</button>' : '');
  if (course) $('deleteCourse').onclick = () => {
    dialog.close();
    removeCourse(original);
  };
}

function removeCourse(id) {
  change({
    courses: state.courses.filter(c => c.id !== id),
    prereqs: state.prereqs.filter(p => p.from !== id && p.to !== id)
  }, `Removed ${id}${result.incoming.get(id).length || result.outgoing.get(id).length ? ' and its connections' : ''}.`);
}

function ruleForm() {
  if (state.courses.length < 2) {
    show('Add a prerequisite', `<p>You need at least two courses to add a prerequisite.</p>
      <div class="form-actions"><button class="primary" id="another">Add course</button></div>`);
    $('another').onclick = () => courseForm();
    return;
  }
  const options = '<option value="">Choose a course</option>' + state.courses.map(({id, name}) =>
    `<option value="${id}">${id} · ${escapeText(name)}</option>`).join('');
  form('Add prerequisite', `
    <label>Complete this course first<select id="before" required>${options}</select></label>
    <label>Before taking this course<select id="after" required>${options}</select></label>`,
    'Add prerequisite', () => {
      const from = $('before').value, to = $('after').value;
      if (!from || !to) return 'Select both courses.';
      if (from === to) return 'A course cannot be its own prerequisite.';
      if (state.prereqs.some(p => p.from === from && p.to === to)) return `${from} already comes before ${to}.`;
      change({prereqs: [...state.prereqs, {from, to}]});
      $('items').scrollTop = $('items').scrollHeight;
    });
}

function replacePlan(key) {
  const empty = key === 'empty';
  function apply() {
    dialog.close();
    selectTab('courses');
    change(createPlan(key), state.courses.length ? (empty ? 'Plan cleared.' : 'Example loaded.') : '');
    if (!$('shade').hidden) toggleEditor(false);
  }
  if (!state.courses.length || state.example) return apply();
  show(empty ? 'Clear this plan?' : 'Load this example?', `
    <p>${empty ? 'This removes all courses and their prerequisites.' : 'This will replace the courses and prerequisites in your current plan.'}</p>
    <div class="form-actions"><button class="outline" data-cancel autofocus>Cancel</button>
      <button id="confirm" class="${empty ? 'danger' : 'primary'}">${empty ? 'Clear all' : 'Load example'}</button>
    </div>`);
  $('confirm').onclick = apply;
}

function examplePicker() {
  show('Load example', `<div class="picker">${[...$('planMenu').querySelectorAll('button')].slice(1).map(b => b.outerHTML).join('')}</div>`);
}

function scheduleDetails() {
  const {cycle, blocked, order} = result;
  const names = new Map(state.courses.map(c => [c.id, c.name]));
  const warning = blocked.size ? `<p class="warning"><strong>Cycle found</strong><br>${cycle.join(' → ')}<br>
    Remove a prerequisite in this loop to continue.</p>
    <h3>Blocked courses (${blocked.size})</h3><p>${[...blocked].join(', ')}</p>` : '';
  show('Course schedule', `${warning}
    ${blocked.size ? (order.length ? '<h3>Courses you can complete</h3>' : '') :
      '<p>One valid order that satisfies every prerequisite.</p>'}
    <ol class="schedule-list">${order.map(id => `<li><strong>${id}</strong><span>${escapeText(names.get(id))}</span></li>`).join('')}</ol>
    <div class="form-actions"><button class="outline" id="toTrace">Algorithm steps ${icon('right')}</button></div>`, true);
  $('toTrace').onclick = traceDetails;
}

function traceDetails() {
  const {incoming, steps, blocked, order} = solve(state, true);
  const seed = [...incoming].filter(([, list]) => !list.length).map(([id]) => id).sort();
  const counts = [...incoming].map(([id, list]) => `${id} = ${list.length}`).join(' · ');
  const queueText = ids => ids.join(', ') || 'Empty';
  show('Kahn’s algorithm', `
    <p>Each course’s indegree counts its remaining prerequisites. The queue starts with every course whose indegree is zero.</p>
    <h3>Initial indegrees</h3><p>${counts}</p>
    <h3>Starting queue</h3><p>${queueText(seed)}</p>
    <ol class="trace-list">${steps.map(({id, changes, queue}) => `
      <li><div><strong>Take ${id}</strong>
        ${changes.map(({next, left}) => `<small>${next} &nbsp; ${left + 1} → ${left}${left ? '' : ' · Added to queue'}</small>`).join('')}
        <small>Queue &nbsp; ${queueText(queue)}</small></div></li>`).join('')}</ol>
    <h3>${order.length} of ${state.courses.length} courses scheduled</h3>
    <p>${blocked.size ? `The queue is empty. A cycle blocks ${[...blocked].join(', ')}.`
      : 'Every course was processed. The order is valid.'}</p>
    <div class="form-actions"><button class="outline" id="toSchedule">View schedule ${icon('right')}</button></div>`, true);
  $('toSchedule').onclick = scheduleDetails;
}

$('help').onclick = () => show('How it works', `
  <h3>Build a plan</h3>
  <p>Choose Clear all for a blank plan or edit the example. Click a course on the map to change its ID or name.</p>
  <h3>Connect courses</h3>
  <p>In Prerequisites, choose which course comes first. An arrow from A to B means you must finish A before taking B.</p>
  <h3>Read the map</h3>
  <p>Green courses have no prerequisites. Drag the background to move the map. Use the zoom buttons or choose Fit to see the whole plan.</p>
  <h3>Check the order</h3>
  <p>The order updates with every change. Open Algorithm steps to see how Kahn’s algorithm processes the courses. A circular dependency prevents a complete order.</p>
  <h3>Working locally</h3>
  <p>This plan lives in the current page. Reloading the page restores the example.</p>`);
$('schedule').onclick = scheduleDetails;
$('trace').onclick = traceDetails;
$('examples').onclick = examplePicker;
$('smallPlan').onclick = () => show('Choose a plan', `<div class="picker">${$('planMenu').innerHTML}</div>`);
$('sample').onclick = examplePicker;
$('add').onclick = () => tab === 'courses' ? courseForm() : ruleForm();
$('first').onclick = () => courseForm();
$('clear').onclick = () => replacePlan('empty');

function toggleEditor(open) {
  $('editor').classList.toggle('open', open);
  $('openEditor').setAttribute('aria-expanded', open);
  $('shade').hidden = !open;
  document.querySelector('.workspace').inert = open;
  document.querySelector('header').inert = open;
  if (open) $('closeEditor').focus();
  else if (mobile.matches) $('openEditor').focus();
}
$('openEditor').onclick = () => toggleEditor(true);
$('closeEditor').onclick = $('shade').onclick = () => toggleEditor(false);
mobile.onchange = () => { if (!$('shade').hidden) toggleEditor(false); };

function togglePlans(open) {
  $('planMenu').hidden = !open;
  $('planButton').setAttribute('aria-expanded', open);
}
$('planButton').onclick = () => togglePlans($('planMenu').hidden);
document.addEventListener('focusin', e => {
  if (!e.target.closest('.plans')) togglePlans(false);
});
document.addEventListener('click', e => {
  if (!e.target.closest('#planButton')) togglePlans(false);
  const button = e.target.closest('button');
  if (!button) return;
  const {edit, remove, rule, plan} = button.dataset;
  if (edit) courseForm(edit);
  if (remove) removeCourse(remove);
  if (rule !== undefined) change({prereqs: state.prereqs.filter((_, i) => i !== Number(rule))}, 'Prerequisite removed.');
  if (plan) replacePlan(plan);
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || dialog.open) return;
  if (!$('planMenu').hidden) {
    togglePlans(false);
    $('planButton').focus();
  } else if (!$('shade').hidden) toggleEditor(false);
  else if (document.body.classList.contains('big-map')) expandMap();
});
render();
