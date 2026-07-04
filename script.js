// ═══════════════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════════════
const state = {
  courses: [],        // [{id, name}]
  prereqs: [],        // [{from, to}]
};

// ═══════════════════════════════════════════════════════
//  TAB SWITCHING
// ═══════════════════════════════════════════════════════
function switchTab(tab) {
  document.getElementById('pane-courses').style.display = tab === 'courses' ? 'flex' : 'none';
  document.getElementById('pane-prereqs').style.display = tab === 'prereqs' ? 'flex' : 'none';
  document.getElementById('tab-courses').classList.toggle('active', tab === 'courses');
  document.getElementById('tab-prereqs').classList.toggle('active', tab === 'prereqs');
  if (tab === 'prereqs') populateSelects();
}

// ═══════════════════════════════════════════════════════
//  ADD COURSE
// ═══════════════════════════════════════════════════════
function addCourse() {
  const idInput   = document.getElementById('courseIdInput');
  const nameInput = document.getElementById('courseNameInput');
  const id   = idInput.value.trim().toUpperCase();
  const name = nameInput.value.trim();

  clearErr('courseErr');

  if (!id)   return showErr('courseErr', '⚠ Course ID cannot be empty.');
  if (!name) return showErr('courseErr', '⚠ Course name cannot be empty.');
  if (!/^[A-Z0-9_-]+$/.test(id)) return showErr('courseErr', '⚠ ID can only contain letters, numbers, _ or -');
  if (state.courses.find(c => c.id === id)) return showErr('courseErr', `⚠ Course "${id}" already exists.`);

  state.courses.push({ id, name });
  idInput.value   = '';
  nameInput.value = '';
  idInput.focus();

  renderChips();
  updateStats();
  drawGraph();
  toast('success', `✓ Course "${id}" added`);
}

function removeCourse(id) {
  state.courses  = state.courses.filter(c => c.id !== id);
  state.prereqs  = state.prereqs.filter(p => p.from !== id && p.to !== id);
  renderChips();
  renderPrereqList();
  updateStats();
  drawGraph();
  resetResult();
}

// ═══════════════════════════════════════════════════════
//  ADD PREREQ
// ═══════════════════════════════════════════════════════
function addPrereq() {
  const from = document.getElementById('selBefore').value;
  const to   = document.getElementById('selAfter').value;
  clearErr('prereqErr');

  if (!from || !to) return showErr('prereqErr', '⚠ Select both courses.');
  if (from === to) return showErr('prereqErr', '⚠ A course cannot be its own prerequisite (self-loop).');
  if (state.prereqs.find(p => p.from === from && p.to === to))
    return showErr('prereqErr', `⚠ "${from} → ${to}" already exists.`);

  state.prereqs.push({ from, to });
  renderPrereqList();
  updateStats();
  drawGraph();
  toast('success', `✓ ${from} → ${to} added`);
}

function removePrereq(from, to) {
  state.prereqs = state.prereqs.filter(p => !(p.from === from && p.to === to));
  renderPrereqList();
  updateStats();
  drawGraph();
  resetResult();
}

// ═══════════════════════════════════════════════════════
//  KAHN'S ALGORITHM
// ═══════════════════════════════════════════════════════
function runScheduler() {
  if (state.courses.length === 0) {
    toast('error', '✗ Add at least one course first.');
    return;
  }

  const ids     = state.courses.map(c => c.id);
  const nameOf  = Object.fromEntries(state.courses.map(c => [c.id, c.name]));
  const V       = ids.length;

  const adj     = {};
  const indeg   = {};
  ids.forEach(id => { adj[id] = []; indeg[id] = 0; });

  state.prereqs.forEach(({ from, to }) => {
    adj[from].push(to);
    indeg[to]++;
  });

  const trace   = [];
  const result  = [];
  const queue   = [];

  const startNodes = ids.filter(id => indeg[id] === 0).sort();
  startNodes.forEach(id => queue.push(id));

  trace.push(`<span class="ty">[INIT]</span> Indegrees: ${ids.map(id => `<span class="tp">${id}</span>=<span class="tw">${indeg[id]}</span>`).join(' ')}`);
  trace.push(`<span class="ty">[SEED]</span> Zero-indegree → Queue: [<span class="tr">${startNodes.join(', ') || 'none'}</span>]`);

  let head = 0;
  while (head < queue.length) {
    const cur = queue[head++];
    result.push(cur);

    trace.push(`<span class="ty">[DEQUEUE]</span> Process <span class="tp">${cur}</span> → Result: [<span class="tr">${result.join(' → ')}</span>]`);

    adj[cur].forEach(neighbor => {
      indeg[neighbor]--;
      trace.push(`&nbsp;&nbsp;&nbsp;↳ <span class="tp">${cur}</span> unlocks <span class="tp">${neighbor}</span> — indegree <span class="tw">${indeg[neighbor]+1}</span>→<span class="tw">${indeg[neighbor]}</span>`);
      if (indeg[neighbor] === 0) {
        queue.push(neighbor);
        trace.push(`&nbsp;&nbsp;&nbsp;↳ <span class="tr">${neighbor}</span> indegree=0 → <span class="ty">ENQUEUE</span>`);
      }
    });
  }

  const success = result.length === V;

  if (success) {
    trace.push(`<span class="tr">[DONE]</span> result.size()=${result.length} == total=${V} → <span class="tr">✓ No cycle. Valid schedule.</span>`);
  } else {
    const blocked = ids.filter(id => !result.includes(id));
    trace.push(`<span class="te">[CYCLE]</span> result.size()=${result.length} ≠ total=${V} → <span class="te">✗ Cycle detected!</span>`);
    trace.push(`<span class="te">[BLOCKED]</span> Unscheduled: <span class="tw">${blocked.join(', ')}</span>`);
  }

  // Render Result
  const badge = document.getElementById('resultBadge');
  const body  = document.getElementById('resultBody');

  if (success) {
    badge.className = 'status-badge badge-success';
    badge.textContent = '✓ Valid Schedule';
    document.getElementById('statC').textContent = 'No';
    document.getElementById('statC').style.color = 'var(--green)';

    body.innerHTML = `
      <div style="margin-bottom:10px;font-size:0.8rem;color:var(--muted);">
        Valid order for all <strong style="color:var(--text);">${V}</strong> courses:
      </div>
      <div class="schedule-steps">
        ${result.map((id, i) => `
          <div class="step-node pop">
            <div class="step-num">${i+1}</div>
            <div class="step-id" title="${nameOf[id]}">${id}</div>
          </div>
          ${i < result.length-1 ? '<span class="step-arrow">›</span>' : ''}
        `).join('')}
      </div>
      <div style="margin-top:12px;font-size:0.75rem;color:var(--muted);">
        ${result.map((id,i) => `<strong>${i+1}.</strong> ${id} — ${nameOf[id]}`).join('<br>')}
      </div>`;
  } else {
    const blocked = ids.filter(id => !result.includes(id));
    badge.className = 'status-badge badge-error';
    badge.textContent = '✗ Cycle Detected';
    document.getElementById('statC').textContent = 'Yes';
    document.getElementById('statC').style.color = 'var(--red)';

    body.innerHTML = `
      <div class="alert alert-error" style="margin-bottom:10px;">
        ⚠ A circular prerequisite dependency was detected. No valid schedule exists.
      </div>
      ${result.length > 0 ? `
        <div style="font-size:0.78rem;color:var(--muted);margin-bottom:6px;">Partially scheduled (${result.length} courses):</div>
        <div class="schedule-steps" style="margin-bottom:10px;">
          ${result.map((id,i)=>`<div class="step-node"><div class="step-num">${i+1}</div><div class="step-id">${id}</div></div>${i<result.length-1?'<span class="step-arrow">›</span>':''}`).join('')}
        </div>` : ''}
      <div style="font-size:0.78rem;color:var(--red);margin-bottom:4px;">Blocked / Cyclic courses (${blocked.length}):</div>
      <div class="schedule-steps">
        ${blocked.map(id=>`<div class="step-id" style="border-color:var(--red);color:var(--red);">${id}</div>`).join('<span style="color:var(--red)"> ✗ </span>')}
      </div>`;
  }

  document.getElementById('traceBody').innerHTML = trace.join('<br>');
  drawGraph(result, success ? null : ids.filter(id => !result.includes(id)));
  toast(success ? 'success' : 'error', success ? `✓ Schedule: ${result.join(' → ')}` : '✗ Cycle detected — no valid schedule');
}

// ═══════════════════════════════════════════════════════
//  GRAPH DRAWING
// ═══════════════════════════════════════════════════════
function drawGraph(scheduleOrder = null, cycleNodes = null) {
  const svg     = document.getElementById('graphSvg');
  const empty   = document.getElementById('graphEmpty');
  const wrap    = document.getElementById('graphWrap');

  if (state.courses.length === 0) {
    svg.style.display = 'none';
    empty.style.display = 'flex';
    return;
  }

  svg.style.display = 'block';
  empty.style.display = 'none';

  const W = wrap.clientWidth  || 700;
  const H = wrap.clientHeight || 350;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const ids = state.courses.map(c => c.id);
  const N   = ids.length;

  const pos = computeLayout(ids, state.prereqs, W, H);

  // Light Theme Markers
  svg.innerHTML = `
    <defs>
      <marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
        <polygon points="0 0,8 3.5,0 7" fill="#94a3b8" opacity="0.8"/>
      </marker>
      <marker id="arr-ok" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
        <polygon points="0 0,8 3.5,0 7" fill="#16a34a" opacity="0.8"/>
      </marker>
      <marker id="arr-bad" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
        <polygon points="0 0,8 3.5,0 7" fill="#dc2626" opacity="0.8"/>
      </marker>
    </defs>`;

  const R = Math.max(22, Math.min(30, Math.floor(Math.min(W, H) / (N * 1.8))));
  const schedSet = scheduleOrder ? new Set(scheduleOrder) : null;

  // Draw Edges (USING CURVED PATHS TO PREVENT OVERLAP)
  state.prereqs.forEach(({ from, to }) => {
    const p1 = pos[from], p2 = pos[to];
    if (!p1 || !p2) return;

    const dx = p2.x - p1.x, dy = p2.y - p1.y;
    const dist = Math.sqrt(dx*dx + dy*dy) || 1;
    
    // Curved path (quadratic bezier)
    const curveFactor = 0.2; 
    const nx = -dy / dist;
    const ny = dx / dist;
    const cx = (p1.x + p2.x) / 2 + nx * (dist * curveFactor);
    const cy = (p1.y + p2.y) / 2 + ny * (dist * curveFactor);

    // Compute intersections with node boundaries for accurate arrows
    const tDx = p2.x - cx, tDy = p2.y - cy;
    const tDist = Math.sqrt(tDx*tDx + tDy*tDy) || 1;
    const endX = p2.x - (tDx/tDist) * (R + 6); // +6 for arrow marker size
    const endY = p2.y - (tDy/tDist) * (R + 6);

    const sDx = p1.x - cx, sDy = p1.y - cy;
    const sDist = Math.sqrt(sDx*sDx + sDy*sDy) || 1;
    const startX = p1.x - (sDx/sDist) * R;
    const startY = p1.y - (sDy/sDist) * R;

    const isCycleEdge = cycleNodes && cycleNodes.includes(from) && cycleNodes.includes(to);
    const isOkEdge = schedSet && schedSet.has(from) && schedSet.has(to);

    const color  = isCycleEdge ? '#dc2626' : isOkEdge ? '#16a34a' : '#94a3b8';
    const marker = isCycleEdge ? 'arr-bad' : isOkEdge ? 'arr-ok' : 'arr';

    svg.innerHTML += `
      <path d="M ${startX} ${startY} Q ${cx} ${cy} ${endX} ${endY}"
        fill="none" stroke="${color}" stroke-width="1.8" stroke-opacity="0.65"
        marker-end="url(#${marker})"/>`;
  });

  // Nodes (Light Theme)
  ids.forEach((id, i) => {
    const { x, y } = pos[id];
    const course = state.courses.find(c => c.id === id);

    let fill, stroke, textCol;
    const schedIdx = scheduleOrder ? scheduleOrder.indexOf(id) : -1;

    if (cycleNodes && cycleNodes.includes(id)) {
      fill = '#fee2e2'; stroke = '#dc2626'; textCol = '#991b1b';
    } else if (scheduleOrder && schedIdx >= 0) {
      fill = '#f0fdf4'; stroke = '#16a34a'; textCol = '#14532d';
    } else if (!scheduleOrder) {
      fill = '#ffffff'; stroke = '#2563eb'; textCol = '#1e293b';
    } else {
      fill = '#f8fafc'; stroke = '#cbd5e1'; textCol = '#64748b';
    }

    const label = schedIdx >= 0 ? `${schedIdx + 1}` : '';

    svg.innerHTML += `
      <g class="node-g" style="cursor:default;">
        <circle cx="${x}" cy="${y}" r="${R}" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
        ${label ? `<circle cx="${x + R - 6}" cy="${y - R + 6}" r="9" fill="${stroke}" stroke="none"/>
        <text x="${x + R - 6}" y="${y - R + 10}" text-anchor="middle" fill="#fff" font-size="8" font-weight="700">${label}</text>` : ''}
        <text x="${x}" y="${y + 4}" text-anchor="middle" fill="${textCol}"
          font-size="${Math.max(8, Math.min(11, R * 0.55))}" font-weight="700" font-family="monospace">${id}</text>
        <text x="${x}" y="${y + R + 13}" text-anchor="middle" fill="#64748b"
          font-size="8.5" font-family="sans-serif">${truncate(course ? course.name : '', 16)}</text>
      </g>`;
  });
}

function truncate(s, n) { return s.length > n ? s.slice(0, n) + '…' : s; }

function computeLayout(ids, prereqs, W, H) {
  const N   = ids.length;
  const pos = {};
  const PAD = 60;
  if (N === 0) return pos;

  const adj  = {}, indeg = {};
  ids.forEach(id => { adj[id] = []; indeg[id] = 0; });
  prereqs.forEach(({ from, to }) => {
    if (adj[from] && adj[to] !== undefined) {
      adj[from].push(to);
      indeg[to]++;
    }
  });

  const layer = {};
  const q = ids.filter(id => indeg[id] === 0);
  const visited = new Set(q);
  q.forEach(id => { layer[id] = 0; });

  let head = 0;
  while (head < q.length) {
    const cur = q[head++];
    adj[cur].forEach(nb => {
      const l = (layer[cur] || 0) + 1;
      if (!layer[nb] || layer[nb] < l) layer[nb] = l;
      if (!visited.has(nb)) { visited.add(nb); q.push(nb); }
    });
  }

  // Fix: Assign unvisited (cycle) nodes to a sequential layer horizontally
  const existingLayers = Object.values(layer);
  let maxL = existingLayers.length > 0 ? Math.max(...existingLayers) : 0;
  
  const unvisited = ids.filter(id => layer[id] === undefined);
  if (unvisited.length > 0) {
    let currentL = existingLayers.length > 0 ? maxL + 1 : 0;
    unvisited.forEach(id => {
      layer[id] = currentL++;
    });
  }

  const maxLayer = Math.max(...Object.values(layer));
  const layerGroups = {};
  for (let l = 0; l <= maxLayer; l++) layerGroups[l] = [];
  ids.forEach(id => layerGroups[layer[id]].push(id));

  const numLayers = maxLayer + 1;
  const xStep = numLayers <= 1 ? 0 : (W - PAD * 2) / (numLayers - 1 + (numLayers === 1 ? 0 : 0));
  const xBase = numLayers === 1 ? W / 2 : PAD;

  for (let l = 0; l <= maxLayer; l++) {
    const group = layerGroups[l];
    const x = numLayers === 1 ? W / 2 : PAD + l * (W - PAD * 2) / Math.max(1, maxLayer);
    group.forEach((id, i) => {
      const slots = group.length;
      const yStep = slots <= 1 ? 0 : (H - PAD * 2) / (slots - 1 + (slots === 1 ? 0 : 0));
      const y = slots === 1 ? H / 2 : PAD + i * (H - PAD * 2) / Math.max(1, slots - 1);
      pos[id] = { x, y };
    });
  }

  if (N <= 10 && prereqs.length === 0) {
    ids.forEach((id, i) => {
      const angle = (2 * Math.PI * i / N) - Math.PI / 2;
      const r = Math.min(W, H) * 0.38;
      pos[id] = { x: W / 2 + r * Math.cos(angle), y: H / 2 + r * Math.sin(angle) };
    });
  }
  return pos;
}

// ═══════════════════════════════════════════════════════
//  RENDER HELPERS
// ═══════════════════════════════════════════════════════
function renderChips() {
  const list  = document.getElementById('chipList');
  const label = document.getElementById('courseCountLabel');
  label.textContent = `Courses (${state.courses.length})`;

  if (state.courses.length === 0) {
    list.innerHTML = '<span class="empty-hint">No courses yet. Add one above.</span>';
    return;
  }

  list.innerHTML = state.courses.map(c => `
    <div class="chip pop">
      <span title="${c.name}"><strong>${c.id}</strong> <span style="color:var(--muted);font-size:0.72rem;">${truncate(c.name,14)}</span></span>
      <button class="chip-x" onclick="removeCourse('${c.id}')" title="Remove ${c.id}">✕</button>
    </div>`).join('');
}

function renderPrereqList() {
  const list  = document.getElementById('prereqList');
  const label = document.getElementById('prereqCountLabel');
  label.textContent = `Prerequisites (${state.prereqs.length})`;

  if (state.prereqs.length === 0) {
    list.innerHTML = '<span class="empty-hint">No prerequisites defined yet.</span>';
    return;
  }

  const nameOf = Object.fromEntries(state.courses.map(c => [c.id, c.name]));
  list.innerHTML = state.prereqs.map(({ from, to }) => `
    <div class="prereq-row pop">
      <span class="prereq-label">${from}</span>
      <span class="prereq-label muted">${truncate(nameOf[from] || '', 10)}</span>
      <span class="prereq-arrow">→</span>
      <span class="prereq-label">${to}</span>
      <span class="prereq-label muted">${truncate(nameOf[to] || '', 10)}</span>
      <button class="prereq-del" onclick="removePrereq('${from}','${to}')" title="Remove">✕</button>
    </div>`).join('');
}

function populateSelects() {
  const sel1 = document.getElementById('selBefore');
  const sel2 = document.getElementById('selAfter');
  const v1 = sel1.value, v2 = sel2.value;

  const opts = state.courses.map(c => `<option value="${c.id}">${c.id} — ${c.name}</option>`).join('');
  sel1.innerHTML = '<option value="">— Before (prerequisite) —</option>' + opts;
  sel2.innerHTML = '<option value="">— After (dependent) —</option>' + opts;

  if (v1) sel1.value = v1;
  if (v2) sel2.value = v2;
}

function updateStats() {
  document.getElementById('statV').textContent = state.courses.length;
  document.getElementById('statE').textContent = state.prereqs.length;
}

function resetResult() {
  document.getElementById('resultBadge').className = 'status-badge badge-neutral';
  document.getElementById('resultBadge').textContent = 'Not run';
  document.getElementById('resultBody').innerHTML =
    '<span style="color:var(--dim);font-size:0.82rem;">Click ▶ Generate Schedule to compute.</span>';
  document.getElementById('statC').textContent = '—';
  document.getElementById('statC').style.color = '';
  document.getElementById('traceBody').innerHTML =
    '<span style="color:var(--dim);">Run the scheduler to see the step-by-step trace.</span>';
}

function showErr(id, msg) {
  const el = document.getElementById(id);
  el.style.display = 'block';
  el.innerHTML = `<div class="alert alert-error">${msg}</div>`;
  setTimeout(() => clearErr(id), 4000);
}
function clearErr(id) {
  const el = document.getElementById(id);
  el.style.display = 'none';
  el.innerHTML = '';
}

let toastTimer;
function toast(type, msg) {
  const el = document.getElementById('toast');
  el.className = `show ${type}`;
  el.textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.classList.remove('show'); }, 3000);
}

function clearAll() {
  if (state.courses.length === 0) return;
  if (!confirm('Reset everything? This will clear all courses and prerequisites.')) return;
  state.courses = [];
  state.prereqs = [];
  renderChips();
  renderPrereqList();
  updateStats();
  drawGraph();
  resetResult();
  toast('info', 'Graph reset.');
}

function loadDemo() {
  if (state.courses.length > 0) {
    if (!confirm('This will replace your current graph with the demo. Continue?')) return;
  }

  state.courses = [
    { id: 'CS101', name: 'Programming Fundamentals' },
    { id: 'CS102', name: 'Object-Oriented Programming' },
    { id: 'CS201', name: 'Data Structures' },
    { id: 'CS202', name: 'Algorithms' },
    { id: 'CS203', name: 'Database Systems' },
    { id: 'CS301', name: 'Operating Systems' },
    { id: 'CS302', name: 'Computer Networks' },
    { id: 'CS401', name: 'Distributed Systems' },
    { id: 'CS499', name: 'Technical Elective' },
  ];

  state.prereqs = [
    { from: 'CS101', to: 'CS102' },
    { from: 'CS102', to: 'CS201' },
    { from: 'CS201', to: 'CS202' },
    { from: 'CS201', to: 'CS203' },
    { from: 'CS101', to: 'CS301' },
    { from: 'CS301', to: 'CS203' },
    { from: 'CS203', to: 'CS302' },
    { from: 'CS302', to: 'CS401' },
  ];

  renderChips();
  renderPrereqList();
  updateStats();
  drawGraph();
  resetResult();
  toast('info', '📦 Demo curriculum loaded — click ▶ Schedule');
}

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(drawGraph, 120);
});

// ── Init ──
drawGraph();
