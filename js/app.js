// ============================================
// AstroLokal Prototype — Main Application
// (No AI, No Storage — Pure Data Collection)
// ============================================

// --- App State (fresh every session) ---
const appState = {
  currentScreen: 'home',
  selectedPractitioner: null,
  flowType: null,
  connectionType: null,
  stepIndex: 0,
  flowSteps: [],
  userData: {},
  showPractitionerView: false
};

// --- Initialize ---
function initApp() {
  navigateTo('home');
}

// --- Navigation ---
function navigateTo(screenId) {
  appState.currentScreen = screenId;
  renderApp();
}

function nextStep() {
  const nextIdx = appState.stepIndex + 1;
  if (nextIdx < appState.flowSteps.length) {
    appState.stepIndex = nextIdx;
    appState.currentScreen = 'flow';
    renderApp('left');
  }
}

function goBack() {
  if (appState.stepIndex > 0) {
    appState.stepIndex--;
    appState.currentScreen = 'flow';
    renderApp('right');
  } else {
    navigateTo('home');
  }
}

// --- Field Updaters ---
function updateField(field, value) {
  appState.userData[field] = value;
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) {
    const required = ['name', 'firstname', 'birthName', 'currentName', 'dob', 'tob', 'pob', 'gender', 'question'];
    if (required.includes(field)) {
      nextBtn.disabled = !value || value.trim() === '';
    }
  }
}

function selectPill(field, value) {
  appState.userData[field] = value;
  renderApp();
}

function selectTopic(topicId) {
  appState.userData.topic = topicId;
  setTimeout(() => nextStep(), 200);
}

function selectSubtopic(subtopicId) {
  appState.userData.subtopic = subtopicId;
  setTimeout(() => nextStep(), 200);
}

function skipField(field) {
  appState.userData[field] = null;
}

// --- Toggle Handlers ---
function toggleSameName(checked) {
  const input = document.getElementById('currentNameInput');
  const nextBtn = document.getElementById('nextBtn');
  if (checked) {
    appState.userData.currentName = appState.userData.birthName;
    if (input) {
      input.value = appState.userData.birthName || '';
      input.style.opacity = '0.4';
      input.style.pointerEvents = 'none';
    }
    if (nextBtn) nextBtn.disabled = false;
  } else {
    appState.userData.currentName = '';
    if (input) {
      input.value = '';
      input.style.opacity = '1';
      input.style.pointerEvents = 'auto';
      input.focus();
    }
    if (nextBtn) nextBtn.disabled = true;
  }
}

function toggleTobUnknown(checked) {
  appState.userData.tobUnknown = checked;
  const tobInput = document.getElementById('tobInput');
  const prashnaNote = document.getElementById('prashnaNote');
  const nextBtn = document.getElementById('nextBtn');
  if (checked) {
    appState.userData.tob = '';
    if (tobInput) { tobInput.value = ''; tobInput.style.opacity = '0.4'; tobInput.style.pointerEvents = 'none'; }
    if (prashnaNote) prashnaNote.style.display = 'flex';
    if (nextBtn) nextBtn.disabled = false;
  } else {
    if (tobInput) { tobInput.style.opacity = '1'; tobInput.style.pointerEvents = 'auto'; }
    if (prashnaNote) prashnaNote.style.display = 'none';
    if (nextBtn) nextBtn.disabled = !appState.userData.tob;
  }
}

// --- City Autocomplete ---
function handleCityInput(value) {
  appState.userData.pob = value;
  const list = document.getElementById('cityList');
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) nextBtn.disabled = !value;

  if (!list) return;
  if (value.length < 2) {
    list.innerHTML = '';
    list.style.display = 'none';
    return;
  }

  const matches = INDIAN_CITIES.filter(c => c.toLowerCase().startsWith(value.toLowerCase())).slice(0, 5);
  if (matches.length === 0) {
    list.innerHTML = '';
    list.style.display = 'none';
    return;
  }

  list.innerHTML = matches.map(c => `<div class="city-option" onclick="selectCity('${c}')">${c}</div>`).join('');
  list.style.display = 'block';
}

function selectCity(city) {
  appState.userData.pob = city;
  const input = document.getElementById('pobInput');
  const list = document.getElementById('cityList');
  const nextBtn = document.getElementById('nextBtn');
  if (input) input.value = city;
  if (list) { list.innerHTML = ''; list.style.display = 'none'; }
  if (nextBtn) nextBtn.disabled = false;
}

// --- Photo Upload ---
function handlePhotoUpload(input) {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    appState.userData.photos = [e.target.result];
    renderApp();
  };
  reader.readAsDataURL(file);
}

function clearPhoto() {
  appState.userData.photos = [];
  renderApp();
}

// --- Live Camera Capture ---
let cameraStream = null;

function openCamera() {
  const zone = document.getElementById('photoZone');
  if (!zone) return;

  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
    .then(stream => {
      cameraStream = stream;
      zone.innerHTML = `
        <video id="cameraFeed" autoplay playsinline style="width:100%;height:100%;object-fit:cover;border-radius:14px;"></video>
      `;
      const video = document.getElementById('cameraFeed');
      video.srcObject = stream;

      // Show capture/cancel buttons
      const controls = document.getElementById('cameraControls');
      if (controls) controls.style.display = 'flex';
    })
    .catch(err => {
      console.warn('Camera access denied:', err);
      alert('Camera access was denied. Please use the upload option instead.');
    });
}

function capturePhoto() {
  const video = document.getElementById('cameraFeed');
  if (!video) return;

  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video, 0, 0);

  appState.userData.photos = [canvas.toDataURL('image/jpeg', 0.85)];
  closeCamera();
  renderApp();
}

function closeCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }
}

// --- Go Home (escape from any screen) ---
function goHome() {
  closeCamera();
  appState.currentScreen = 'home';
  appState.selectedPractitioner = null;
  appState.stepIndex = 0;
  appState.userData = {};
  renderApp();
}

// --- Submit (No AI — just go to brief) ---
function submitAndShowBrief() {
  // Jump directly to the brief step
  const briefIdx = appState.flowSteps.indexOf('brief');
  if (briefIdx !== -1) {
    appState.stepIndex = briefIdx;
    appState.currentScreen = 'flow';
    renderApp('left');
  }
}

// --- Skip Modal ---
function showSkipConfirmation() {
  const app = document.getElementById('app');
  app.insertAdjacentHTML('beforeend', renderSkipModal());
}

function closeModal() {
  const modal = document.getElementById('skipModal');
  if (modal) modal.remove();
}

function skipToConnection() {
  closeModal();
  navigateTo('home');
  const p = appState.selectedPractitioner;
  alert(`In the real app, this would connect you directly to ${p.name}. The practitioner would need to collect your details during consultation time.`);
}

// --- Brief View Toggle ---
function toggleBriefView(showPractitioner) {
  appState.showPractitionerView = showPractitioner;
  renderApp();
}

// --- Start Consultation (practitioner card action) ---
function startConsultation(practitionerId, connectionType) {
  const practitioner = PRACTITIONERS.find(p => p.id === practitionerId);
  if (!practitioner) return;

  appState.selectedPractitioner = practitioner;
  appState.flowType = getFlowType(practitioner.tags);
  appState.connectionType = connectionType;
  appState.flowSteps = getFlowSteps(appState.flowType);
  appState.stepIndex = 0;
  appState.userData = {};  // Fresh every time
  appState.showPractitionerView = false;
  appState.currentScreen = 'flow';

  renderApp('left');
}

// ============================================
// RENDER ENGINE
// ============================================
function renderApp(direction) {
  const app = document.getElementById('app');
  let html = '';

  if (appState.currentScreen === 'home') {
    html = renderHomeScreen();
  } else if (appState.currentScreen === 'flow') {
    const currentStep = appState.flowSteps[appState.stepIndex];
    if (currentStep === 'welcome') {
      html = renderWelcomeScreen(appState);
    } else if (currentStep === 'brief') {
      html = renderBriefScreen(appState);
    } else {
      html = renderFlowStep(currentStep, appState);
    }
  }

  // Apply transition
  if (direction) {
    app.classList.add(direction === 'left' ? 'slide-out-left' : 'slide-out-right');
    setTimeout(() => {
      app.innerHTML = html;
      app.classList.remove('slide-out-left', 'slide-out-right');
      app.classList.add(direction === 'left' ? 'slide-in-right' : 'slide-in-left');
      setTimeout(() => {
        app.classList.remove('slide-in-right', 'slide-in-left');
      }, 300);
    }, 150);
  } else {
    app.innerHTML = html;
  }

  updateChrome();
}

function updateChrome() {
  const nav = document.getElementById('bottomNav');
  const header = document.getElementById('appHeader');
  const isHome = appState.currentScreen === 'home';
  if (nav) nav.style.display = isHome ? 'flex' : 'none';
  if (header) header.style.display = isHome ? 'flex' : 'none';
  const app = document.getElementById('app');
  if (app) app.scrollTop = 0;
}

// ============================================
// HOME SCREEN
// ============================================
function renderHomeScreen() {
  return `
    <div class="home-screen">
      <div class="home-scroll">
        ${PRACTITIONERS.map(p => renderPractitionerCard(p)).join('')}
      </div>
    </div>
  `;
}

function renderPractitionerCard(p) {
  const ringStyle = p.ringColor ? `border: 3px solid ${p.ringColor}` : 'border: 3px solid #F0E6DC';
  return `
    <div class="practitioner-card">
      ${p.badge ? `<div class="badge">${p.badge}</div>` : ''}
      <div class="card-top">
        <div class="avatar-wrapper" style="${ringStyle}">
          <img src="${p.avatar}" alt="${p.name}" class="avatar-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
          <div class="avatar-fallback" style="display:none; background: ${p.color}">${p.initials}</div>
        </div>
        <div class="card-info">
          <h3 class="card-name">${p.name}</h3>
          <p class="card-specialty">${p.specialty}</p>
          <p class="card-language">${p.language}</p>
        </div>
      </div>
      <div class="card-stats">
        <div class="stat">
          <span class="stat-icon">★</span>
          <span class="stat-value">${p.rating}</span>
          <span class="stat-label">Rating</span>
        </div>
        <div class="stat">
          <span class="stat-value">${p.experience}</span>
          <span class="stat-label">${p.experienceLabel}</span>
        </div>
        <div class="stat">
          <span class="stat-icon coin-icon">●</span>
          <span class="stat-value"><s class="original-price">${p.originalCoins}</s> ${p.coins}/min</span>
          <span class="stat-label">Coins</span>
        </div>
      </div>
      <div class="card-actions">
        ${p.hasChat ? `<button class="btn-chat" onclick="startConsultation('${p.id}', 'chat')">💬 Chat</button>` : ''}
        ${p.hasCall ? `<button class="btn-call" onclick="startConsultation('${p.id}', 'call')">📞 Call</button>` : ''}
        ${!p.hasCall && p.hasChat ? `<button class="btn-chat" style="flex:1" onclick="startConsultation('${p.id}', 'chat')">💬 Chat</button>` : ''}
      </div>
    </div>
  `;
}

// --- Boot ---
document.addEventListener('DOMContentLoaded', initApp);
