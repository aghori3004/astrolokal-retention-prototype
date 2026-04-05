// ============================================
// AstroLokal — Screen Renderers (No AI)
// ============================================

// --- Welcome Screen ---
function renderWelcomeScreen(state) {
  const p = state.selectedPractitioner;
  return `
    <div class="screen welcome-screen">
      <div class="welcome-card">
        <div class="welcome-emoji">✨</div>
        <h2 class="welcome-title">Make every minute count</h2>
        <p class="welcome-body">
          We'll collect a few details for <strong>${p.name}</strong> before your session starts — so your full 5 minutes go to answers, not data collection.
        </p>
        <p class="welcome-subtext">Takes about 2 minutes</p>
        <button class="btn-primary" onclick="nextStep()">Let's Begin</button>
        <button class="btn-skip" onclick="showSkipConfirmation()">Skip and connect directly →</button>
        <button class="btn-home" onclick="goHome()">🏠 Back to Home</button>
      </div>
    </div>
  `;
}

// --- Data Collection Step Router ---
function renderFlowStep(stepId, state) {
  const p = state.selectedPractitioner;
  const totalSteps = state.flowSteps.filter(s => s !== 'welcome' && s !== 'brief').length;
  const currentStepNum = state.flowSteps.slice(0, state.stepIndex + 1).filter(s => s !== 'welcome' && s !== 'brief').length;
  const progress = (currentStepNum / totalSteps) * 100;

  let content = '';
  switch (stepId) {
    case 'name': content = renderNameStep(state); break;
    case 'firstname': content = renderFirstNameStep(state); break;
    case 'dob': content = renderDobStep(state); break;
    case 'dob_optional': content = renderDobOptionalStep(state); break;
    case 'tob': content = renderTobStep(state); break;
    case 'pob': content = renderPobStep(state); break;
    case 'gender': content = renderGenderStep(state); break;
    case 'birthname': content = renderBirthNameStep(state); break;
    case 'currentname': content = renderCurrentNameStep(state); break;
    case 'mood': content = renderMoodStep(state); break;
    case 'photo': content = renderPhotoStep(state); break;
    case 'topic': content = renderTopicStep(state); break;
    case 'subtopic': content = renderSubtopicStep(state); break;
    case 'question': content = renderQuestionStep(state); break;
    default: content = '<p>Unknown step</p>';
  }

  return `
    <div class="screen">
      <div class="screen-header">
        <button class="back-btn" onclick="goBack()">
          <svg width="24" height="24" fill="none" stroke="#fff" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <span class="screen-title">${p.name}</span>
        <button class="home-icon-btn" onclick="goHome()" title="Back to Home">🏠</button>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
      <div class="screen-body">${content}</div>
    </div>
  `;
}

// --- Individual Step Renderers ---

function renderNameStep() {
  return `
    <div class="input-card">
      <h2 class="input-title">What's your full name?</h2>
      <p class="input-helper">This helps the astrologer address you personally during the session</p>
      <input class="text-input" type="text" id="nameInput" placeholder="Enter your full name"
        value="${appState.userData.name || ''}"
        oninput="updateField('name', this.value)" />
      <button class="btn-primary" id="nextBtn" onclick="nextStep()" ${!appState.userData.name ? 'disabled' : ''}>Next →</button>
    </div>
  `;
}

function renderFirstNameStep() {
  return `
    <div class="input-card">
      <h2 class="input-title">What's your first name?</h2>
      <p class="input-helper">Just your first name is fine for this type of reading</p>
      <input class="text-input" type="text" id="firstnameInput" placeholder="Enter your first name"
        value="${appState.userData.firstname || ''}"
        oninput="updateField('firstname', this.value)" />
      <button class="btn-primary" id="nextBtn" onclick="nextStep()" ${!appState.userData.firstname ? 'disabled' : ''}>Next →</button>
    </div>
  `;
}

function renderBirthNameStep() {
  return `
    <div class="input-card">
      <h2 class="input-title">What's your birth name?</h2>
      <p class="input-helper">The name given at birth is used for accurate numerological calculations</p>
      <input class="text-input" type="text" id="birthNameInput" placeholder="Full name at birth"
        value="${appState.userData.birthName || ''}"
        oninput="updateField('birthName', this.value)" />
      <button class="btn-primary" id="nextBtn" onclick="nextStep()" ${!appState.userData.birthName ? 'disabled' : ''}>Next →</button>
    </div>
  `;
}

function renderCurrentNameStep() {
  return `
    <div class="input-card">
      <h2 class="input-title">What name do you use now?</h2>
      <p class="input-helper">If you changed your name after birth, enter the current one</p>
      <label class="checkbox-row" onclick="event.stopPropagation()">
        <input type="checkbox" id="sameNameCheck" onchange="toggleSameName(this.checked)" ${appState.userData.currentName === appState.userData.birthName ? 'checked' : ''} />
        Same as birth name
      </label>
      <input class="text-input" type="text" id="currentNameInput" placeholder="Current full name"
        value="${appState.userData.currentName || ''}"
        oninput="updateField('currentName', this.value)"
        style="${appState.userData.currentName === appState.userData.birthName ? 'opacity:0.4; pointer-events:none;' : ''}" />
      <button class="btn-primary" id="nextBtn" onclick="nextStep()" ${!appState.userData.currentName ? 'disabled' : ''}>Next →</button>
    </div>
  `;
}

function renderDobStep() {
  return `
    <div class="input-card">
      <h2 class="input-title">When were you born?</h2>
      <p class="input-helper">Your date of birth is essential for casting an accurate birth chart</p>
      <input class="text-input" type="date" id="dobInput"
        value="${appState.userData.dob || ''}"
        onchange="updateField('dob', this.value)" />
      <button class="btn-primary" id="nextBtn" onclick="nextStep()" ${!appState.userData.dob ? 'disabled' : ''}>Next →</button>
    </div>
  `;
}

function renderDobOptionalStep() {
  return `
    <div class="input-card">
      <h2 class="input-title">When were you born?</h2>
      <p class="input-helper">Optional — helps add context to your reading if you know it</p>
      <input class="text-input" type="date" id="dobInput"
        value="${appState.userData.dob || ''}"
        onchange="updateField('dob', this.value)" />
      <button class="btn-primary" id="nextBtn" onclick="nextStep()">Next →</button>
      <button class="btn-skip" onclick="skipField('dob'); nextStep()">Skip this →</button>
    </div>
  `;
}

function renderTobStep() {
  return `
    <div class="input-card">
      <h2 class="input-title">What time were you born?</h2>
      <p class="input-helper">The exact birth time determines your Ascendant (Lagna) and house positions — crucial for accurate predictions</p>
      <input class="text-input" type="time" id="tobInput"
        value="${appState.userData.tob || ''}"
        onchange="updateField('tob', this.value)"
        style="${appState.userData.tobUnknown ? 'opacity:0.4; pointer-events:none;' : ''}" />
      <label class="checkbox-row" onclick="event.stopPropagation()">
        <input type="checkbox" id="tobUnknownCheck" onchange="toggleTobUnknown(this.checked)" ${appState.userData.tobUnknown ? 'checked' : ''} />
        I don't know my birth time
      </label>
      <div class="info-note" id="prashnaNote" style="display:${appState.userData.tobUnknown ? 'flex' : 'none'}">
        <span class="info-icon">ℹ️</span>
        <span>No worries! The astrologer will use <strong>Prashna Kundli</strong> (Horary Astrology) — casting a chart for the moment of your consultation instead.</span>
      </div>
      <button class="btn-primary" id="nextBtn" onclick="nextStep()" ${!appState.userData.tob && !appState.userData.tobUnknown ? 'disabled' : ''}>Next →</button>
    </div>
  `;
}

function renderPobStep() {
  return `
    <div class="input-card">
      <h2 class="input-title">Where were you born?</h2>
      <p class="input-helper">Birth location affects planetary positions in your chart</p>
      <div class="autocomplete-wrapper">
        <input class="text-input" type="text" id="pobInput" placeholder="Type your city name"
          value="${appState.userData.pob || ''}"
          oninput="handleCityInput(this.value)" autocomplete="off" />
        <div class="autocomplete-list" id="cityList"></div>
      </div>
      <button class="btn-primary" id="nextBtn" onclick="nextStep()" ${!appState.userData.pob ? 'disabled' : ''}>Next →</button>
    </div>
  `;
}

function renderGenderStep() {
  const g = appState.userData.gender;
  return `
    <div class="input-card">
      <h2 class="input-title">What is your gender?</h2>
      <p class="input-helper">Some astrological calculations differ based on gender</p>
      <div class="pills-row pills-wrap">
        <button class="pill pill-emoji ${g === 'male' ? 'pill-active' : ''}" onclick="selectPill('gender','male')">
          <span class="pill-icon">♂️</span> Male
        </button>
        <button class="pill pill-emoji ${g === 'female' ? 'pill-active' : ''}" onclick="selectPill('gender','female')">
          <span class="pill-icon">♀️</span> Female
        </button>
        <button class="pill pill-emoji ${g === 'other' ? 'pill-active' : ''}" onclick="selectPill('gender','other')">
          <span class="pill-icon">⚧️</span> Other
        </button>
      </div>
      <button class="btn-primary" id="nextBtn" onclick="nextStep()" ${!g ? 'disabled' : ''}>Next →</button>
    </div>
  `;
}

function renderMoodStep() {
  const m = appState.userData.mood;
  return `
    <div class="input-card">
      <h2 class="input-title">How are you feeling right now?</h2>
      <p class="input-helper">This helps the reader tune into your current energy</p>
      <div class="followup-list">
        ${MOODS.map(mood => `
          <button class="followup-option ${m === mood.id ? 'followup-active' : ''}" onclick="selectPill('mood','${mood.id}')">
            ${mood.emoji} ${mood.label}
          </button>
        `).join('')}
      </div>
      <button class="btn-primary" id="nextBtn" onclick="nextStep()" ${!m ? 'disabled' : ''}>Next →</button>
    </div>
  `;
}

function renderPhotoStep() {
  const hasPhoto = appState.userData.photos && appState.userData.photos.length > 0;
  return `
    <div class="input-card">
      <h2 class="input-title">Upload a clear photo</h2>
      <p class="input-helper">Take a photo of your palm (or face) in good lighting. The practitioner will analyze it during the session.</p>
      <div class="photo-upload-zone" id="photoZone">
        ${hasPhoto ? `
          <img class="photo-preview" id="photoPreview" src="${appState.userData.photos[0]}" />
        ` : `
          <span style="font-size:48px" id="uploadIcon">📸</span>
          <span class="upload-text" id="uploadText">Use the buttons below to capture or upload</span>
        `}
      </div>
      <div class="photo-actions" id="cameraControls" style="display:none">
        <button class="btn-capture" onclick="capturePhoto()">📷 Capture</button>
        <button class="btn-cancel-cam" onclick="closeCamera(); renderApp()">✕ Cancel</button>
      </div>
      ${hasPhoto ? `
        <div class="photo-actions">
          <button class="btn-retake" onclick="clearPhoto()">🔄 Retake</button>
        </div>
      ` : `
        <div class="photo-actions">
          <button class="btn-camera" onclick="openCamera()">📷 Open Camera</button>
          <label for="photoInput" class="btn-upload-label">📁 Upload File</label>
        </div>
      `}
      <input type="file" id="photoInput" accept="image/*" style="display:none" onchange="handlePhotoUpload(this)" />
      <button class="btn-primary" id="nextBtn" onclick="nextStep()" ${!hasPhoto ? 'disabled' : ''}>Next →</button>
    </div>
  `;
}

function renderTopicStep(state) {
  const p = state.selectedPractitioner;
  return `
    <div class="input-card">
      <h2 class="input-title">What would you like to discuss?</h2>
      <p class="input-helper">Choose a topic so ${p.name} can focus on what matters most to you</p>
      <div class="topic-grid">
        ${TOPICS.map(t => `
          <button class="topic-card ${appState.userData.topic === t.id ? 'topic-active' : ''}" onclick="selectTopic('${t.id}')">
            <span class="topic-emoji">${t.emoji}</span>
            <span class="topic-label">${t.label}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSubtopicStep(state) {
  const p = state.selectedPractitioner;
  const topic = appState.userData.topic;
  const options = SUBTOPICS[topic] || SUBTOPICS.general;
  return `
    <div class="input-card">
      <h2 class="input-title">Can you be more specific?</h2>
      <p class="input-helper">This helps ${p.name} prepare the right approach</p>
      <div class="followup-list">
        ${options.map((opt, i) => `
          <button class="followup-option ${appState.userData.subtopic === opt ? 'followup-active' : ''}" onclick="selectSubtopic('${opt.replace(/'/g, "\\'")}')">
            ${opt}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function renderQuestionStep(state) {
  const p = state.selectedPractitioner;
  return `
    <div class="input-card">
      <h2 class="input-title">What's your main question for ${p.name}?</h2>
      <p class="input-helper">Be specific — this helps ${p.name} focus on what matters most to you</p>
      <textarea class="text-area" id="questionInput" placeholder="e.g., 'Will I get promoted this year?' or 'Is this a good time to get married?'"
        oninput="updateField('question', this.value)">${appState.userData.question || ''}</textarea>
      <button class="btn-primary" id="nextBtn" onclick="submitAndShowBrief()" ${!appState.userData.question ? 'disabled' : ''}>Prepare My Session →</button>
    </div>
  `;
}

// --- Brief Screen (Pure Data Display, No AI) ---
function renderBriefScreen(state) {
  const p = state.selectedPractitioner;
  const d = state.userData;
  const showPractitioner = state.showPractitionerView;

  return `
    <div class="screen brief-screen">
      <div class="brief-header-bar">
        <button class="back-btn" onclick="goBack()">
          <svg width="24" height="24" fill="none" stroke="#fff" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <span class="brief-header-title">Session Ready</span>
        <button class="home-icon-btn" onclick="goHome()" title="Back to Home">🏠</button>
      </div>
      <div class="view-toggle">
        <button class="toggle-btn ${!showPractitioner ? 'toggle-active' : ''}" onclick="toggleBriefView(false)">Your View</button>
        <button class="toggle-btn ${showPractitioner ? 'toggle-active' : ''}" onclick="toggleBriefView(true)">Practitioner View</button>
      </div>
      ${showPractitioner ? renderPractitionerBrief(state) : renderUserBrief(state)}
      <div class="brief-bottom">
        <button class="btn-primary" onclick="navigateTo('home')">
          ${state.connectionType === 'chat' ? '💬' : '📞'} Start ${state.connectionType === 'chat' ? 'Chat' : 'Call'} with ${p.name}
        </button>
        <button class="btn-skip" onclick="navigateTo('home')">← Back to Home</button>
      </div>
    </div>
  `;
}

function renderUserBrief(state) {
  const p = state.selectedPractitioner;
  const d = state.userData;
  const topicLabel = TOPICS.find(t => t.id === d.topic)?.label || d.topic;

  return `
    <div class="brief-user-view">
      <div class="brief-card">
        <div class="brief-success-icon">🎉</div>
        <h3>You're All Set!</h3>
        <p><strong>${p.name}</strong> now has all your details. Your full consultation time will be spent on answers!</p>
        <div class="brief-summary-box">
          <div class="brief-row"><span class="brief-label">Topic</span><span class="brief-value">${topicLabel}</span></div>
          ${d.subtopic ? `<div class="brief-row"><span class="brief-label">Specific Area</span><span class="brief-value">${d.subtopic}</span></div>` : ''}
          <div class="brief-row"><span class="brief-label">Your Question</span></div>
          <p class="brief-question">"${d.question || ''}"</p>
        </div>
        <div class="info-note">
          <span class="info-icon">💡</span>
          <span>Tap "Start" to connect. The practitioner will already have your information — no need to repeat anything!</span>
        </div>
      </div>
    </div>
  `;
}

function renderPractitionerBrief(state) {
  const p = state.selectedPractitioner;
  const d = state.userData;
  const flow = state.flowType;
  const topicLabel = TOPICS.find(t => t.id === d.topic)?.label || d.topic;

  let detailsHtml = '';

  if (flow === 1) {
    // Birth Chart Flow
    const age = calculateAge(d.dob);
    const sign = getZodiacSign(d.dob);
    detailsHtml = `
      <div class="brief-section">
        <div class="brief-section-title">👤 Client Details</div>
        <div class="brief-row"><span class="brief-label">Name</span><span class="brief-value">${d.name}</span></div>
        ${age ? `<div class="brief-row"><span class="brief-label">Age / Gender</span><span class="brief-value">${age} / ${d.gender || '-'}</span></div>` : ''}
        <div class="brief-row"><span class="brief-label">DOB</span><span class="brief-value">${formatDate(d.dob)}</span></div>
        <div class="brief-row"><span class="brief-label">TOB</span><span class="brief-value">${d.tobUnknown ? 'Unknown (Prashna Kundli)' : (d.tob || '-')}</span></div>
        <div class="brief-row"><span class="brief-label">POB</span><span class="brief-value">${d.pob || '-'}</span></div>
        ${sign ? `<div class="brief-row"><span class="brief-label">Sun Sign</span><span class="brief-value">${sign}</span></div>` : ''}
      </div>
    `;
  } else if (flow === 2) {
    // Numerology Flow
    const lp = calcLifePath(d.dob);
    const dest = calcDestiny(d.birthName);
    const soul = calcSoulUrge(d.birthName);
    const pers = calcPersonality(d.birthName);
    detailsHtml = `
      <div class="brief-section">
        <div class="brief-section-title">👤 Client Details</div>
        <div class="brief-row"><span class="brief-label">Birth Name</span><span class="brief-value">${d.birthName || '-'}</span></div>
        <div class="brief-row"><span class="brief-label">Current Name</span><span class="brief-value">${d.currentName || d.birthName || '-'}</span></div>
        <div class="brief-row"><span class="brief-label">DOB</span><span class="brief-value">${formatDate(d.dob)}</span></div>
      </div>
      <div class="brief-section">
        <div class="brief-section-title">🔢 Calculated Numbers</div>
        <div class="numbers-grid">
          ${lp ? `<div class="number-card"><span class="number-value">${lp}</span><span class="number-label">Life Path</span></div>` : ''}
          ${dest ? `<div class="number-card"><span class="number-value">${dest}</span><span class="number-label">Destiny</span></div>` : ''}
          ${soul ? `<div class="number-card"><span class="number-value">${soul}</span><span class="number-label">Soul Urge</span></div>` : ''}
          ${pers ? `<div class="number-card"><span class="number-value">${pers}</span><span class="number-label">Personality</span></div>` : ''}
        </div>
      </div>
    `;
  } else if (flow === 3) {
    // Intuitive Flow
    const sign = getZodiacSign(d.dob);
    const moon = getMoonPhase();
    const moodLabel = MOODS.find(m => m.id === d.mood);
    detailsHtml = `
      <div class="brief-section">
        <div class="brief-section-title">👤 Client Details</div>
        <div class="brief-row"><span class="brief-label">Name</span><span class="brief-value">${d.firstname || '-'}</span></div>
        ${d.dob ? `<div class="brief-row"><span class="brief-label">DOB</span><span class="brief-value">${formatDate(d.dob)}</span></div>` : ''}
        ${sign ? `<div class="brief-row"><span class="brief-label">Sun Sign</span><span class="brief-value">${sign}</span></div>` : ''}
        ${moodLabel ? `<div class="brief-row"><span class="brief-label">Current Mood</span><span class="brief-value">${moodLabel.emoji} ${moodLabel.label}</span></div>` : ''}
        <div class="brief-row"><span class="brief-label">Moon Phase</span><span class="brief-value">${moon}</span></div>
      </div>
    `;
  } else if (flow === 4) {
    // Visual Flow
    detailsHtml = `
      <div class="brief-section">
        <div class="brief-section-title">👤 Client Details</div>
        <div class="brief-row"><span class="brief-label">Name</span><span class="brief-value">${d.firstname || '-'}</span></div>
        ${d.dob ? `<div class="brief-row"><span class="brief-label">DOB</span><span class="brief-value">${formatDate(d.dob)}</span></div>` : ''}
      </div>
      ${d.photos && d.photos.length > 0 ? `
        <div class="brief-section">
          <div class="brief-section-title">📷 Uploaded Photo</div>
          <div class="brief-photo-container">
            <img class="brief-photo" src="${d.photos[0]}" alt="Client photo" />
          </div>
        </div>
      ` : ''}
    `;
  }

  return `
    <div class="brief-practitioner-view">
      <div class="brief-card">
        <div class="brief-success-icon">📊</div>
        <h3>Practitioner Brief</h3>
        <p>Pre-collected data for <strong>${p.name}</strong>'s reference. Client can begin immediately.</p>
        ${detailsHtml}
        <div class="brief-section">
          <div class="brief-section-title">💬 Consultation Focus</div>
          <div class="brief-row"><span class="brief-label">Topic</span><span class="brief-value">${topicLabel}</span></div>
          ${d.subtopic ? `<div class="brief-row"><span class="brief-label">Specific</span><span class="brief-value">${d.subtopic}</span></div>` : ''}
          <p class="brief-question">"${d.question || ''}"</p>
        </div>
        <div class="brief-note">
          📋 This brief was auto-generated from the client's pre-consultation intake. All data was provided by the client.
        </div>
      </div>
    </div>
  `;
}

// --- Skip Modal ---
function renderSkipModal() {
  const p = appState.selectedPractitioner;
  return `
    <div class="modal-overlay" id="skipModal" onclick="if(event.target===this) closeModal()">
      <div class="modal-card">
        <p class="modal-text">
          If you skip, <strong>${p.name}</strong> will need to collect your details during your paid consultation time. This means less time for actual guidance.
        </p>
        <div class="modal-actions">
          <button class="btn-secondary" onclick="closeModal()">Continue filling details</button>
          <button class="btn-outline" onclick="skipToConnection()">Skip anyway</button>
        </div>
      </div>
    </div>
  `;
}
