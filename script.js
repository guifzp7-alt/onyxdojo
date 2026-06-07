const SUPABASE_PROJECT_ID = "nuenmojkpqzdoceadbha";
const SUPABASE_URL = `https://${SUPABASE_PROJECT_ID}.supabase.co`;
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im51ZW5tb2prcHF6ZG9jZWFkYmhhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNjY2NDksImV4cCI6MjA5Mzg0MjY0OX0.Lb-a7AZ3tv4nQqmq6ovspQIZR5SIsysO3O8T1yf7QBY";

const APP_CONFIG = {
  teamName: "ONYX DOJO",
  appUrl: window.location.origin + window.location.pathname,
};

const EMAILJS_CONFIG = {
  publicKey: "T3uZs8F1pyCB4XwDd",
  serviceId: "service_d062lcy",
  templateId: "template_p3e5jzc",
};

const STUDENT_FILES_BUCKET = "fichas-inscricao";
const ACCESS_LOGIN_DOMAIN = "login.onyxdojo.app";
const LEGACY_ACCESS_LOGIN_DOMAINS = ["login.nexonyx.app"];

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const state = {
  session: null,
  profile: null,
  currentTeam: null,
  currentStudent: null,
  alunos: [],
  presencas: [],
  avisos: [],
  equipes: [],
  profiles: [],
  currentView: "dashboard",
  editingStudentId: null,
  attendanceDate: getLocalDateString(new Date()),
  attendanceMonth: new Date(),
};

const els = {
  authView: document.querySelector("#authView"),
  appView: document.querySelector("#appView"),
  loginForm: document.querySelector("#loginForm"),
  authMessage: document.querySelector("#authMessage"),
  email: document.querySelector("#email"),
  password: document.querySelector("#password"),
  mainNav: document.querySelector("#mainNav"),
  sidebar: document.querySelector("#sidebar"),
  menuBtn: document.querySelector("#menuBtn"),
  logoutBtn: document.querySelector("#logoutBtn"),
  sidebarBrandName: document.querySelector("#sidebarBrandName"),
  roleLabel: document.querySelector("#roleLabel"),
  welcomeText: document.querySelector("#welcomeText"),
  pageTitle: document.querySelector("#pageTitle"),
  userInitial: document.querySelector("#userInitial"),
  userEmail: document.querySelector("#userEmail"),
  toast: document.querySelector("#toast"),
  adminPanel: document.querySelector("#adminPanel"),
  studentPanel: document.querySelector("#studentPanel"),
  blockedTeamView: document.querySelector("#blockedTeamView"),
  blockedLogoutBtn: document.querySelector("#blockedLogoutBtn"),
  adminDashboard: document.querySelector("#adminDashboard"),
  studentsView: document.querySelector("#studentsView"),
  attendanceView: document.querySelector("#attendanceView"),
  attendanceCalendar: document.querySelector("#attendanceCalendar"),
  attendanceDateInput: document.querySelector("#attendanceDateInput"),
  attendanceDateLabel: document.querySelector("#attendanceDateLabel"),
  attendanceCount: document.querySelector("#attendanceCount"),
  calendarMonthLabel: document.querySelector("#calendarMonthLabel"),
  prevMonthBtn: document.querySelector("#prevMonthBtn"),
  nextMonthBtn: document.querySelector("#nextMonthBtn"),
  todayAttendanceBtn: document.querySelector("#todayAttendanceBtn"),
  noticesView: document.querySelector("#noticesView"),
  evolutionView: document.querySelector("#evolutionView"),
  classesView: document.querySelector("#classesView"),
  teamsView: document.querySelector("#teamsView"),
  studentsList: document.querySelector("#studentsList"),
  attendanceList: document.querySelector("#attendanceList"),
  adminNoticesList: document.querySelector("#adminNoticesList"),
  evolutionList: document.querySelector("#evolutionList"),
  classesList: document.querySelector("#classesList"),
  teamsList: document.querySelector("#teamsList"),
  teamForm: document.querySelector("#teamForm"),
  teamName: document.querySelector("#teamName"),
  teamSlug: document.querySelector("#teamSlug"),
  teamType: document.querySelector("#teamType"),
  teamPaymentStatus: document.querySelector("#teamPaymentStatus"),
  teamPaymentPaidAt: document.querySelector("#teamPaymentPaidAt"),
  teamPaymentDueAt: document.querySelector("#teamPaymentDueAt"),
  teamAdminName: document.querySelector("#teamAdminName"),
  teamAdminEmail: document.querySelector("#teamAdminEmail"),
  teamAdminPassword: document.querySelector("#teamAdminPassword"),
  createTeamBtn: document.querySelector("#createTeamBtn"),
  studentOverview: document.querySelector("#studentOverview"),
  studentClassmates: document.querySelector("#studentClassmates"),
  studentAttendance: document.querySelector("#studentAttendance"),
  studentEvolution: document.querySelector("#studentEvolution"),
  studentNotices: document.querySelector("#studentNotices"),
  studentDialog: document.querySelector("#studentDialog"),
  studentDialogTitle: document.querySelector("#studentDialogTitle"),
  studentForm: document.querySelector("#studentForm"),
  studentPasswordField: document.querySelector("#studentPasswordField"),
  studentPaymentField: document.querySelector("#studentPaymentField"),
  studentPaymentPaidField: document.querySelector("#studentPaymentPaidField"),
  studentPaymentDueField: document.querySelector("#studentPaymentDueField"),
  studentRegistrationCurrent: document.querySelector("#studentRegistrationCurrent"),
  closeStudentDialogBtn: document.querySelector("#closeStudentDialogBtn"),
  cancelStudentBtn: document.querySelector("#cancelStudentBtn"),
  newStudentBtn: document.querySelector("#newStudentBtn"),
  bulkStudentsBtn: document.querySelector("#bulkStudentsBtn"),
  bulkStudentsDialog: document.querySelector("#bulkStudentsDialog"),
  bulkStudentsForm: document.querySelector("#bulkStudentsForm"),
  closeBulkStudentsDialogBtn: document.querySelector("#closeBulkStudentsDialogBtn"),
  cancelBulkStudentsBtn: document.querySelector("#cancelBulkStudentsBtn"),
  bulkStudentsInput: document.querySelector("#bulkStudentsInput"),
  bulkStudentsFile: document.querySelector("#bulkStudentsFile"),
  downloadStudentsTemplateBtn: document.querySelector("#downloadStudentsTemplateBtn"),
  bulkStudentClass: document.querySelector("#bulkStudentClass"),
  bulkStudentModality: document.querySelector("#bulkStudentModality"),
  bulkStudentBelt: document.querySelector("#bulkStudentBelt"),
  bulkStudentsResult: document.querySelector("#bulkStudentsResult"),
  createBulkStudentsBtn: document.querySelector("#createBulkStudentsBtn"),
  saveStudentBtn: document.querySelector("#saveStudentBtn"),
  saveAttendanceBtn: document.querySelector("#saveAttendanceBtn"),
  studentSearch: document.querySelector("#studentSearch"),
  statusFilter: document.querySelector("#statusFilter"),
  noticeForm: document.querySelector("#noticeForm"),
  noticeTitle: document.querySelector("#noticeTitle"),
  noticeBody: document.querySelector("#noticeBody"),
  themeAccent: document.querySelector("#themeAccent"),
};

const navByRole = {
  superadmin: [
    ["teams", "Equipes", "▣"],
    ["dashboard", "Dashboard geral", "◆"],
    ["students", "Alunos", "◼"],
  ],
  admin: [
    ["dashboard", "Dashboard", "◆"],
    ["students", "Alunos", "◼"],
    ["attendance", "Presenças", "✓"],
    ["classes", "Turmas", "▣"],
    ["notices", "Avisos", "●"],
    ["evolution", "Evolução", "▲"],
  ],
  aluno: [
    ["overview", "Meus dados", "◆"],
    ["studentClassmates", "Minha turma", "▣"],
    ["studentAttendance", "Presença", "✓"],
    ["studentEvolution", "Evolução", "▲"],
    ["studentNotices", "Avisos", "●"],
  ],
};

document.addEventListener("DOMContentLoaded", init);

async function init() {
  const accent = localStorage.getItem("onyx-accent-hue") || "208";
  els.themeAccent.value = accent;
  document.documentElement.style.setProperty("--accent-hue", accent);
  initEmailService();

  bindEvents();
  const { data } = await db.auth.getSession();
  if (data.session) {
    await startApp(data.session);
  } else {
    showAuth();
  }

  db.auth.onAuthStateChange(async (_event, session) => {
    if (session) {
      await startApp(session);
    } else {
      showAuth();
    }
  });
}

function bindEvents() {
  els.loginForm.addEventListener("submit", handleLogin);
  els.logoutBtn.addEventListener("click", () => db.auth.signOut());
  els.blockedLogoutBtn.addEventListener("click", () => db.auth.signOut());
  els.menuBtn.addEventListener("click", () => els.sidebar.classList.toggle("open"));
  els.newStudentBtn.addEventListener("click", () => openStudentDialog());
  els.bulkStudentsBtn.addEventListener("click", openBulkStudentsDialog);
  els.closeStudentDialogBtn.addEventListener("click", closeStudentDialog);
  els.cancelStudentBtn.addEventListener("click", closeStudentDialog);
  els.closeBulkStudentsDialogBtn.addEventListener("click", closeBulkStudentsDialog);
  els.cancelBulkStudentsBtn.addEventListener("click", closeBulkStudentsDialog);
  els.downloadStudentsTemplateBtn.addEventListener("click", downloadStudentsTemplate);
  els.bulkStudentsFile.addEventListener("change", importBulkStudentsFile);
  els.createBulkStudentsBtn.addEventListener("click", createBulkStudents);
  els.saveStudentBtn.addEventListener("click", saveStudent);
  els.saveAttendanceBtn.addEventListener("click", saveAttendance);
  els.prevMonthBtn.addEventListener("click", () => changeAttendanceMonth(-1));
  els.nextMonthBtn.addEventListener("click", () => changeAttendanceMonth(1));
  els.todayAttendanceBtn.addEventListener("click", () => selectAttendanceDate(getLocalDateString(new Date())));
  els.attendanceDateInput.addEventListener("change", (event) => selectAttendanceDate(event.target.value));
  els.studentSearch.addEventListener("input", renderStudents);
  els.statusFilter.addEventListener("change", renderStudents);
  els.teamForm.addEventListener("submit", createTeam);
  els.noticeForm.addEventListener("submit", saveNotice);
  els.themeAccent.addEventListener("input", (event) => {
    document.documentElement.style.setProperty("--accent-hue", event.target.value);
    localStorage.setItem("onyx-accent-hue", event.target.value);
  });
}

function initEmailService() {
  if (!isEmailConfigured()) return;
  if (!window.emailjs?.init) return;
  window.emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
}

async function handleLogin(event) {
  event.preventDefault();
  setAuthMessage("Entrando...");
  const submitButton = els.loginForm.querySelector("button[type='submit']");
  submitButton.disabled = true;

  const loginCandidates = getAuthEmailCandidatesFromLogin(els.email.value.trim());
  let error = null;
  for (const email of loginCandidates) {
    const result = await db.auth.signInWithPassword({
      email,
      password: els.password.value,
    });
    error = result.error;
    if (!error) break;
  }

  if (error) {
    const message = translateAuthError(error.message);
    setAuthMessage(message);
    showToast(message);
    submitButton.disabled = false;
    return;
  }

  setAuthMessage("");
  submitButton.disabled = false;
}

async function startApp(session) {
  state.session = session;
  els.authView.classList.add("hidden");
  els.appView.classList.remove("hidden");
  els.userEmail.textContent = getStudentLoginLabel(session.user.email);
  els.userInitial.textContent = (getStudentLoginLabel(session.user.email) || "U").charAt(0).toUpperCase();

  await loadProfile();
  await loadData();
  if (isTeamBlocked()) {
    showBlockedTeam();
    return;
  }
  configureRoleUI();
}

function showAuth() {
  state.session = null;
  state.profile = null;
  els.appView.classList.add("hidden");
  els.authView.classList.remove("hidden");
}

function showBlockedTeam() {
  els.authView.classList.add("hidden");
  els.appView.classList.remove("hidden");
  els.blockedTeamView.classList.remove("hidden");
  els.adminPanel.classList.add("hidden");
  els.studentPanel.classList.add("hidden");
  els.pageTitle.textContent = "Equipe indisponível";
  els.sidebarBrandName.textContent = getDisplayTeamName();
  els.roleLabel.textContent = "Acesso bloqueado";
  els.welcomeText.textContent = getDisplayTeamName();
  els.mainNav.innerHTML = "";
}

async function loadProfile() {
  const user = state.session.user;
  const { data, error } = await db
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    showToast(`Não foi possível carregar o perfil: ${error.message}`);
  }

  state.profile = data || {
    id: user.id,
    email: user.email,
    nome: user.user_metadata?.nome || user.email?.split("@")[0] || "Usuário",
    tipo: user.user_metadata?.tipo || "aluno",
    equipe_id: user.user_metadata?.equipe_id || null,
  };

  state.currentTeam = await loadCurrentTeam();
}

async function loadCurrentTeam() {
  const teamId = state.profile?.equipe_id;
  if (teamId) {
    const team = await safeSelect("equipes", "*", { match: { id: teamId }, single: true, silent: true });
    if (team) return team;
  }
  if (state.profile?.equipe_nome) {
    return { id: teamId, nome: state.profile.equipe_nome };
  }
  return null;
}

async function loadData() {
  if (isAdmin()) {
    const teamMatch = !isSuperAdmin() && state.profile?.equipe_id ? { equipe_id: state.profile.equipe_id } : null;
    const requests = [
      safeSelect("alunos", "*", { match: teamMatch, order: "created_at", ascending: false }),
      safeSelect("presencas", "*", { order: "data", ascending: false }),
      safeSelect("avisos", "*", { match: teamMatch, order: "created_at", ascending: false }),
    ];

    if (isSuperAdmin()) {
      requests.push(safeSelect("equipes", "*", { order: "created_at", ascending: false }));
      requests.push(safeSelect("profiles", "*", { order: "created_at", ascending: false, silent: true }));
    }

    const [alunos, presencas, avisos, equipes = [], profiles = []] = await Promise.all(requests);

    state.alunos = alunos;
    state.presencas = presencas;
    state.avisos = avisos;
    state.equipes = equipes;
    state.profiles = profiles;
    return;
  }

  const aluno = await findCurrentStudent();
  state.currentStudent = aluno;
  if (!state.currentTeam && aluno?.equipe_id) {
    state.currentTeam = await safeSelect("equipes", "*", { match: { id: aluno.equipe_id }, single: true, silent: true });
    if (!state.currentTeam && aluno.equipe_nome) state.currentTeam = { id: aluno.equipe_id, nome: aluno.equipe_nome };
  }
  state.alunos = aluno ? await safeSelect("alunos", "*", { match: { turma: aluno.turma || "primeira", equipe_id: aluno.equipe_id }, order: "nome", ascending: true }) : [];
  if (aluno && !state.alunos.some((item) => String(item.id) === String(aluno.id))) {
    state.alunos = [aluno, ...state.alunos];
  }
  state.presencas = aluno ? await safeSelect("presencas", "*", { match: { aluno_id: aluno.id }, order: "data", ascending: false }) : [];
  state.avisos = await safeSelect("avisos", "*", { order: "created_at", ascending: false });
}

async function findCurrentStudent() {
  const user = state.session.user;
  const byProfile = await safeSelect("alunos", "*", { match: { profile_id: user.id }, single: true });
  if (byProfile) return byProfile;
  return safeSelect("alunos", "*", { match: { email: user.email }, single: true });
}

async function safeSelect(table, columns, options = {}) {
  let query = db.from(table).select(columns);

  if (options.match) {
    const cleanMatch = Object.fromEntries(Object.entries(options.match).filter(([, value]) => value !== null && value !== undefined && value !== ""));
    if (Object.keys(cleanMatch).length) query = query.match(cleanMatch);
  }
  if (options.order) query = query.order(options.order, { ascending: options.ascending ?? true });
  if (options.single) {
    const { data, error } = await query.maybeSingle();
    if (error) {
      if (!options.silent) showToast(`Erro em ${table}: ${error.message}`);
      return null;
    }
    return data;
  }

  const { data, error } = await query;
  if (error) {
    if (!options.silent) showToast(`Erro em ${table}: ${error.message}`);
    return [];
  }
  return data || [];
}

function configureRoleUI() {
  const role = getAccessRole();
  const displayName = getDisplayTeamName();
  state.currentView = role === "superadmin" ? "teams" : role === "admin" ? "dashboard" : "overview";
  els.roleLabel.textContent = role === "superadmin" ? "Superadmin" : role === "admin" ? "Administrador" : "Aluno";
  els.sidebarBrandName.textContent = displayName;
  els.welcomeText.textContent = role === "superadmin"
    ? "Olá, ONYX DOJO"
    : `${displayName} • ${state.profile?.nome || state.session.user.email}`;
  els.blockedTeamView.classList.add("hidden");
  els.adminPanel.classList.toggle("hidden", !["admin", "superadmin"].includes(role));
  els.studentPanel.classList.toggle("hidden", role !== "aluno");
  renderNav(role);
  renderCurrentView();
}

function renderNav(role) {
  els.mainNav.innerHTML = navByRole[role].map(([id, label, icon]) => `
    <button class="nav-button ${state.currentView === id ? "active" : ""}" type="button" data-view="${id}">
      <span>${icon}</span>
      <span>${label}</span>
    </button>
  `).join("");

  els.mainNav.querySelectorAll(".nav-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.currentView = button.dataset.view;
      els.sidebar.classList.remove("open");
      renderCurrentView();
      renderNav(role);
    });
  });
}

function renderCurrentView() {
  hideSections();
  const titles = {
    dashboard: "Dashboard",
    teams: "Equipes",
    students: "Alunos",
    attendance: "Presenças",
    classes: "Turmas",
    notices: "Avisos",
    evolution: "Evolução",
    overview: "Meus dados",
    studentClassmates: "Minha turma",
    studentAttendance: "Minha presença",
    studentEvolution: "Minha evolução",
    studentNotices: "Avisos",
  };
  els.pageTitle.textContent = titles[state.currentView] || "Dashboard";

  if (isAdmin()) {
    if (state.currentView === "teams") renderTeams();
    if (state.currentView === "dashboard") renderAdminDashboard();
    if (state.currentView === "students") renderStudents();
    if (state.currentView === "attendance") renderAttendance();
    if (state.currentView === "classes") renderClasses();
    if (state.currentView === "notices") renderAdminNotices();
    if (state.currentView === "evolution") renderEvolution();
  } else {
    if (state.currentView === "overview") renderStudentOverview();
    if (state.currentView === "studentClassmates") renderStudentClassmates();
    if (state.currentView === "studentAttendance") renderStudentAttendance();
    if (state.currentView === "studentEvolution") renderStudentEvolution();
    if (state.currentView === "studentNotices") renderStudentNotices();
  }
}

function hideSections() {
  [
    els.adminDashboard,
    els.studentsView,
    els.attendanceView,
    els.classesView,
    els.teamsView,
    els.blockedTeamView,
    els.noticesView,
    els.evolutionView,
    els.studentOverview,
    els.studentClassmates,
    els.studentAttendance,
    els.studentEvolution,
    els.studentNotices,
  ].forEach((section) => section.classList.add("hidden"));
}

function renderAdminDashboard() {
  els.adminDashboard.classList.remove("hidden");
  const active = state.alunos.filter((aluno) => aluno.status === "ativo").length;
  const absences = state.presencas.filter((item) => item.presente === false).length;
  const present = state.presencas.filter((item) => item.presente === true).length;
  const modalityCounts = countBy(state.alunos, "modalidade");
  const paymentAlerts = getPaymentAlerts(state.alunos);

  els.adminDashboard.innerHTML = `
    <div class="stats-grid">
      ${statCard("Alunos ativos", active, "◆")}
      ${statCard("Total de alunos", state.alunos.length, "◼")}
      ${statCard("Presenças", present, "✓")}
      ${statCard(isPaidTeam() ? "Mensalidades a vencer" : "Faltas", isPaidTeam() ? paymentAlerts.length : absences, "!")}
    </div>
    ${isPaidTeam() ? `
      <div class="chart-card">
        <div class="section-header">
          <div>
            <p class="eyebrow">Mensalidades</p>
            <h2>Alertas dos próximos vencimentos</h2>
          </div>
        </div>
        <div class="timeline">${renderPaymentAlerts(paymentAlerts)}</div>
      </div>
    ` : ""}
    <div class="dashboard-grid">
      <div class="chart-card">
        <div class="section-header">
          <div>
            <p class="eyebrow">Modalidades</p>
            <h2>Distribuição dos alunos</h2>
          </div>
        </div>
        <div class="bars">${renderBars(modalityCounts)}</div>
      </div>
      <div class="chart-card">
        <div class="section-header">
          <div>
            <p class="eyebrow">Alertas</p>
            <h2>Alunos com mais faltas</h2>
          </div>
        </div>
        <div class="timeline">${renderAbsenceRanking()}</div>
      </div>
    </div>
  `;
}

function statCard(label, value, icon) {
  return `
    <article class="stat-card">
      <div>
        <p class="metric-label">${label}</p>
        <p class="stat-value">${value}</p>
      </div>
      <span class="stat-icon">${icon}</span>
    </article>
  `;
}

function renderBars(counts) {
  const entries = Object.entries(counts);
  if (!entries.length) return `<p class="empty-state">Nenhum aluno cadastrado ainda.</p>`;
  const max = Math.max(...entries.map(([, count]) => count), 1);
  return entries.map(([label, count]) => `
    <div class="bar-row">
      <strong>${escapeHtml(label || "Sem modalidade")}</strong>
      <div class="bar-track"><div class="bar-fill" style="width:${(count / max) * 100}%"></div></div>
      <span>${count}</span>
    </div>
  `).join("");
}

function renderAbsenceRanking() {
  const ranking = state.alunos.map((aluno) => ({
    aluno,
    faltas: state.presencas.filter((item) => item.aluno_id === aluno.id && item.presente === false).length,
  })).sort((a, b) => b.faltas - a.faltas).slice(0, 5);

  if (!ranking.length) return `<p class="empty-state">Sem dados de faltas por enquanto.</p>`;
  return ranking.map(({ aluno, faltas }) => `
    <article class="evolution-item">
      <div>
        <h3>${escapeHtml(aluno.nome)}</h3>
        <p>${escapeHtml(aluno.modalidade || "Modalidade não informada")}</p>
      </div>
      <span class="status-badge ${faltas ? "pausado" : "ativo"}">${faltas} faltas</span>
    </article>
  `).join("");
}

function renderStudents() {
  els.studentsView.classList.remove("hidden");
  const term = els.studentSearch.value.trim().toLowerCase();
  const status = els.statusFilter.value;
  const filtered = state.alunos.filter((aluno) => {
    const text = `${aluno.nome} ${aluno.email} ${getStudentLoginLabel(aluno.email)} ${aluno.modalidade} ${aluno.faixa} ${getClassLabel(aluno.turma)}`.toLowerCase();
    return (!term || text.includes(term)) && (!status || aluno.status === status);
  });

  els.studentsList.innerHTML = filtered.length ? filtered.map((aluno) => `
    <article class="student-card">
      <div class="student-card-header">
        <div>
          <h3>${escapeHtml(aluno.nome)}</h3>
          <p class="student-meta">${escapeHtml(getStudentLoginLabel(aluno.email))}</p>
        </div>
        <span class="status-badge ${escapeHtml(aluno.status || "ativo")}">${escapeHtml(aluno.status || "ativo")}</span>
      </div>
      <div class="profile-grid">
        ${metric("Modalidade", aluno.modalidade || "-")}
        ${metric("Turma", getClassLabel(aluno.turma))}
        ${metric("Faixa", aluno.faixa || "-")}
        ${metric("Graus", aluno.graus ?? 0)}
        ${isPaidTeam() ? metric("Mensalidade", getPaymentSummary(aluno)) : ""}
        ${metric("Nascimento", aluno.data_nascimento ? formatDate(aluno.data_nascimento) : "-")}
        ${metric("Contato", aluno.contato_aluno || aluno.responsavel_contato || "-")}
      </div>
      ${aluno.ficha_url ? `<a class="file-link" href="${escapeHtml(aluno.ficha_url)}" target="_blank" rel="noreferrer">Abrir ficha de inscrição</a>` : ""}
      <div class="student-actions">
        <button class="ghost-button" type="button" data-edit="${aluno.id}">Editar</button>
        <button class="danger-button" type="button" data-delete="${aluno.id}">Excluir</button>
      </div>
    </article>
  `).join("") : `<p class="empty-state">Nenhum aluno encontrado.</p>`;

  els.studentsList.querySelectorAll("[data-edit]").forEach((button) => {
    button.addEventListener("click", () => openStudentDialog(button.dataset.edit));
  });
  els.studentsList.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => deleteStudent(button.dataset.delete));
  });
}

function renderAttendance() {
  els.attendanceView.classList.remove("hidden");
  els.attendanceDateInput.value = state.attendanceDate;
  els.attendanceDateLabel.textContent = formatDate(state.attendanceDate);
  renderAttendanceCalendar();

  const savedByStudent = new Map(
    state.presencas
      .filter((item) => item.data === state.attendanceDate)
      .map((item) => [String(item.aluno_id), item])
  );
  const activeStudents = state.alunos.filter((aluno) => aluno.status !== "inativo");
  els.attendanceList.innerHTML = activeStudents.length ? activeStudents.map((aluno) => `
    <label class="attendance-row">
      <div>
        <strong>${escapeHtml(aluno.nome)}</strong>
        <p class="student-meta">${escapeHtml(aluno.modalidade || "-")} • ${escapeHtml(aluno.faixa || "Sem faixa")}</p>
      </div>
      <span class="toggle">
        <input type="checkbox" data-attendance="${aluno.id}" ${savedByStudent.get(String(aluno.id))?.presente === false ? "" : "checked"}>
        Presente
      </span>
    </label>
  `).join("") : `<p class="empty-state">Cadastre alunos para controlar a chamada.</p>`;

  els.attendanceList.querySelectorAll("[data-attendance]").forEach((check) => {
    check.addEventListener("change", updateAttendanceCount);
  });
  updateAttendanceCount();
}

function renderAttendanceCalendar() {
  const monthDate = new Date(state.attendanceMonth.getFullYear(), state.attendanceMonth.getMonth(), 1);
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstWeekday = monthDate.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const selected = state.attendanceDate;
  const today = getLocalDateString(new Date());
  const daysWithAttendance = new Set(state.presencas.map((item) => item.data).filter(Boolean));

  els.calendarMonthLabel.textContent = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(monthDate);

  const blanks = Array.from({ length: firstWeekday }, () => `<span class="calendar-empty"></span>`);
  const days = Array.from({ length: daysInMonth }, (_, index) => {
    const day = index + 1;
    const date = getLocalDateString(new Date(year, month, day));
    const classes = [
      "calendar-day",
      date === selected ? "selected" : "",
      date === today ? "today" : "",
      daysWithAttendance.has(date) ? "has-attendance" : "",
    ].filter(Boolean).join(" ");

    return `<button class="${classes}" type="button" data-date="${date}">${day}</button>`;
  });

  els.attendanceCalendar.innerHTML = [...blanks, ...days].join("");
  els.attendanceCalendar.querySelectorAll("[data-date]").forEach((button) => {
    button.addEventListener("click", () => selectAttendanceDate(button.dataset.date));
  });
}

function selectAttendanceDate(date) {
  if (!date) return;
  state.attendanceDate = date;
  const [year, month] = date.split("-").map(Number);
  state.attendanceMonth = new Date(year, month - 1, 1);
  renderAttendance();
}

function changeAttendanceMonth(direction) {
  state.attendanceMonth = new Date(
    state.attendanceMonth.getFullYear(),
    state.attendanceMonth.getMonth() + direction,
    1
  );
  renderAttendance();
}

function updateAttendanceCount() {
  const checks = [...els.attendanceList.querySelectorAll("[data-attendance]")];
  const present = checks.filter((check) => check.checked).length;
  els.attendanceCount.textContent = `${present} presentes`;
}

function renderAdminNotices() {
  els.noticesView.classList.remove("hidden");
  els.adminNoticesList.innerHTML = renderNoticesList(state.avisos, true);
  els.adminNoticesList.querySelectorAll("[data-delete-notice]").forEach((button) => {
    button.addEventListener("click", () => deleteNotice(button.dataset.deleteNotice));
  });
}

function renderClasses() {
  els.classesView.classList.remove("hidden");
  const groups = ["primeira", "segunda"].map((turma) => ({
    turma,
    alunos: state.alunos
      .filter((aluno) => normalizeClass(aluno.turma) === turma)
      .sort((a, b) => String(a.nome || "").localeCompare(String(b.nome || ""), "pt-BR")),
  }));

  els.classesList.innerHTML = groups.map(({ turma, alunos }) => `
    <article class="student-card">
      <div class="student-card-header">
        <div>
          <h3>${getClassLabel(turma)}</h3>
          <p class="student-meta">${alunos.length} alunos cadastrados</p>
        </div>
        <span class="status-badge ativo">${alunos.filter((aluno) => aluno.status === "ativo").length} ativos</span>
      </div>
      <div class="class-roster">
        ${alunos.length ? alunos.map((aluno) => `
          <div class="roster-row">
            <div>
              <strong>${escapeHtml(aluno.nome)}</strong>
              <p class="student-meta">${escapeHtml(aluno.modalidade || "-")} • ${escapeHtml(aluno.faixa || "Sem faixa")}</p>
            </div>
            <span class="status-badge ${escapeHtml(aluno.status || "ativo")}">${escapeHtml(aluno.status || "ativo")}</span>
          </div>
        `).join("") : `<p class="empty-state">Nenhum aluno nessa turma.</p>`}
      </div>
    </article>
  `).join("");
}

function renderTeams() {
  els.teamsView.classList.remove("hidden");
  const clientAlerts = getClientPaymentAlerts(state.equipes);
  els.teamsList.innerHTML = state.equipes.length ? state.equipes.map((equipe) => {
    const totalAlunos = state.alunos.filter((aluno) => aluno.equipe_id === equipe.id).length;
    const admins = state.profiles.filter((profile) => profile.equipe_id === equipe.id && ["admin", "administrador"].includes(String(profile.tipo).toLowerCase()));
    const clientAlert = getClientPaymentAlertType(equipe);
    return `
      <article class="student-card">
        <div class="student-card-header">
          <div>
            <h3>${escapeHtml(equipe.nome || equipe.name || "Equipe")}</h3>
            <p class="student-meta">${escapeHtml(equipe.slug || "sem-identificador")}</p>
          </div>
          <span class="status-badge ${escapeHtml(equipe.status || "ativa")}">${escapeHtml(equipe.status || "ativa")}</span>
        </div>
        <div class="profile-grid">
          ${metric("Alunos", totalAlunos)}
          ${metric("Admins", admins.length)}
          ${metric("Tipo", getTeamTypeLabel(equipe.tipo))}
          ${metric("Mensalidade", getClientPaymentSummary(equipe))}
          ${metric("Criada em", formatDate(equipe.created_at))}
        </div>
        ${clientAlert ? `
          <div class="notice-item">
            <div>
              <h3>${clientAlert === "overdue" ? "Cliente atrasado" : "Cliente quase vencendo"}</h3>
              <p>Vencimento em ${formatDate(equipe.mensalidade_vencimento)}</p>
              <span class="notice-meta">Entre em contato com o responsável da equipe para renovar.</span>
            </div>
            <span class="status-badge ${clientAlert === "overdue" ? "inativo" : "pausado"}">${clientAlert === "overdue" ? "Atrasada" : "72h"}</span>
          </div>
        ` : ""}
        <div class="team-admin-list">
          ${admins.length ? admins.map((admin) => `
            <div class="roster-row">
              <div>
                <strong>${escapeHtml(admin.nome || "Admin")}</strong>
                <p class="student-meta">${escapeHtml(admin.email || "-")}</p>
              </div>
            </div>
          `).join("") : `<p class="empty-state">Nenhum admin adicional cadastrado.</p>`}
        </div>
        <details class="team-tools">
          <summary>Editar equipe</summary>
          <div class="form-grid">
            <label>Nome da equipe
              <input type="text" value="${escapeHtml(equipe.nome || "")}" data-team-name="${equipe.id}">
            </label>
            <label>Status
              <select data-team-status="${equipe.id}">
                <option value="ativa" ${equipe.status === "ativa" ? "selected" : ""}>Ativa</option>
                <option value="pausada" ${equipe.status === "pausada" ? "selected" : ""}>Pausada</option>
                <option value="inativa" ${equipe.status === "inativa" ? "selected" : ""}>Inativa</option>
                <option value="excluida" ${equipe.status === "excluida" ? "selected" : ""}>Excluída</option>
              </select>
            </label>
            <label>Tipo
              <select data-team-type="${equipe.id}">
                <option value="social" ${equipe.tipo !== "paga" ? "selected" : ""}>Projeto social</option>
                <option value="paga" ${equipe.tipo === "paga" ? "selected" : ""}>Equipe paga</option>
              </select>
            </label>
            <label>Mensalidade
              <select data-team-payment-status="${equipe.id}">
                <option value="ativa" ${equipe.mensalidade_status !== "atrasada" && equipe.mensalidade_status !== "isento" ? "selected" : ""}>Ativa</option>
                <option value="atrasada" ${equipe.mensalidade_status === "atrasada" ? "selected" : ""}>Atrasada</option>
                <option value="isento" ${equipe.mensalidade_status === "isento" ? "selected" : ""}>Isenta</option>
              </select>
            </label>
            <label>Pagou em
              <input type="date" value="${escapeHtml(equipe.mensalidade_paga_em || "")}" data-team-payment-paid="${equipe.id}">
            </label>
            <label>Vence em
              <input type="date" value="${escapeHtml(equipe.mensalidade_vencimento || "")}" data-team-payment-due="${equipe.id}">
            </label>
            <button class="primary-button compact" type="button" data-update-team="${equipe.id}">Salvar equipe</button>
            <button class="danger-button" type="button" data-delete-team="${equipe.id}">Excluir equipe</button>
          </div>
        </details>
        <details class="team-tools">
          <summary>Criar admins desta equipe</summary>
          <label class="wide">Admins em lote
            <textarea rows="4" data-team-admins="${equipe.id}" placeholder="Um por linha: Nome; email@dominio.com; senha"></textarea>
            <small>Exemplo: Maria Silva; maria@email.com; 12345678</small>
          </label>
          <button class="primary-button compact" type="button" data-create-team-admins="${equipe.id}">Criar admins</button>
        </details>
      </article>
    `;
  }).join("") : `<p class="empty-state">Nenhuma equipe criada ainda.</p>`;

  if (clientAlerts.length) {
    els.teamsList.insertAdjacentHTML("afterbegin", `
      <div class="chart-card wide-team-alert">
        <div class="section-header">
          <div>
            <p class="eyebrow">Clientes</p>
            <h2>Mensalidades de equipes</h2>
          </div>
        </div>
        <div class="timeline">${renderClientPaymentAlerts(clientAlerts)}</div>
      </div>
    `);
  }

  els.teamsList.querySelectorAll("[data-update-team]").forEach((button) => {
    button.addEventListener("click", () => updateTeam(button.dataset.updateTeam));
  });
  els.teamsList.querySelectorAll("[data-create-team-admins]").forEach((button) => {
    button.addEventListener("click", () => createTeamAdmins(button.dataset.createTeamAdmins));
  });
  els.teamsList.querySelectorAll("[data-delete-team]").forEach((button) => {
    button.addEventListener("click", () => deleteTeam(button.dataset.deleteTeam));
  });
}

function renderEvolution() {
  els.evolutionView.classList.remove("hidden");
  els.evolutionList.innerHTML = state.alunos.length ? state.alunos.map((aluno) => `
    <article class="evolution-item">
      <div>
        <h3>${escapeHtml(aluno.nome)}</h3>
        <p>${escapeHtml(aluno.faixa || "Sem faixa")} • ${aluno.graus ?? 0} graus • ${escapeHtml(aluno.modalidade || "-")}</p>
        <p class="notice-meta">${escapeHtml(aluno.historico_evolucao || "Sem histórico registrado.")}</p>
      </div>
      <button class="ghost-button" type="button" data-edit="${aluno.id}">Atualizar</button>
    </article>
  `).join("") : `<p class="empty-state">Sem alunos cadastrados.</p>`;

  els.evolutionList.querySelectorAll("[data-edit]").forEach((button) => {
    button.addEventListener("click", () => openStudentDialog(button.dataset.edit));
  });
}

function renderStudentOverview() {
  els.studentOverview.classList.remove("hidden");
  const aluno = state.currentStudent;
  if (!aluno) {
    els.studentOverview.innerHTML = `<p class="empty-state">Seu usuário ainda não está vinculado a um cadastro de aluno.</p>`;
    return;
  }

  els.studentOverview.innerHTML = `
    <div class="profile-card">
      <div class="section-header">
        <div>
          <p class="eyebrow">Aluno</p>
          <h2>${escapeHtml(aluno.nome)}</h2>
        </div>
        <span class="status-badge ${escapeHtml(aluno.status || "ativo")}">${escapeHtml(aluno.status || "ativo")}</span>
      </div>
      <div class="profile-grid">
        ${metric("Modalidade", aluno.modalidade || "-")}
        ${metric("Turma", getClassLabel(aluno.turma))}
        ${metric("Faixa", aluno.faixa || "-")}
        ${metric("Graus", aluno.graus ?? 0)}
        ${isPaidTeam() ? metric("Mensalidade", getPaymentSummary(aluno)) : ""}
        ${metric("Nascimento", aluno.data_nascimento ? formatDate(aluno.data_nascimento) : "-")}
        ${metric("Contato", aluno.contato_aluno || aluno.responsavel_contato || "-")}
      </div>
      ${aluno.ficha_url ? `<a class="file-link" href="${escapeHtml(aluno.ficha_url)}" target="_blank" rel="noreferrer">Abrir ficha de inscrição</a>` : ""}
    </div>
    ${isPaidTeam() ? `<div class="timeline">${renderPaymentAlerts(getPaymentAlerts([aluno]), true)}</div>` : ""}
    <div class="stats-grid">
      ${statCard("Presenças", state.presencas.filter((item) => item.presente).length, "✓")}
      ${statCard("Faltas", state.presencas.filter((item) => item.presente === false).length, "!")}
      ${statCard("Avisos", state.avisos.length, "●")}
      ${statCard("Registros", state.presencas.length, "◆")}
    </div>
  `;
}

function renderStudentClassmates() {
  els.studentClassmates.classList.remove("hidden");
  const aluno = state.currentStudent;
  if (!aluno) {
    els.studentClassmates.innerHTML = `<p class="empty-state">Seu usuário ainda não está vinculado a uma turma.</p>`;
    return;
  }

  const turma = normalizeClass(aluno.turma);
  const classmates = state.alunos
    .filter((item) => normalizeClass(item.turma) === turma)
    .sort((a, b) => String(a.nome || "").localeCompare(String(b.nome || ""), "pt-BR"));

  els.studentClassmates.innerHTML = `
    <div class="section-header">
      <div>
        <p class="eyebrow">${getClassLabel(turma)}</p>
        <h2>Minha turma</h2>
      </div>
      <span class="status-badge ativo">${classmates.length} alunos</span>
    </div>
    <div class="cards-grid">
      ${classmates.length ? classmates.map((item) => `
        <article class="student-card">
          <div class="student-card-header">
            <div>
              <h3>${escapeHtml(item.nome)}</h3>
              <p class="student-meta">${escapeHtml(item.modalidade || "-")}</p>
            </div>
            <span class="status-badge ${escapeHtml(item.status || "ativo")}">${escapeHtml(item.status || "ativo")}</span>
          </div>
          <div class="profile-grid">
            ${metric("Faixa", item.faixa || "-")}
            ${metric("Graus", item.graus ?? 0)}
            ${metric("Turma", getClassLabel(item.turma))}
          </div>
        </article>
      `).join("") : `<p class="empty-state">Nenhum colega encontrado nessa turma.</p>`}
    </div>
  `;
}

function renderStudentAttendance() {
  els.studentAttendance.classList.remove("hidden");
  els.studentAttendance.innerHTML = `
    <div class="section-header">
      <div>
        <p class="eyebrow">Histórico</p>
        <h2>Minha presença</h2>
      </div>
    </div>
    <div class="timeline">
      ${state.presencas.length ? state.presencas.map((item) => `
        <article class="notice-item">
          <div>
            <h3>${formatDate(item.data || item.created_at)}</h3>
            <p>${escapeHtml(item.observacao || "Registro de aula")}</p>
          </div>
          <span class="status-badge ${item.presente ? "ativo" : "inativo"}">${item.presente ? "Presente" : "Falta"}</span>
        </article>
      `).join("") : `<p class="empty-state">Nenhuma presença registrada ainda.</p>`}
    </div>
  `;
}

function renderStudentEvolution() {
  els.studentEvolution.classList.remove("hidden");
  const aluno = state.currentStudent;
  els.studentEvolution.innerHTML = `
    <div class="profile-card">
      <div class="section-header">
        <div>
          <p class="eyebrow">Graduação</p>
          <h2>Evolução</h2>
        </div>
      </div>
      <div class="profile-grid">
        ${metric("Faixa atual", aluno?.faixa || "-")}
        ${metric("Graus", aluno?.graus ?? 0)}
        ${metric("Modalidade", aluno?.modalidade || "-")}
      </div>
      <div class="timeline">
        <article class="evolution-item">
          <div>
            <h3>Histórico</h3>
            <p>${escapeHtml(aluno?.historico_evolucao || "Sem histórico registrado.")}</p>
          </div>
        </article>
      </div>
    </div>
  `;
}

function renderStudentNotices() {
  els.studentNotices.classList.remove("hidden");
  els.studentNotices.innerHTML = `
    <div class="section-header">
      <div>
        <p class="eyebrow">Comunicação</p>
        <h2>Avisos</h2>
      </div>
    </div>
    <div class="timeline">${renderNoticesList(state.avisos, false)}</div>
  `;
}

function renderNoticesList(avisos, adminMode) {
  if (!avisos.length) return `<p class="empty-state">Nenhum aviso publicado.</p>`;
  return avisos.map((aviso) => `
    <article class="notice-item">
      <div>
        <h3>${escapeHtml(aviso.titulo || "Aviso")}</h3>
        <p>${escapeHtml(aviso.mensagem || "")}</p>
        <span class="notice-meta">${formatDate(aviso.created_at)}</span>
      </div>
      ${adminMode ? `<button class="danger-button" type="button" data-delete-notice="${aviso.id}">Excluir</button>` : ""}
    </article>
  `).join("");
}

function metric(label, value) {
  return `
    <div class="profile-metric">
      <p class="metric-label">${escapeHtml(label)}</p>
      <strong>${escapeHtml(String(value))}</strong>
    </div>
  `;
}

function openStudentDialog(id = null) {
  state.editingStudentId = id;
  const aluno = id ? state.alunos.find((item) => String(item.id) === String(id)) : null;
  els.studentDialogTitle.textContent = aluno ? "Editar aluno" : "Novo aluno";
  els.studentForm.reset();

  document.querySelector("#studentName").value = aluno?.nome || "";
  document.querySelector("#studentEmail").value = aluno ? getStudentLoginLabel(aluno.email) : "";
  document.querySelector("#studentPassword").value = "";
  document.querySelector("#studentBirthDate").value = aluno?.data_nascimento || "";
  document.querySelector("#studentPhone").value = aluno?.contato_aluno || "";
  document.querySelector("#guardianName").value = aluno?.responsavel_nome || "";
  document.querySelector("#guardianPhone").value = aluno?.responsavel_contato || "";
  document.querySelector("#studentCpf").value = aluno?.cpf || "";
  document.querySelector("#studentRg").value = aluno?.rg || "";
  document.querySelector("#studentModality").value = aluno?.modalidade || "Jiu-jitsu";
  document.querySelector("#studentClass").value = normalizeClass(aluno?.turma);
  document.querySelector("#studentBelt").value = aluno?.faixa || "";
  document.querySelector("#studentDegrees").value = aluno?.graus ?? 0;
  document.querySelector("#studentStatus").value = aluno?.status || "ativo";
  document.querySelector("#studentPaymentStatus").value = aluno?.mensalidade_status || "ativa";
  document.querySelector("#studentPaymentPaidAt").value = aluno?.mensalidade_paga_em || "";
  document.querySelector("#studentPaymentDueAt").value = aluno?.mensalidade_vencimento || "";
  [els.studentPaymentField, els.studentPaymentPaidField, els.studentPaymentDueField].forEach((field) => {
    field.classList.toggle("hidden", !isPaidTeam());
  });
  document.querySelector("#studentStreet").value = aluno?.rua || "";
  document.querySelector("#studentNumber").value = aluno?.numero || "";
  document.querySelector("#studentDistrict").value = aluno?.bairro || "";
  document.querySelector("#studentCity").value = aluno?.cidade || "";
  document.querySelector("#studentZip").value = aluno?.cep || "";
  document.querySelector("#studentHealth").value = aluno?.saude_observacoes || "";
  document.querySelector("#studentHistory").value = aluno?.historico_evolucao || "";
  els.studentRegistrationCurrent.innerHTML = aluno?.ficha_url
    ? `<a href="${escapeHtml(aluno.ficha_url)}" target="_blank" rel="noreferrer">Ficha atual anexada</a>`
    : "PDF ou PNG.";
  els.studentPasswordField.classList.toggle("hidden", Boolean(aluno));
  els.studentDialog.showModal();
}

function closeStudentDialog() {
  state.editingStudentId = null;
  els.studentForm.reset();
  els.studentDialog.close();
}

function openBulkStudentsDialog() {
  els.bulkStudentsForm.reset();
  els.bulkStudentClass.value = "primeira";
  els.bulkStudentModality.value = "Jiu-jitsu";
  els.bulkStudentBelt.value = "Branca";
  els.bulkStudentsResult.classList.add("hidden");
  els.bulkStudentsResult.innerHTML = "";
  els.bulkStudentsDialog.showModal();
}

function closeBulkStudentsDialog() {
  els.bulkStudentsForm.reset();
  els.bulkStudentsResult.classList.add("hidden");
  els.bulkStudentsResult.innerHTML = "";
  els.bulkStudentsDialog.close();
}

function downloadStudentsTemplate() {
  const headers = ["nome", "email_ou_codigo", "senha", "turma", "modalidade", "faixa"];
  if (window.XLSX) {
    const workbook = window.XLSX.utils.book_new();
    const sheet = window.XLSX.utils.aoa_to_sheet([headers]);
    sheet["!cols"] = [
      { wch: 28 },
      { wch: 30 },
      { wch: 14 },
      { wch: 16 },
      { wch: 18 },
      { wch: 14 },
    ];
    window.XLSX.utils.book_append_sheet(workbook, sheet, "Alunos");
    window.XLSX.writeFile(workbook, "modelo-alunos-onyx-dojo.xlsx");
    return;
  }

  const csv = "\ufeff" + headers.join(";") + "\n";
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "modelo-alunos-onyx-dojo.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

async function importBulkStudentsFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  try {
    const rows = await readStudentsSpreadsheet(file);
    const lines = rowsToStudentBatchLines(rows);
    if (!lines.length) {
      showToast("Nao encontrei alunos validos na planilha.");
      return;
    }
    els.bulkStudentsInput.value = lines.join("\n");
    els.bulkStudentsResult.classList.add("hidden");
    els.bulkStudentsResult.innerHTML = "";
    showToast(`${lines.length} aluno(s) carregado(s) da planilha. Revise e clique em criar acessos.`);
  } catch (error) {
    showToast(`Erro ao importar planilha: ${error.message}`);
  } finally {
    event.target.value = "";
  }
}

async function readStudentsSpreadsheet(file) {
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (["xlsx", "xls"].includes(extension)) {
    if (!window.XLSX) {
      throw new Error("Biblioteca de Excel nao carregou. Use o modelo CSV ou recarregue a pagina.");
    }
    const buffer = await file.arrayBuffer();
    const workbook = window.XLSX.read(buffer, { type: "array" });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    return window.XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
  }

  const text = await file.text();
  return parseDelimitedRows(text, extension === "tsv" ? "\t" : null);
}

function rowsToStudentBatchLines(rows) {
  const cleanRows = rows
    .map((row) => row.map((cell) => String(cell ?? "").trim()))
    .filter((row) => row.some(Boolean));
  if (!cleanRows.length) return [];

  const header = cleanRows[0].map(normalizeSpreadsheetHeader);
  const hasHeader = ["nome", "email", "email_ou_codigo", "codigo", "login", "senha"].some((field) => header.includes(field));
  const loginIndex = firstAvailableHeaderIndex(header, ["email_ou_codigo", "codigo_acesso", "codigo", "login", "email"]);
  const dataRows = hasHeader ? cleanRows.slice(1) : cleanRows;
  const indexes = hasHeader
    ? {
        nome: header.indexOf("nome"),
        email: loginIndex,
        senha: header.indexOf("senha"),
        turma: header.indexOf("turma"),
        modalidade: header.indexOf("modalidade"),
        faixa: header.indexOf("faixa"),
      }
    : { nome: 0, email: 1, senha: 2, turma: 3, modalidade: 4, faixa: 5 };

  return dataRows
    .map((row) => [
      getSpreadsheetCell(row, indexes.nome),
      getSpreadsheetCell(row, indexes.email),
      getSpreadsheetCell(row, indexes.senha),
      getSpreadsheetCell(row, indexes.turma),
      getSpreadsheetCell(row, indexes.modalidade),
      getSpreadsheetCell(row, indexes.faixa),
    ])
    .filter(([nome, email, senha]) => nome || email || senha)
    .map((parts) => parts.join("; "));
}

function parseDelimitedRows(text, fixedDelimiter = null) {
  const value = text.replace(/^\ufeff/, "");
  const delimiter = fixedDelimiter || detectDelimiter(value);
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < value.length; index++) {
    const char = value[index];
    const next = value[index + 1];
    if (char === '"' && quoted && next === '"') {
      cell += '"';
      index++;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === delimiter && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  row.push(cell);
  rows.push(row);
  return rows;
}

function detectDelimiter(text) {
  const firstLine = text.split(/\r?\n/).find((line) => line.trim()) || "";
  const candidates = [";", ",", "\t"];
  return candidates
    .map((delimiter) => ({ delimiter, count: firstLine.split(delimiter).length }))
    .sort((a, b) => b.count - a.count)[0].delimiter;
}

function normalizeSpreadsheetHeader(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function firstAvailableHeaderIndex(header, names) {
  return names.map((name) => header.indexOf(name)).find((index) => index >= 0) ?? -1;
}

function getSpreadsheetCell(row, index) {
  return index >= 0 ? String(row[index] ?? "").trim() : "";
}

async function createBulkStudents() {
  const students = parseStudentBatch(els.bulkStudentsInput.value);
  if (!students.length) {
    showToast("Informe pelo menos um aluno com nome e senha.");
    return;
  }

  const invalid = students.filter((student) => !student.nome || !isValidEmail(student.email) || student.password.length < 6);
  if (invalid.length) {
    renderBulkStudentsResult(invalid.map((student) => ({
      ok: false,
      nome: student.nome || "Linha sem nome",
      email: getStudentLoginLabel(student.email) || "-",
      message: "Revise nome, login e senha com pelo menos 6 caracteres.",
    })));
    showToast("Algumas linhas precisam de ajuste antes de criar os acessos.");
    return;
  }

  const seenEmails = new Set();
  const duplicated = students.filter((student) => {
    const email = student.email.toLowerCase();
    if (seenEmails.has(email)) return true;
    seenEmails.add(email);
    return false;
  });
  if (duplicated.length) {
    renderBulkStudentsResult(duplicated.map((student) => ({
      ok: false,
      nome: student.nome,
      email: getStudentLoginLabel(student.email),
      message: "Login repetido na lista.",
    })));
    showToast("Remova logins repetidos da lista.");
    return;
  }

  const results = [];
  els.createBulkStudentsBtn.disabled = true;
  els.createBulkStudentsBtn.textContent = "Criando 0/" + students.length;

  for (const [index, student] of students.entries()) {
    els.createBulkStudentsBtn.textContent = `Criando ${index + 1}/${students.length}`;
    try {
      await createUserWithFunction(buildStudentAccessPayload(student, student.password));
      let emailMessage = "Criado";
      try {
        if (!isTechnicalAccessEmail(student.email)) {
          await sendWelcomeEmail({
            studentName: student.nome,
            studentEmail: student.email,
            studentPassword: student.password,
            teamName: getDisplayTeamName(),
            masterName: state.profile?.nome || state.session.user.email,
            loginUrl: APP_CONFIG.appUrl,
          });
          emailMessage = isEmailConfigured() ? "Criado e email enviado" : "Criado";
        } else {
          emailMessage = `Criado com codigo ${getStudentLoginLabel(student.email)}`;
        }
      } catch (emailError) {
        emailMessage = `Criado, mas email falhou: ${emailError.message}`;
      }
      results.push({ ok: true, nome: student.nome, email: getStudentLoginLabel(student.email), message: emailMessage });
    } catch (error) {
      results.push({ ok: false, nome: student.nome, email: getStudentLoginLabel(student.email), message: error.message });
    }
    renderBulkStudentsResult(results);
  }

  const created = results.filter((item) => item.ok).length;
  const failed = results.length - created;
  els.createBulkStudentsBtn.disabled = false;
  els.createBulkStudentsBtn.textContent = "Criar acessos";
  showToast(`${created} aluno(s) criado(s).${failed ? ` ${failed} com erro.` : ""}`);

  if (created) {
    await loadData();
    renderCurrentView();
  }
}

function parseStudentBatch(value) {
  const defaultClass = els.bulkStudentClass.value;
  const defaultModality = els.bulkStudentModality.value;
  const defaultBelt = els.bulkStudentBelt.value.trim() || "Branca";
  let nextAccessNumber = getNextAccessNumber();

  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [nome = "", email = "", password = "", turma = "", modalidade = "", faixa = ""] = line.split(";").map((part) => part.trim());
      const login = email || formatAccessCode(nextAccessNumber++);
      return {
        nome,
        email: getAuthEmailFromLogin(login),
        password,
        turma: normalizeClass(turma || defaultClass),
        modalidade: modalidade || defaultModality,
        faixa: faixa || defaultBelt,
        graus: 0,
        status: "ativo",
        mensalidade_status: "ativa",
        mensalidade_paga_em: null,
        mensalidade_vencimento: null,
        data_nascimento: null,
        contato_aluno: "",
        responsavel_nome: "",
        responsavel_contato: "",
        cpf: "",
        rg: "",
        rua: "",
        numero: "",
        bairro: "",
        cidade: "",
        cep: "",
        saude_observacoes: "",
        historico_evolucao: "",
      };
    });
}

function renderBulkStudentsResult(results) {
  els.bulkStudentsResult.classList.remove("hidden");
  els.bulkStudentsResult.innerHTML = results.map((result) => `
    <article class="bulk-result-row ${result.ok ? "ok" : "error"}">
      <div>
        <strong>${escapeHtml(result.nome)}</strong>
        <span>${escapeHtml(result.email)}</span>
      </div>
      <p>${escapeHtml(result.message)}</p>
    </article>
  `).join("");
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ""));
}

function getAuthEmailFromLogin(value) {
  return getAuthEmailCandidatesFromLogin(value)[0] || String(value || "").trim().toLowerCase();
}

function getAuthEmailCandidatesFromLogin(value) {
  const login = String(value || "").trim().toLowerCase();
  if (!login) return [""];
  if (isValidEmail(login)) return [login];

  const candidates = [];
  const technicalDomains = [ACCESS_LOGIN_DOMAIN, ...LEGACY_ACCESS_LOGIN_DOMAINS];
  const alphanumericCode = normalizeAlphanumericAccessCode(login);
  if (alphanumericCode) {
    pushAccessEmailCandidates(candidates, alphanumericCode, technicalDomains);

    const compactCode = alphanumericCode.replace(/-/g, "");
    if (compactCode !== alphanumericCode) {
      pushAccessEmailCandidates(candidates, compactCode, technicalDomains);
    }

    const letters = compactCode.match(/^[a-z]+/)?.[0] || "";
    const digits = compactCode.replace(/\D/g, "");
    if (letters && digits) {
      const checkDigit = calculateAccessCheckDigit(digits.padStart(9, "0").slice(-9));
      pushAccessEmailCandidates(candidates, `${letters}${digits}-${checkDigit}`, technicalDomains);
      pushAccessEmailCandidates(candidates, digits, technicalDomains);
    }
  }

  const code = normalizeAccessCode(login);
  if (code) pushAccessEmailCandidates(candidates, code, technicalDomains);

  const rawDigits = login.replace(/\D/g, "");
  if (rawDigits) {
    pushAccessEmailCandidates(candidates, rawDigits, technicalDomains);
    pushAccessEmailCandidates(candidates, rawDigits.padStart(9, "0").slice(-9), technicalDomains);
  }

  return [...new Set(candidates.length ? candidates : [login])];
}

function normalizeAlphanumericAccessCode(value) {
  const raw = String(value || "").trim().toLowerCase();
  const local = raw.includes("@") ? raw.split("@")[0] : raw;
  const code = local
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9-]/g, "");
  return /[a-z]/.test(code) && /\d/.test(code) ? code : "";
}

function pushAccessEmailCandidates(candidates, code, domains) {
  domains.forEach((domain) => candidates.push(`${code}@${domain}`));
}

function normalizeAccessCode(value) {
  const raw = String(value || "").trim().toLowerCase();
  const local = raw.includes("@") ? raw.split("@")[0] : raw;
  const digits = local.replace(/\D/g, "");
  if (!digits) return "";

  const numberPart = digits.length > 9 ? digits.slice(0, 9) : digits.padStart(9, "0");
  const checkDigit = digits.length > 9 ? digits.slice(9, 10) : calculateAccessCheckDigit(numberPart);
  return `${numberPart}-${checkDigit || calculateAccessCheckDigit(numberPart)}`;
}

function formatAccessCode(number) {
  const numberPart = String(number).replace(/\D/g, "").slice(-9).padStart(9, "0");
  return `${numberPart}-${calculateAccessCheckDigit(numberPart)}`;
}

function calculateAccessCheckDigit(numberPart) {
  const sum = String(numberPart)
    .padStart(9, "0")
    .split("")
    .reduce((total, digit, index) => total + Number(digit) * (index + 2), 0);
  return String(sum % 10);
}

function getNextAccessNumber() {
  const usedNumbers = state.alunos
    .map((aluno) => getAccessNumberFromEmail(aluno.email))
    .filter((number) => Number.isFinite(number));
  return usedNumbers.length ? Math.max(...usedNumbers) + 1 : 1;
}

function getAccessNumberFromEmail(email) {
  if (!isTechnicalAccessEmail(email)) return null;
  const number = String(email).split("@")[0].replace(/\D/g, "").slice(0, 9);
  return number ? Number(number) : null;
}

function isTechnicalAccessEmail(email) {
  const value = String(email || "").toLowerCase();
  return [ACCESS_LOGIN_DOMAIN, ...LEGACY_ACCESS_LOGIN_DOMAINS].some((domain) => value.endsWith(`@${domain}`));
}

function getStudentLoginLabel(email) {
  if (!email) return "Sem login";
  return isTechnicalAccessEmail(email) ? String(email).split("@")[0] : email;
}

function buildStudentAccessPayload(payload, password) {
  return {
    nome: payload.nome,
    email: payload.email,
    password,
    tipo: "aluno",
    equipe_id: state.profile?.equipe_id || null,
    aluno: {
      modalidade: payload.modalidade,
      turma: payload.turma,
      faixa: payload.faixa,
      graus: payload.graus,
      status: payload.status,
      mensalidade_status: payload.mensalidade_status,
      mensalidade_paga_em: payload.mensalidade_paga_em,
      mensalidade_vencimento: payload.mensalidade_vencimento,
      data_nascimento: payload.data_nascimento,
      contato_aluno: payload.contato_aluno,
      responsavel_nome: payload.responsavel_nome,
      responsavel_contato: payload.responsavel_contato,
      cpf: payload.cpf,
      rg: payload.rg,
      rua: payload.rua,
      numero: payload.numero,
      bairro: payload.bairro,
      cidade: payload.cidade,
      cep: payload.cep,
      saude_observacoes: payload.saude_observacoes,
      historico_evolucao: payload.historico_evolucao,
    },
  };
}

async function saveStudent() {
  const password = document.querySelector("#studentPassword").value.trim();
  const loginInput = document.querySelector("#studentEmail").value.trim();
  const payload = {
    nome: document.querySelector("#studentName").value.trim(),
    email: state.editingStudentId
      ? getAuthEmailFromLogin(loginInput)
      : getAuthEmailFromLogin(loginInput || formatAccessCode(getNextAccessNumber())),
    data_nascimento: document.querySelector("#studentBirthDate").value || null,
    contato_aluno: document.querySelector("#studentPhone").value.trim(),
    responsavel_nome: document.querySelector("#guardianName").value.trim(),
    responsavel_contato: document.querySelector("#guardianPhone").value.trim(),
    cpf: document.querySelector("#studentCpf").value.trim(),
    rg: document.querySelector("#studentRg").value.trim(),
    modalidade: document.querySelector("#studentModality").value,
    turma: document.querySelector("#studentClass").value,
    faixa: document.querySelector("#studentBelt").value.trim() || "Branca",
    graus: Number(document.querySelector("#studentDegrees").value || 0),
    status: document.querySelector("#studentStatus").value,
    mensalidade_status: document.querySelector("#studentPaymentStatus").value,
    mensalidade_paga_em: document.querySelector("#studentPaymentPaidAt").value || null,
    mensalidade_vencimento: document.querySelector("#studentPaymentDueAt").value || null,
    rua: document.querySelector("#studentStreet").value.trim(),
    numero: document.querySelector("#studentNumber").value.trim(),
    bairro: document.querySelector("#studentDistrict").value.trim(),
    cidade: document.querySelector("#studentCity").value.trim(),
    cep: document.querySelector("#studentZip").value.trim(),
    saude_observacoes: document.querySelector("#studentHealth").value.trim(),
    historico_evolucao: document.querySelector("#studentHistory").value.trim(),
  };

  if (!payload.nome || !isValidEmail(payload.email)) {
    showToast("Informe nome e um email/codigo valido do aluno.");
    return;
  }

  if (!state.editingStudentId && password.length < 6) {
    showToast("Informe uma senha com pelo menos 6 caracteres para criar o login.");
    return;
  }

  if (!state.editingStudentId && password) {
    els.saveStudentBtn.disabled = true;
    els.saveStudentBtn.textContent = "Criando login...";

    try {
      const created = await createUserWithFunction({
        nome: payload.nome,
        email: payload.email,
        password,
        tipo: "aluno",
        equipe_id: state.profile?.equipe_id || null,
        aluno: {
          modalidade: payload.modalidade,
          turma: payload.turma,
          faixa: payload.faixa,
          graus: payload.graus,
          status: payload.status,
          mensalidade_status: payload.mensalidade_status,
          mensalidade_paga_em: payload.mensalidade_paga_em,
          mensalidade_vencimento: payload.mensalidade_vencimento,
          data_nascimento: payload.data_nascimento,
          contato_aluno: payload.contato_aluno,
          responsavel_nome: payload.responsavel_nome,
          responsavel_contato: payload.responsavel_contato,
          cpf: payload.cpf,
          rg: payload.rg,
          rua: payload.rua,
          numero: payload.numero,
          bairro: payload.bairro,
          cidade: payload.cidade,
          cep: payload.cep,
          saude_observacoes: payload.saude_observacoes,
          historico_evolucao: payload.historico_evolucao,
        },
      });

      const fileUploaded = created?.aluno?.id
        ? await safeUploadRegistrationFile(created.aluno.id, created.aluno.ficha_path)
        : true;

      if (!isTechnicalAccessEmail(payload.email)) {
        await sendWelcomeEmail({
          studentName: payload.nome,
          studentEmail: payload.email,
          studentPassword: password,
          teamName: getDisplayTeamName(),
          masterName: state.profile?.nome || state.session.user.email,
          loginUrl: APP_CONFIG.appUrl,
        });
      }

      els.studentDialog.close();
      showToast(isTechnicalAccessEmail(payload.email)
        ? `Aluno criado. Codigo de acesso: ${getStudentLoginLabel(payload.email)}.${fileUploaded ? "" : " A ficha não foi anexada."}`
        : isEmailConfigured()
        ? `Aluno criado e email de boas-vindas enviado.${fileUploaded ? "" : " A ficha não foi anexada."}`
        : `Aluno criado.${fileUploaded ? "" : " A ficha não foi anexada."} Configure o EmailJS para enviar boas-vindas automaticamente.`
      );
      await loadData();
      renderCurrentView();
      return;
    } catch (error) {
      showToast(`Erro ao criar login do aluno: ${error.message}`);
      return;
    } finally {
      els.saveStudentBtn.disabled = false;
      els.saveStudentBtn.textContent = "Salvar aluno";
    }
  }

  const request = state.editingStudentId
    ? db.from("alunos").update(payload).eq("id", state.editingStudentId).select().single()
    : db.from("alunos").insert(payload).select().single();

  const { data: savedStudent, error } = await request;
  if (error) {
    showToast(`Erro ao salvar aluno: ${error.message}`);
    return;
  }

  const fileUploaded = await safeUploadRegistrationFile(savedStudent.id, savedStudent.ficha_path);

  els.studentDialog.close();
  showToast(fileUploaded ? "Aluno salvo com sucesso." : "Aluno salvo, mas a ficha não foi anexada.");
  await loadData();
  renderCurrentView();
}

async function deleteStudent(id) {
  const aluno = state.alunos.find((item) => String(item.id) === String(id));
  if (!aluno) return;
  if (!confirm(`Excluir ${aluno.nome}? O login vinculado também será removido quando existir.`)) return;

  try {
    await callFunction("delete-user", {
      aluno_id: aluno.id,
      profile_id: aluno.profile_id,
      email: aluno.email,
    });
  } catch (error) {
    showToast(`Erro ao excluir aluno: ${error.message}`);
    return;
  }

  showToast("Aluno excluído com sucesso.");
  await loadData();
  renderStudents();
}

async function uploadAndSaveRegistrationFile(studentId, oldPath = "") {
  const input = document.querySelector("#studentRegistrationFile");
  const file = input.files?.[0];
  if (!file) return null;

  const allowedTypes = ["application/pdf", "image/png"];
  if (!allowedTypes.includes(file.type)) {
    throw new Error("A ficha precisa ser PDF ou PNG.");
  }

  const maxSize = 8 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error("A ficha deve ter no máximo 8MB.");
  }

  const extension = file.type === "application/pdf" ? "pdf" : "png";
  const path = `${studentId}/ficha-${Date.now()}.${extension}`;
  const { error: uploadError } = await db.storage
    .from(STUDENT_FILES_BUCKET)
    .upload(path, file, {
      cacheControl: "3600",
      upsert: true,
      contentType: file.type,
    });

  if (uploadError) throw uploadError;

  const { data } = db.storage.from(STUDENT_FILES_BUCKET).getPublicUrl(path);
  const { error: updateError } = await db
    .from("alunos")
    .update({
      ficha_path: path,
      ficha_url: data.publicUrl,
    })
    .eq("id", studentId);

  if (updateError) throw updateError;

  if (oldPath && oldPath !== path) {
    await db.storage.from(STUDENT_FILES_BUCKET).remove([oldPath]);
  }

  return data.publicUrl;
}

async function safeUploadRegistrationFile(studentId, oldPath = "") {
  try {
    await uploadAndSaveRegistrationFile(studentId, oldPath);
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

async function saveAttendance() {
  const checks = [...els.attendanceList.querySelectorAll("[data-attendance]")];
  if (!checks.length) return;

  els.saveAttendanceBtn.disabled = true;
  els.saveAttendanceBtn.textContent = "Salvando...";

  const payload = checks.map((check) => ({
    aluno_id: check.dataset.attendance,
    data: state.attendanceDate,
    presente: check.checked,
    observacao: check.checked ? "Presença registrada" : "Falta registrada",
  }));

  const activeStudentIds = checks.map((check) => check.dataset.attendance);
  const { error: deleteError } = await db
    .from("presencas")
    .delete()
    .eq("data", state.attendanceDate)
    .in("aluno_id", activeStudentIds);

  if (deleteError) {
    showToast(`Erro ao atualizar chamada: ${deleteError.message}`);
    els.saveAttendanceBtn.disabled = false;
    els.saveAttendanceBtn.textContent = "Salvar chamada";
    return;
  }

  const { error } = await db.from("presencas").insert(payload);
  if (error) {
    showToast(`Erro ao salvar presença: ${error.message}`);
    els.saveAttendanceBtn.disabled = false;
    els.saveAttendanceBtn.textContent = "Salvar chamada";
    return;
  }

  showToast(`Chamada de ${formatDate(state.attendanceDate)} salva.`);
  await loadData();
  els.saveAttendanceBtn.disabled = false;
  els.saveAttendanceBtn.textContent = "Salvar chamada";
  renderAttendance();
}

async function saveNotice(event) {
  event.preventDefault();
  const payload = {
    titulo: els.noticeTitle.value.trim(),
    mensagem: els.noticeBody.value.trim(),
    created_by: state.session.user.id,
  };

  const { error } = await db.from("avisos").insert(payload);
  if (error) {
    showToast(`Erro ao publicar aviso: ${error.message}`);
    return;
  }

  els.noticeForm.reset();
  showToast("Aviso publicado.");
  await loadData();
  renderAdminNotices();
}

async function createTeam(event) {
  event.preventDefault();
  const payload = {
    nome: els.teamName.value.trim(),
    slug: els.teamSlug.value.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-"),
    tipo: els.teamType.value,
    mensalidade_status: els.teamPaymentStatus.value,
    mensalidade_paga_em: els.teamPaymentPaidAt.value || null,
    mensalidade_vencimento: els.teamPaymentDueAt.value || null,
    admin_nome: els.teamAdminName.value.trim(),
    admin_email: els.teamAdminEmail.value.trim(),
    admin_password: els.teamAdminPassword.value.trim(),
  };

  if (!payload.nome || !payload.slug || !payload.admin_nome || !payload.admin_email || payload.admin_password.length < 6) {
    showToast("Preencha equipe, identificador, admin, email e senha com pelo menos 6 caracteres.");
    return;
  }

  els.createTeamBtn.disabled = true;
  els.createTeamBtn.textContent = "Criando...";

  try {
    await callFunction("create-team", payload);
    els.teamForm.reset();
    showToast("Equipe e admin criados com sucesso.");
    await loadData();
    renderTeams();
  } catch (error) {
    showToast(`Erro ao criar equipe: ${error.message}`);
  } finally {
    els.createTeamBtn.disabled = false;
    els.createTeamBtn.textContent = "Criar equipe";
  }
}

async function updateTeam(teamId) {
  const name = els.teamsList.querySelector(`[data-team-name="${teamId}"]`)?.value.trim();
  const status = els.teamsList.querySelector(`[data-team-status="${teamId}"]`)?.value;
  const tipo = els.teamsList.querySelector(`[data-team-type="${teamId}"]`)?.value;
  const mensalidade_status = els.teamsList.querySelector(`[data-team-payment-status="${teamId}"]`)?.value;
  const mensalidade_paga_em = els.teamsList.querySelector(`[data-team-payment-paid="${teamId}"]`)?.value || null;
  const mensalidade_vencimento = els.teamsList.querySelector(`[data-team-payment-due="${teamId}"]`)?.value || null;
  if (!name) {
    showToast("Informe o nome da equipe.");
    return;
  }

  try {
    await callFunction("update-team", {
      equipe_id: teamId,
      nome: name,
      status,
      tipo,
      mensalidade_status,
      mensalidade_paga_em,
      mensalidade_vencimento,
    });
    showToast("Equipe atualizada.");
    await loadData();
    renderTeams();
  } catch (error) {
    showToast(`Erro ao atualizar equipe: ${error.message}`);
  }
}

async function deleteTeam(teamId) {
  const equipe = state.equipes.find((item) => String(item.id) === String(teamId));
  if (!equipe) return;
  if (!confirm(`Excluir a equipe ${equipe.nome}? Admins e alunos verão aviso de equipe inexistente ao entrar.`)) return;

  try {
    await callFunction("delete-team", { equipe_id: teamId });
    showToast("Equipe excluída.");
    await loadData();
    renderTeams();
  } catch (error) {
    showToast(`Erro ao excluir equipe: ${error.message}`);
  }
}

async function createTeamAdmins(teamId) {
  const textarea = els.teamsList.querySelector(`[data-team-admins="${teamId}"]`);
  const admins = parseAdminBatch(textarea?.value || "");
  if (!admins.length) {
    showToast("Informe pelo menos um admin no formato Nome; email; senha.");
    return;
  }

  try {
    const result = await callFunction("create-team-admins", { equipe_id: teamId, admins });
    textarea.value = "";
    showToast(`${result.created || admins.length} admin(s) criado(s).`);
    await loadData();
    renderTeams();
  } catch (error) {
    showToast(`Erro ao criar admins: ${error.message}`);
  }
}

function parseAdminBatch(value) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [nome, email, password] = line.split(";").map((part) => part?.trim());
      return { nome, email, password };
    })
    .filter((admin) => admin.nome && admin.email && admin.password?.length >= 6);
}

async function deleteNotice(id) {
  const { error } = await db.from("avisos").delete().eq("id", id);
  if (error) {
    showToast(`Erro ao excluir aviso: ${error.message}`);
    return;
  }
  showToast("Aviso excluído.");
  await loadData();
  renderAdminNotices();
}

function isAdmin() {
  return ["admin", "administrador", "superadmin", "super_admin"].includes(getRoleValue());
}

function isSuperAdmin() {
  return ["superadmin", "super_admin"].includes(getRoleValue());
}

function getAccessRole() {
  return isSuperAdmin() ? "superadmin" : isAdmin() ? "admin" : "aluno";
}

function getRoleValue() {
  const value = String(state.profile?.tipo || state.profile?.role || state.session?.user?.user_metadata?.role || "").toLowerCase();
  return value;
}

function getDisplayTeamName() {
  if (isSuperAdmin()) return APP_CONFIG.teamName;
  return state.currentTeam?.nome
    || state.currentTeam?.name
    || state.profile?.equipe_nome
    || state.currentStudent?.equipe_nome
    || APP_CONFIG.teamName;
}

function isTeamBlocked() {
  if (isSuperAdmin()) return false;
  return ["excluida", "excluída", "inativa"].includes(String(state.currentTeam?.status || "").toLowerCase());
}

function isPaidTeam() {
  return state.currentTeam?.tipo === "paga";
}

function getTeamTypeLabel(value) {
  return value === "paga" ? "Equipe paga" : "Projeto social";
}

function getPaymentLabel(value) {
  const labels = {
    ativa: "Ativa",
    atrasada: "Atrasada",
    isento: "Isento",
  };
  return labels[value] || "Ativa";
}

function getPaymentSummary(aluno) {
  if (aluno.mensalidade_status === "isento") return "Isento";
  const status = getComputedPaymentStatus(aluno);
  const due = aluno.mensalidade_vencimento ? `vence ${formatDate(aluno.mensalidade_vencimento)}` : "sem vencimento";
  const paid = aluno.mensalidade_paga_em ? `pago ${formatDate(aluno.mensalidade_paga_em)}` : "sem pagamento";
  return `${getPaymentLabel(status)} • ${paid} • ${due}`;
}

function getClientPaymentSummary(equipe) {
  if (equipe.mensalidade_status === "isento") return "Isenta";
  const status = getComputedClientPaymentStatus(equipe);
  const paid = equipe.mensalidade_paga_em ? `pago ${formatDate(equipe.mensalidade_paga_em)}` : "sem pagamento";
  const due = equipe.mensalidade_vencimento ? `vence ${formatDate(equipe.mensalidade_vencimento)}` : "sem vencimento";
  return `${getPaymentLabel(status)} • ${paid} • ${due}`;
}

function getComputedClientPaymentStatus(equipe) {
  if (equipe.mensalidade_status === "isento") return "isento";
  if (!equipe.mensalidade_vencimento) return equipe.mensalidade_status || "ativa";
  return parseLocalDate(equipe.mensalidade_vencimento) < startOfDay(new Date()) ? "atrasada" : "ativa";
}

function getClientPaymentAlertType(equipe) {
  if (equipe.mensalidade_status === "isento" || !equipe.mensalidade_vencimento || equipe.status === "excluida") return null;
  const diffHours = (parseLocalDate(equipe.mensalidade_vencimento).getTime() - Date.now()) / 36e5;
  if (diffHours < 0) return "overdue";
  if (diffHours <= 72) return "soon";
  return null;
}

function getClientPaymentAlerts(equipes) {
  return equipes
    .map((equipe) => ({ equipe, type: getClientPaymentAlertType(equipe) }))
    .filter((item) => item.type)
    .sort((a, b) => parseLocalDate(a.equipe.mensalidade_vencimento) - parseLocalDate(b.equipe.mensalidade_vencimento));
}

function renderClientPaymentAlerts(alerts) {
  return alerts.map(({ equipe, type }) => `
    <article class="notice-item">
      <div>
        <h3>${escapeHtml(equipe.nome)} • ${type === "overdue" ? "mensalidade atrasada" : "quase vencendo"}</h3>
        <p>Vencimento em ${formatDate(equipe.mensalidade_vencimento)}</p>
        <span class="notice-meta">Cliente da plataforma. Entre em contato para renovar o acesso.</span>
      </div>
      <span class="status-badge ${type === "overdue" ? "inativo" : "pausado"}">${type === "overdue" ? "Atrasada" : "72h"}</span>
    </article>
  `).join("");
}

function getComputedPaymentStatus(aluno) {
  if (aluno.mensalidade_status === "isento") return "isento";
  if (!aluno.mensalidade_vencimento) return aluno.mensalidade_status || "ativa";
  const now = new Date();
  const due = parseLocalDate(aluno.mensalidade_vencimento);
  return due < startOfDay(now) ? "atrasada" : "ativa";
}

function getPaymentAlertType(aluno) {
  if (!isPaidTeam() || aluno.mensalidade_status === "isento" || !aluno.mensalidade_vencimento) return null;
  const now = new Date();
  const due = parseLocalDate(aluno.mensalidade_vencimento);
  const diffHours = (due.getTime() - now.getTime()) / 36e5;
  if (diffHours < 0) return "overdue";
  if (diffHours <= 72) return "soon";
  return null;
}

function getPaymentAlerts(alunos) {
  return alunos
    .map((aluno) => ({ aluno, type: getPaymentAlertType(aluno) }))
    .filter((item) => item.type)
    .sort((a, b) => parseLocalDate(a.aluno.mensalidade_vencimento) - parseLocalDate(b.aluno.mensalidade_vencimento));
}

function renderPaymentAlerts(alerts, studentMode = false) {
  if (!alerts.length) {
    return `<p class="empty-state">${studentMode ? "Sua mensalidade não tem alertas no momento." : "Nenhuma mensalidade perto do vencimento."}</p>`;
  }

  return alerts.map(({ aluno, type }) => `
    <article class="notice-item">
      <div>
        <h3>${type === "overdue" ? "Mensalidade atrasada" : "Mensalidade quase vencendo"}</h3>
        <p>${escapeHtml(aluno.nome)} • vencimento em ${formatDate(aluno.mensalidade_vencimento)}</p>
        <span class="notice-meta">Avise o responsável da equipe para renovar a mensalidade.</span>
      </div>
      <span class="status-badge ${type === "overdue" ? "inativo" : "pausado"}">${type === "overdue" ? "Atrasada" : "72h"}</span>
    </article>
  `).join("");
}

function parseLocalDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 23, 59, 59);
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function countBy(items, key) {
  return items.reduce((acc, item) => {
    const value = item[key] || "Não informado";
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
}

function normalizeClass(value) {
  return value === "segunda" ? "segunda" : "primeira";
}

function getClassLabel(value) {
  return normalizeClass(value) === "segunda" ? "Segunda turma" : "Primeira turma";
}

function setAuthMessage(message) {
  els.authMessage.textContent = message;
}

function translateAuthError(message) {
  const normalized = String(message || "").toLowerCase();
  if (normalized.includes("failed to fetch") || normalized.includes("network")) {
    return "Não consegui conectar ao Supabase. Verifique internet, bloqueador/VPN do navegador e se o projeto Supabase está ativo.";
  }
  if (normalized.includes("invalid login credentials")) {
    return "Email/codigo ou senha incorretos. Confira se o acesso do aluno foi criado.";
  }
  if (normalized.includes("email not confirmed")) {
    return "Email ainda não confirmado no Supabase Auth.";
  }
  return message || "Não foi possível entrar.";
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove("hidden");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => els.toast.classList.add("hidden"), 8000);
}

async function createUserWithFunction(payload) {
  return callFunction("create-user", payload);
}

async function sendWelcomeEmail({ studentName, studentEmail, studentPassword, teamName, masterName, loginUrl }) {
  if (!isEmailConfigured()) return;
  if (!window.emailjs?.send) {
    throw new Error("EmailJS não carregou. Verifique internet/CDN e tente novamente.");
  }

  await window.emailjs.send(
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.templateId,
    {
      to_name: studentName,
      to_email: studentEmail,
      student_name: studentName,
      student_email: studentEmail,
      student_password: studentPassword,
      team_name: teamName,
      master_name: masterName,
      login_url: loginUrl,
    }
  );
}

function isEmailConfigured() {
  return ![
    EMAILJS_CONFIG.publicKey,
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.templateId,
  ].some((value) => !value || value.startsWith("COLE_"));
}

async function callFunction(name, payload) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/${name}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${state.session.access_token}`,
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const text = await response.text();
    const data = text ? JSON.parse(text) : {};

    if (!response.ok || data.error) {
      throw new Error(data.error || `Função retornou erro HTTP ${response.status}.`);
    }

    return data;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error(`tempo esgotado. Abra Supabase > Edge Functions > ${name} > Logs para ver o erro.`);
    }
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}

function formatDate(value) {
  if (!value) return "Sem data";
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split("-").map(Number);
    return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" }).format(new Date(year, month - 1, day));
  }
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(new Date(value));
}

function getLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
