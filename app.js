// SEMESTER — Academic Tracker Application Logic
(function () {
  const STORAGE_KEY = 'semester_tracker_v1';
  const { subjects, initialLabs, initialTasks } = window.SEMESTER_DATA;

  const defaultState = {
    activeTab: 'labs',
    darkMode: false,
    labs: initialLabs,
    tasks: initialTasks,
    completedModules: {}, // { 'py-m1': true }
    completedTopics: {},  // { 'py-m1-t0': true }
    expandedModules: {},  // { 'py-m1': true }
    practicedPyqs: {},    // { 'DCSE250079-mid-0': true }
    expandedLabSubjects: { DOEE250059: true }, // Matches screen.png default
    selectedSubjectId: 'DCSE250079',
    pyqFilter: 'all' // 'all' | 'midTerm' | 'endTerm'
  };

  let state = loadState();
  let editingLabId = null;
  let editingTaskId = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function applyTheme() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (state.darkMode) {
      html.classList.add('dark');
      if (icon) icon.textContent = 'light_mode';
      if (themeMeta) themeMeta.setAttribute('content', '#000000');
    } else {
      html.classList.remove('dark');
      if (icon) icon.textContent = 'dark_mode';
      if (themeMeta) themeMeta.setAttribute('content', '#FFFFFF');
    }
  }

  function isLabCompleted(lab) {
    return lab.status === 'performed' || lab.status === 'record_completed' || lab.status === 'submitted';
  }

  function getStatusLabel(status) {
    const map = {
      pending: 'Pending',
      in_progress: 'In progress',
      performed: 'Performed',
      record_completed: 'Record completed',
      submitted: 'Submitted'
    };
    return map[status] || 'Pending';
  }

  function getSubjectById(id) {
    return subjects.find(s => s.id === id) || subjects[0];
  }

  function parseTopics(topicsStr) {
    const result = [];
    let current = '';
    let depth = 0;
    for (let i = 0; i < topicsStr.length; i++) {
      const ch = topicsStr[i];
      if (ch === '(') depth++;
      else if (ch === ')' && depth > 0) depth--;
      if (ch === ',' && depth === 0) {
        const trimmed = current.trim().replace(/\.$/, '');
        if (trimmed) result.push(trimmed);
        current = '';
      } else {
        current += ch;
      }
    }
    const last = current.trim().replace(/\.$/, '');
    if (last) result.push(last);
    return result;
  }

  function getModuleTopicStats(mod) {
    const topics = parseTopics(mod.topics);
    const done = topics.filter((_, idx) => !!state.completedTopics[`${mod.id}-t${idx}`]).length;
    return { topics, done, total: topics.length };
  }

  function isModuleDone(mod) {
    const { done, total } = getModuleTopicStats(mod);
    return total > 0 ? done === total : !!state.completedModules[mod.id];
  }

  function updateNav() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      const tab = btn.dataset.tab;
      const isActive = tab === state.activeTab;
      if (isActive) {
        btn.className = 'nav-btn min-h-[48px] rounded-full flex flex-col items-center justify-center gap-xs bg-light-surface dark:bg-dark-surface text-light-on-background dark:text-dark-on-background font-medium';
      } else {
        btn.className = 'nav-btn min-h-[48px] rounded-full flex flex-col items-center justify-center gap-xs text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-background dark:hover:text-dark-on-background';
      }
    });
  }

  function render() {
    applyTheme();
    updateNav();
    const main = document.getElementById('app-main');
    if (!main) return;

    if (state.activeTab === 'home') renderHome(main);
    else if (state.activeTab === 'subjects') renderSubjects(main);
    else if (state.activeTab === 'tasks') renderTasks(main);
    else if (state.activeTab === 'labs') renderLabs(main);
    else if (state.activeTab === 'progress') renderProgress(main);
  }

  // ==================== HOME TAB ====================
  function renderHome(main) {
    const totalCredits = subjects.reduce((sum, s) => sum + s.ltp.cr, 0);
    const totalTopics = subjects.reduce((sum, s) => sum + s.modules.reduce((mSum, m) => mSum + parseTopics(m.topics).length, 0), 0);
    const doneTopics = subjects.reduce((sum, s) => sum + s.modules.reduce((mSum, m) => mSum + getModuleTopicStats(m).done, 0), 0);
    const syllabusPct = totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0;

    const totalLabs = state.labs.length;
    const doneLabs = state.labs.filter(isLabCompleted).length;
    const pendingTasks = state.tasks.filter(t => !t.done);

    main.innerHTML = `
      <header class="flex items-end justify-between gap-sm">
        <div class="flex flex-col gap-xs">
          <span class="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">NIELIT • B.Tech Even Sem</span>
          <h1 class="font-headline text-headline-lg-mobile text-light-on-background dark:text-dark-on-background">Semester</h1>
        </div>
        <span class="font-mono text-mono-sm px-sm py-xs rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline">${totalCredits} CR</span>
      </header>

      <section class="grid grid-cols-3 gap-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-md">
        <div class="flex flex-col gap-xs">
          <span class="font-headline text-title-lg tabular-nums">${syllabusPct}%</span>
          <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Syllabus</span>
        </div>
        <div class="flex flex-col gap-xs">
          <span class="font-headline text-title-lg tabular-nums">${doneLabs}/${totalLabs}</span>
          <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Labs Done</span>
        </div>
        <div class="flex flex-col gap-xs">
          <span class="font-headline text-title-lg tabular-nums">${pendingTasks.length}</span>
          <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Pending Tasks</span>
        </div>
      </section>

      <section class="flex flex-col gap-sm">
        <div class="flex items-center justify-between">
          <h2 class="font-title text-title-md">Priority Tasks</h2>
          <button type="button" id="home-to-tasks" class="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">View all</button>
        </div>
        <div class="flex flex-col gap-sm">
          ${pendingTasks.slice(0, 3).map(t => {
            const sub = getSubjectById(t.subjectId);
            return `
              <div class="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-md p-md flex items-start justify-between gap-sm">
                <div class="flex flex-col gap-xs">
                  <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${sub.code} • ${t.category}</span>
                  <span class="font-body text-body-md font-medium">${t.title}</span>
                  <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Due ${t.due || 'TBD'}</span>
                </div>
                <span class="font-label text-label-sm px-sm py-xs rounded-full border border-light-outline dark:border-dark-outline">${t.priority}</span>
              </div>
            `;
          }).join('') || `<p class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">All tasks completed.</p>`}
        </div>
      </section>

      <section class="flex flex-col gap-sm">
        <h2 class="font-title text-title-md">Courses (${subjects.length})</h2>
        <div class="grid grid-cols-2 gap-sm">
          ${subjects.map(s => {
            const modDone = s.modules.filter(isModuleDone).length;
            return `
              <button type="button" data-open-subject="${s.id}" class="text-left bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-md p-md flex flex-col gap-xs hover:border-light-on-background dark:hover:border-dark-on-background">
                <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${s.code}</span>
                <span class="font-body text-body-md font-medium line-clamp-2">${s.name}</span>
                <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-auto pt-xs">${modDone}/${s.modules.length} modules • ${s.ltp.cr} Cr</span>
              </button>
            `;
          }).join('')}
        </div>
      </section>
    `;

    document.getElementById('home-to-tasks')?.addEventListener('click', () => {
      state.activeTab = 'tasks';
      saveState();
      render();
    });

    main.querySelectorAll('[data-open-subject]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedSubjectId = btn.dataset.openSubject;
        state.activeTab = 'subjects';
        saveState();
        render();
      });
    });
  }

  // ==================== SUBJECTS TAB ====================
  function renderSubjects(main) {
    const sub = getSubjectById(state.selectedSubjectId);
    const modDone = sub.modules.filter(isModuleDone).length;

    main.innerHTML = `
      <header class="flex items-end justify-between gap-sm">
        <div class="flex flex-col gap-xs">
          <span class="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Curriculum &amp; Syllabus</span>
          <h1 class="font-headline text-headline-lg-mobile">Subjects</h1>
        </div>
        <span class="font-mono text-mono-sm px-sm py-xs rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline">${modDone}/${sub.modules.length}</span>
      </header>

      <!-- Subject Selector Pills -->
      <div class="flex gap-xs overflow-x-auto pb-xs">
        ${subjects.map(s => {
          const active = s.id === sub.id;
          return `
            <button type="button" data-select-subject="${s.id}" class="shrink-0 px-md py-sm rounded-full font-mono text-mono-sm border ${active ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-transparent' : 'bg-light-surface dark:bg-dark-surface text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline dark:border-dark-outline'}">
              ${s.code}
            </button>
          `;
        }).join('')}
      </div>

      <!-- Subject Details Card -->
      <section class="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-md flex flex-col gap-xs">
        <div class="flex items-center justify-between">
          <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${sub.code}</span>
          <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">L:${sub.ltp.l} T:${sub.ltp.t} P:${sub.ltp.p} Cr:${sub.ltp.cr}</span>
        </div>
        <h2 class="font-title text-title-lg">${sub.name}</h2>
        <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${sub.hasLab ? 'Includes Laboratory Practicals' : 'Theory-only subject (Labs: N/A)'}</span>
      </section>

      <!-- Modules & Topic Tracker -->
      <section class="flex flex-col gap-sm">
        <h3 class="font-title text-title-md">Modules &amp; Topics</h3>
        ${sub.modules.map(m => {
          const { topics, done, total } = getModuleTopicStats(m);
          const checked = isModuleDone(m);
          const expanded = !!state.expandedModules[m.id];

          return `
            <div class="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-md p-md flex flex-col gap-sm">
              <div class="flex items-start justify-between gap-sm">
                <button type="button" data-toggle-module="${m.id}" class="mt-0.5 text-light-on-background dark:text-dark-on-background" aria-label="Toggle all topics in ${m.title}">
                  <span class="material-symbols-outlined text-[20px]">${checked ? 'check_circle' : 'radio_button_unchecked'}</span>
                </button>
                <button type="button" data-expand-module="${m.id}" class="flex-1 text-left flex items-center justify-between gap-sm">
                  <div class="flex flex-col gap-xs">
                    <span class="font-body text-body-md font-medium ${checked ? 'line-through opacity-60' : ''}">${m.title}</span>
                    <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${done}/${total} topics</span>
                  </div>
                  <span class="material-symbols-outlined text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">${expanded ? 'expand_less' : 'expand_more'}</span>
                </button>
              </div>

              ${expanded ? `
                <div class="flex flex-col gap-xs border-t border-light-outline dark:border-dark-outline pt-sm pl-xs">
                  ${topics.map((topic, idx) => {
                    const tKey = `${m.id}-t${idx}`;
                    const tDone = !!state.completedTopics[tKey];
                    return `
                      <button type="button" data-toggle-topic="${tKey}" class="text-left flex items-start gap-sm py-xs">
                        <span class="material-symbols-outlined text-[18px] mt-0.5 ${tDone ? 'text-light-on-background dark:text-dark-on-background' : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'}">
                          ${tDone ? 'check_box' : 'check_box_outline_blank'}
                        </span>
                        <span class="font-body text-body-md text-[13px] ${tDone ? 'line-through opacity-60' : ''}">${topic}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </section>

      <!-- References -->
      <section class="flex flex-col gap-xs border-t border-light-outline dark:border-dark-outline pt-md">
        <h3 class="font-title text-title-md">References</h3>
        <ul class="flex flex-col gap-xs">
          ${sub.references.map(r => `<li class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-[13px]">• ${r}</li>`).join('')}
        </ul>
      </section>
    `;

    main.querySelectorAll('[data-select-subject]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedSubjectId = btn.dataset.selectSubject;
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-expand-module]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.expandModule;
        state.expandedModules[id] = !state.expandedModules[id];
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-toggle-module]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleModule;
        const mod = sub.modules.find(m => m.id === id);
        if (!mod) return;
        const nextVal = !isModuleDone(mod);
        const topics = parseTopics(mod.topics);
        topics.forEach((_, idx) => {
          state.completedTopics[`${mod.id}-t${idx}`] = nextVal;
        });
        state.completedModules[id] = nextVal;
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-toggle-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tKey = btn.dataset.toggleTopic;
        state.completedTopics[tKey] = !state.completedTopics[tKey];
        saveState();
        render();
      });
    });
  }

  // ==================== TASKS TAB ====================
  function renderTasks(main) {
    const doneCount = state.tasks.filter(t => t.done).length;

    main.innerHTML = `
      <header class="flex items-end justify-between gap-sm">
        <div class="flex flex-col gap-xs">
          <span class="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Academic Planner</span>
          <h1 class="font-headline text-headline-lg-mobile">Tasks</h1>
        </div>
        <button id="add-task-btn" type="button" class="bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary min-h-[44px] px-md rounded-full inline-flex items-center gap-xs font-label text-label-md">
          <span class="material-symbols-outlined text-[18px]">add</span>
          <span>ADD TASK</span>
        </button>
      </header>

      <section class="grid grid-cols-3 gap-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-md">
        <div class="flex flex-col gap-xs">
          <span class="font-headline text-title-lg tabular-nums">${state.tasks.length}</span>
          <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Total</span>
        </div>
        <div class="flex flex-col gap-xs">
          <span class="font-headline text-title-lg tabular-nums">${doneCount}</span>
          <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Done</span>
        </div>
        <div class="flex flex-col gap-xs">
          <span class="font-headline text-title-lg tabular-nums">${state.tasks.length - doneCount}</span>
          <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Pending</span>
        </div>
      </section>

      <section class="flex flex-col gap-sm">
        ${state.tasks.map(t => {
          const sub = getSubjectById(t.subjectId);
          return `
            <div class="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-md p-md flex items-start gap-sm">
              <button type="button" data-toggle-task="${t.id}" class="mt-0.5 text-light-on-background dark:text-dark-on-background">
                <span class="material-symbols-outlined text-[20px]">${t.done ? 'check_circle' : 'radio_button_unchecked'}</span>
              </button>
              <button type="button" data-edit-task="${t.id}" class="flex-1 text-left flex flex-col gap-xs">
                <div class="flex items-center justify-between gap-sm">
                  <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${sub.code} • ${t.category}</span>
                  <span class="font-label text-label-sm px-sm py-0.5 rounded-full border border-light-outline dark:border-dark-outline">${t.priority}</span>
                </div>
                <span class="font-body text-body-md font-medium ${t.done ? 'line-through opacity-60' : ''}">${t.title}</span>
                <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Due: ${t.due || 'No date'}</span>
              </button>
            </div>
          `;
        }).join('') || `<p class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">No tasks yet. Tap + ADD TASK to create one.</p>`}
      </section>
    `;

    document.getElementById('add-task-btn')?.addEventListener('click', () => openTaskSheet(null));
    main.querySelectorAll('[data-toggle-task]').forEach(btn => {
      btn.addEventListener('click', () => {
        const task = state.tasks.find(x => x.id === btn.dataset.toggleTask);
        if (task) {
          task.done = !task.done;
          saveState();
          render();
        }
      });
    });
    main.querySelectorAll('[data-edit-task]').forEach(btn => {
      btn.addEventListener('click', () => openTaskSheet(btn.dataset.editTask));
    });
  }

  // ==================== LABS TAB (EXACT MATCH TO screen.png & code.html) ====================
  function renderLabs(main) {
    const total = state.labs.length;
    const completed = state.labs.filter(isLabCompleted).length;
    const remaining = total - completed;
    const labSubjects = subjects.filter(s => s.hasLab);

    main.innerHTML = `
      <header class="flex items-end justify-between gap-sm">
        <div class="flex flex-col gap-xs">
          <span class="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Laboratory Practicals</span>
          <h1 class="font-headline text-headline-lg-mobile text-light-on-background dark:text-dark-on-background">Labs</h1>
        </div>
        <button id="add-lab-btn" type="button" class="bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary min-h-[44px] px-md rounded-full inline-flex items-center gap-xs font-label text-label-md">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
          <span>ADD LAB</span>
        </button>
      </header>

      <section class="grid grid-cols-3 gap-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-md">
        <div class="flex flex-col gap-xs">
          <span id="lab-total" class="font-headline text-title-lg text-light-on-background dark:text-dark-on-background tabular-nums">${total}</span>
          <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Total</span>
        </div>
        <div class="flex flex-col gap-xs">
          <span id="lab-completed" class="font-headline text-title-lg text-light-on-background dark:text-dark-on-background tabular-nums">${completed}</span>
          <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Completed</span>
        </div>
        <div class="flex flex-col gap-xs">
          <span id="lab-remaining" class="font-headline text-title-lg text-light-on-background dark:text-dark-on-background tabular-nums">${remaining}</span>
          <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Remaining</span>
        </div>
      </section>

      <section id="labs-container" class="flex flex-col gap-lg">
        ${labSubjects.map(sub => {
          const subLabs = state.labs.filter(l => l.subjectId === sub.id);
          const subDone = subLabs.filter(isLabCompleted).length;
          const isExpanded = !!state.expandedLabSubjects[sub.id];

          return `
            <div class="flex flex-col gap-sm">
              <button type="button" data-toggle-lab-sub="${sub.id}" class="w-full flex items-center justify-between py-xs border-b border-light-outline dark:border-dark-outline text-left">
                <span class="font-title text-title-md text-light-on-background dark:text-dark-on-background">${sub.name}</span>
                <div class="flex items-center gap-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span class="font-mono text-mono-sm tabular-nums">${subDone}/${subLabs.length}</span>
                  <span class="material-symbols-outlined text-[20px]">${isExpanded ? 'expand_less' : 'expand_more'}</span>
                </div>
              </button>

              ${isExpanded ? `
                <div class="flex flex-col gap-sm">
                  ${subLabs.map(lab => `
                    <button type="button" data-edit-lab="${lab.id}" class="text-left bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-md p-md flex flex-col gap-sm">
                      <div class="flex items-center justify-between gap-sm">
                        <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${lab.exp}</span>
                        <span class="font-label text-label-sm px-sm py-0.5 rounded-full border border-light-outline dark:border-dark-outline ${isLabCompleted(lab) ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-transparent' : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'}">
                          ${getStatusLabel(lab.status)}
                        </span>
                      </div>
                      <span class="font-body text-body-md text-light-on-background dark:text-dark-on-background font-medium">${lab.title}</span>
                      <div class="flex items-center justify-between text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">
                        <span>Viva: ${lab.viva}</span>
                        <span>Record: ${lab.record}</span>
                      </div>
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </section>

      <p class="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant border-t border-light-outline dark:border-dark-outline pt-md">
        Theory-only subjects (Engineering Mathematics II, Economics for Engineers) have N/A laboratory requirements and are omitted.
      </p>
    `;

    document.getElementById('add-lab-btn')?.addEventListener('click', () => openLabSheet(null));
    main.querySelectorAll('[data-toggle-lab-sub]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleLabSub;
        state.expandedLabSubjects[id] = !state.expandedLabSubjects[id];
        saveState();
        render();
      });
    });
    main.querySelectorAll('[data-edit-lab]').forEach(btn => {
      btn.addEventListener('click', () => openLabSheet(btn.dataset.editLab));
    });
  }

  // ==================== PROGRESS & PYQ TAB ====================
  function renderProgress(main) {
    const sub = getSubjectById(state.selectedSubjectId);
    const midQs = sub.pyqs.midTerm.map((q, i) => ({ key: `${sub.id}-mid-${i}`, type: 'Mid-Term', text: q }));
    const endQs = sub.pyqs.endTerm.map((q, i) => ({ key: `${sub.id}-end-${i}`, type: 'End-Term', text: q }));
    const allQs = state.pyqFilter === 'midTerm' ? midQs : state.pyqFilter === 'endTerm' ? endQs : [...midQs, ...endQs];
    const practicedCount = [...midQs, ...endQs].filter(q => state.practicedPyqs[q.key]).length;

    main.innerHTML = `
      <header class="flex items-end justify-between gap-sm">
        <div class="flex flex-col gap-xs">
          <span class="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Exam Prep &amp; Analytics</span>
          <h1 class="font-headline text-headline-lg-mobile">Progress</h1>
        </div>
        <span class="font-mono text-mono-sm px-sm py-xs rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline">${practicedCount}/${midQs.length + endQs.length} PYQs</span>
      </header>

      <!-- Per-Subject Syllabus Progress -->
      <section class="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-md flex flex-col gap-sm">
        <h2 class="font-title text-title-md">Syllabus Completion</h2>
        ${subjects.map(s => {
          const totalT = s.modules.reduce((sum, m) => sum + parseTopics(m.topics).length, 0);
          const doneT = s.modules.reduce((sum, m) => sum + getModuleTopicStats(m).done, 0);
          const pct = totalT ? Math.round((doneT / totalT) * 100) : 0;
          return `
            <div class="flex flex-col gap-xs">
              <div class="flex items-center justify-between font-label text-label-sm">
                <span class="truncate pr-sm">${s.name}</span>
                <span class="font-mono tabular-nums">${pct}%</span>
              </div>
              <div class="w-full h-1.5 rounded-full bg-light-outline dark:bg-dark-outline overflow-hidden">
                <div class="h-full bg-light-primary dark:bg-dark-primary rounded-full" style="width: ${pct}%"></div>
              </div>
            </div>
          `;
        }).join('')}
      </section>

      <!-- PYQ Bank -->
      <section class="flex flex-col gap-sm">
        <div class="flex items-center justify-between">
          <h2 class="font-title text-title-md">PYQ Bank</h2>
          <div class="flex gap-xs">
            ${['all', 'midTerm', 'endTerm'].map(f => `
              <button type="button" data-pyq-filter="${f}" class="px-sm py-1 rounded-full font-label text-label-sm border ${state.pyqFilter === f ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-transparent' : 'bg-light-surface dark:bg-dark-surface border-light-outline dark:border-dark-outline'}">
                ${f === 'all' ? 'All' : f === 'midTerm' ? 'Mid' : 'End'}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="flex gap-xs overflow-x-auto pb-xs">
          ${subjects.map(s => `
            <button type="button" data-pyq-sub="${s.id}" class="shrink-0 px-md py-xs rounded-full font-mono text-mono-sm border ${s.id === sub.id ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-transparent' : 'bg-light-surface dark:bg-dark-surface text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline dark:border-dark-outline'}">
              ${s.code}
            </button>
          `).join('')}
        </div>

        <div class="flex flex-col gap-sm">
          ${allQs.map(q => {
            const done = !!state.practicedPyqs[q.key];
            return `
              <button type="button" data-toggle-pyq="${q.key}" class="text-left bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-md p-md flex items-start gap-sm">
                <span class="material-symbols-outlined text-[20px] mt-0.5">${done ? 'check_circle' : 'radio_button_unchecked'}</span>
                <div class="flex flex-col gap-xs">
                  <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${q.type}</span>
                  <span class="font-body text-body-md ${done ? 'line-through opacity-60' : ''}">${q.text}</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </section>
    `;

    main.querySelectorAll('[data-pyq-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.pyqFilter = btn.dataset.pyqFilter;
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-pyq-sub]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedSubjectId = btn.dataset.pyqSub;
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-toggle-pyq]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.togglePyq;
        state.practicedPyqs[k] = !state.practicedPyqs[k];
        saveState();
        render();
      });
    });
  }

  // ==================== LAB BOTTOM SHEET ====================
  function openLabSheet(labId) {
    editingLabId = labId;
    const sheet = document.getElementById('lab-sheet');
    const titleEl = document.getElementById('lab-sheet-title');
    const subSelect = document.getElementById('l-subject');
    const delBtn = document.getElementById('delete-lab-btn');

    subSelect.innerHTML = subjects.filter(s => s.hasLab).map(s => `<option value="${s.id}">${s.name}</option>`).join('');

    if (labId) {
      const lab = state.labs.find(l => l.id === labId);
      titleEl.textContent = 'Edit Practical';
      document.getElementById('l-exp').value = lab.exp;
      document.getElementById('l-title').value = lab.title;
      subSelect.value = lab.subjectId;
      document.getElementById('l-status').value = lab.status;
      document.getElementById('l-date').value = lab.date || '';
      document.getElementById('l-viva').value = lab.viva;
      document.getElementById('l-record').value = lab.record;
      document.getElementById('l-notes').value = lab.notes || '';
      delBtn.hidden = false;
    } else {
      titleEl.textContent = 'Add Practical';
      document.getElementById('l-exp').value = '';
      document.getElementById('l-title').value = '';
      subSelect.value = 'DCSE250079';
      document.getElementById('l-status').value = 'pending';
      document.getElementById('l-date').value = '';
      document.getElementById('l-viva').value = 'Not prepared';
      document.getElementById('l-record').value = 'Pending';
      document.getElementById('l-notes').value = '';
      delBtn.hidden = true;
    }

    sheet.hidden = false;
  }

  function closeLabSheet() {
    document.getElementById('lab-sheet').hidden = true;
    editingLabId = null;
  }

  // ==================== TASK BOTTOM SHEET ====================
  function openTaskSheet(taskId) {
    editingTaskId = taskId;
    const sheet = document.getElementById('task-sheet');
    const titleEl = document.getElementById('task-sheet-title');
    const subSelect = document.getElementById('t-subject');
    const delBtn = document.getElementById('delete-task-btn');

    subSelect.innerHTML = subjects.map(s => `<option value="${s.id}">${s.code} — ${s.name}</option>`).join('');

    if (taskId) {
      const task = state.tasks.find(t => t.id === taskId);
      titleEl.textContent = 'Edit Task';
      document.getElementById('t-title').value = task.title;
      subSelect.value = task.subjectId;
      document.getElementById('t-category').value = task.category;
      document.getElementById('t-priority').value = task.priority;
      document.getElementById('t-due').value = task.due || '';
      delBtn.hidden = false;
    } else {
      titleEl.textContent = 'Add Task';
      document.getElementById('t-title').value = '';
      subSelect.value = subjects[0].id;
      document.getElementById('t-category').value = 'Assignment';
      document.getElementById('t-priority').value = 'Medium';
      document.getElementById('t-due').value = '';
      delBtn.hidden = true;
    }

    sheet.hidden = false;
  }

  function closeTaskSheet() {
    document.getElementById('task-sheet').hidden = true;
    editingTaskId = null;
  }

  // ==================== EVENT LISTENERS ====================
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      saveState();
      render();
    });
  });

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    saveState();
    render();
  });

  document.getElementById('close-lab-sheet')?.addEventListener('click', closeLabSheet);
  document.getElementById('lab-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const payload = {
      exp: document.getElementById('l-exp').value.trim(),
      title: document.getElementById('l-title').value.trim(),
      subjectId: document.getElementById('l-subject').value,
      status: document.getElementById('l-status').value,
      date: document.getElementById('l-date').value,
      viva: document.getElementById('l-viva').value,
      record: document.getElementById('l-record').value,
      notes: document.getElementById('l-notes').value.trim()
    };
    if (editingLabId) {
      const idx = state.labs.findIndex(l => l.id === editingLabId);
      if (idx !== -1) state.labs[idx] = { ...state.labs[idx], ...payload };
    } else {
      state.labs.push({ id: `lab-${Date.now()}`, ...payload });
      state.expandedLabSubjects[payload.subjectId] = true;
    }
    saveState();
    closeLabSheet();
    render();
  });

  document.getElementById('delete-lab-btn')?.addEventListener('click', () => {
    if (editingLabId) {
      state.labs = state.labs.filter(l => l.id !== editingLabId);
      saveState();
      closeLabSheet();
      render();
    }
  });

  document.getElementById('close-task-sheet')?.addEventListener('click', closeTaskSheet);
  document.getElementById('task-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const payload = {
      title: document.getElementById('t-title').value.trim(),
      subjectId: document.getElementById('t-subject').value,
      category: document.getElementById('t-category').value,
      priority: document.getElementById('t-priority').value,
      due: document.getElementById('t-due').value
    };
    if (editingTaskId) {
      const idx = state.tasks.findIndex(t => t.id === editingTaskId);
      if (idx !== -1) state.tasks[idx] = { ...state.tasks[idx], ...payload };
    } else {
      state.tasks.unshift({ id: `task-${Date.now()}`, done: false, ...payload });
    }
    saveState();
    closeTaskSheet();
    render();
  });

  document.getElementById('delete-task-btn')?.addEventListener('click', () => {
    if (editingTaskId) {
      state.tasks = state.tasks.filter(t => t.id !== editingTaskId);
      saveState();
      closeTaskSheet();
      render();
    }
  });

  // Initial render
  render();
})();
