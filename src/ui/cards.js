import { CONFIG, MODULES, CLOSING_CONTENT } from '../data/mesaContent.js';

function buildGoogleCalendarUrl() {
  const start = new Date(CONFIG.nextSessionStartIso);
  const end = new Date(start.getTime() + (CONFIG.nextSessionDurationMins || 30) * 60000);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const title = encodeURIComponent('Mesa UG Compulsory Info Session (Unlocks MSAT)');
  const details = encodeURIComponent(
    'Step 1 of Mesa School of Business UG admissions (200-student cohort). Attending unlocks your 66-min MSAT exam link.'
  );
  const location = encodeURIComponent('Online (Zoom link sent via Mesa WhatsApp/Email)');
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmt(start)}/${fmt(end)}&details=${details}&location=${location}`;
}

function buildBookingUrl(leadId, selectedTrack) {
  try {
    const u = new URL(CONFIG.bookingUrl);
    if (leadId && leadId !== 'demo-lead') u.searchParams.set('lead', leadId);
    u.searchParams.set('utm_source', 'mesa_vr');
    if (selectedTrack) u.searchParams.set('track', selectedTrack);
    return u.toString();
  } catch {
    return CONFIG.bookingUrl;
  }
}

export function createCardController({
  backdropEl,
  sheetEl,
  contentEl,
  closeBtnEl,
  progressEl,
  tracker,
  onOpenChange,
}) {
  const openedModules = new Set();
  const revealedBuilders = new Set();
  let currentModuleId = null;
  let selectedTrack = null;
  let selectedYearIdx = 0;
  let selectedGlobalIdx = 0;
  let closingShown = false;
  const totalStops = Object.keys(MODULES).length;

  function updateProgress() {
    progressEl.textContent = `${openedModules.size}/${totalStops}`;
  }

  function showSheet() {
    backdropEl.classList.remove('hidden');
    sheetEl.classList.remove('hidden-sheet');
    onOpenChange?.(true);
  }

  function closeSheet() {
    backdropEl.classList.add('hidden');
    sheetEl.classList.add('hidden-sheet');
    if (currentModuleId) {
      tracker.track('card_close', { module: currentModuleId });
      currentModuleId = null;
    }
    onOpenChange?.(false);

    if (openedModules.size >= totalStops && !closingShown) {
      setTimeout(() => openClosing(), 260);
    }
  }

  function renderBuilderDeck(mod) {
    const unlockedCount = revealedBuilders.size;
    return `
      <div class="unlock-bar">
        <span>Student Stories Unlocked</span>
        <strong id="builder-unlock-count">${unlockedCount}/${mod.students.length}</strong>
      </div>
      <div class="builder-deck">
        ${mod.students
          .map((s) => {
            const isUnlocked = revealedBuilders.has(s.id);
            return `
              <div class="builder-card ${isUnlocked ? 'unlocked' : ''}" data-student-id="${s.id}">
                <img class="builder-photo" src="${s.photo}" alt="${s.name}" loading="lazy" />
                <div class="builder-info">
                  <div class="builder-headline">${s.name} — <span>${s.built}</span></div>
                  <div class="builder-school">${s.school}</div>
                  ${
                    isUnlocked
                      ? `
                        <div class="builder-tag-row">
                          <span class="builder-result-tag">${s.resultTag}</span>
                          <a class="builder-story-link" href="${s.storyUrl}" target="_blank" rel="noopener noreferrer">Read Story ↗</a>
                        </div>
                      `
                      : `<button class="builder-reveal-btn" type="button">${s.revealPrompt}</button>`
                  }
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
      <div class="cohort-fact-box">${mod.cohortFact}</div>
    `;
  }

  function renderFourYearSimulator(mod) {
    const yr = mod.years[selectedYearIdx];
    const gSpot = mod.globalSpots[selectedGlobalIdx];
    return `
      <div class="year-tabs" role="tablist">
        ${mod.years
          .map(
            (y, i) => `
          <button class="year-tab ${i === selectedYearIdx ? 'active' : ''}" data-year-idx="${i}" type="button">
            <span>${y.year}</span>
            <small>${y.badge}</small>
          </button>
        `
          )
          .join('')}
      </div>

      <div class="xp-strip">
        <div class="xp-tile"><div class="xp-val">${yr.internships}</div><div class="xp-lbl">Work Exp</div></div>
        <div class="xp-tile"><div class="xp-val">${yr.aiHours}</div><div class="xp-lbl">AI Building</div></div>
        <div class="xp-tile"><div class="xp-val">${yr.builds}</div><div class="xp-lbl">Portfolio</div></div>
      </div>

      <div class="card-rows">
        <div class="card-row">
          <div class="row-label">What You Build in ${yr.year}</div>
          <div class="row-value">${yr.whatYouBuild}</div>
        </div>
        <div class="card-row">
          <div class="row-label">What You Learn &amp; Do</div>
          <div class="row-value">${yr.realWorldProof}</div>
        </div>
      </div>

      <div class="global-block">
        <div class="global-title">${mod.globalNote}</div>
        <div class="global-chips">
          ${mod.globalSpots
            .map(
              (g, i) => `
            <button class="global-chip ${i === selectedGlobalIdx ? 'active' : ''}" data-global-idx="${i}" type="button">✈ ${g.name}</button>
          `
            )
            .join('')}
        </div>
        <div class="global-detail">${gSpot.detail}</div>
      </div>
    `;
  }

  function openModule(moduleId) {
    const mod = MODULES[moduleId];
    if (!mod) return;

    currentModuleId = moduleId;
    openedModules.add(moduleId);
    updateProgress();
    tracker.track('card_open', { module: moduleId });

    let bodyHtml = '';
    if (mod.isBuilderDeck) {
      bodyHtml = renderBuilderDeck(mod);
    } else if (mod.isFourYearTimeline) {
      bodyHtml = renderFourYearSimulator(mod);
    } else if (mod.isTrackPicker) {
      const activeTrack = mod.tracks.find((t) => t.id === selectedTrack);
      bodyHtml = `
        <div class="track-list">
          ${mod.tracks
            .map(
              (t) => `
            <button class="track-option ${selectedTrack === t.id ? 'selected' : ''}" data-track="${t.id}" type="button">
              <div class="track-title">${t.title}</div>
              <div class="track-desc">${t.desc}</div>
            </button>
          `
            )
            .join('')}
        </div>
        <div id="track-proof" class="track-confirm ${activeTrack ? '' : 'hidden'}">
          ${activeTrack ? activeTrack.proof : ''}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="card-rows">
          ${mod.sections
            .map(
              (s) => `
            <div class="card-row">
              <div class="row-label">${s.label}</div>
              <div class="row-value">${s.value}</div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    contentEl.innerHTML = `
      <div class="card-tag">${mod.tag}</div>
      <h2 class="card-title">${mod.title}</h2>
      <p class="card-sub">${mod.subtitle}</p>
      ${bodyHtml}
      <div class="next-hint">${mod.nextHint}</div>
      <div class="card-source">${mod.source}</div>
    `;

    // Wire interactive Builder Card reveals
    if (mod.isBuilderDeck) {
      contentEl.querySelectorAll('.builder-card').forEach((cardEl) => {
        cardEl.addEventListener('click', (e) => {
          if (e.target.closest('a')) return;
          const sid = cardEl.dataset.studentId;
          if (!revealedBuilders.has(sid)) {
            revealedBuilders.add(sid);
            tracker.track('card_open', { module: `builder_${sid}` });
            openModule('builders');
          }
        });
      });
    }

    // Wire interactive 4-Year Simulator tabs & Global chips
    if (mod.isFourYearTimeline) {
      contentEl.querySelectorAll('.year-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedYearIdx = Number(btn.dataset.yearIdx);
          openModule('four_years');
        });
      });
      contentEl.querySelectorAll('.global-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedGlobalIdx = Number(btn.dataset.globalIdx);
          openModule('four_years');
        });
      });
    }

    // Wire honest Your Desk track proof (zero false "tailor info session" claim)
    if (mod.isTrackPicker) {
      contentEl.querySelectorAll('.track-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedTrack = btn.dataset.track;
          const chosen = mod.tracks.find((t) => t.id === selectedTrack);
          contentEl.querySelectorAll('.track-option').forEach((b) =>
            b.classList.toggle('selected', b.dataset.track === selectedTrack)
          );
          const proofEl = contentEl.querySelector('#track-proof');
          proofEl.textContent = chosen ? chosen.proof : '';
          proofEl.classList.remove('hidden');
          tracker.track('track_select', { module: 'your_desk', chosen_track: selectedTrack });
        });
      });
    }

    closeBtnEl.textContent =
      openedModules.size >= totalStops && !closingShown
        ? 'See How to Join the Cohort →'
        : 'Back to 360° Campus';
    showSheet();
  }

  function openClosing() {
    closingShown = true;
    currentModuleId = 'closing';
    tracker.track('complete', { module: 'closing', chosen_track: selectedTrack });

    const params = new URLSearchParams(window.location.search);
    const isRegisterMode = params.get('mode') === 'register';
    const bookingHref = buildBookingUrl(tracker.leadId, selectedTrack);
    const calHref = buildGoogleCalendarUrl();
    const waHref = CONFIG.whatsappNumber
      ? `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(
          `Hi Mesa! I just explored the 360° campus tour and confirming my seat for the Info Session (Lead: ${tracker.leadId}).`
        )}`
      : null;

    contentEl.innerHTML = `
      <div class="cohort-badge">${CLOSING_CONTENT.badge}</div>
      <h2 class="card-title">${CLOSING_CONTENT.title}</h2>
      <div class="compulsory-box">${
        isRegisterMode ? CLOSING_CONTENT.newVisitorBanner : CLOSING_CONTENT.registeredBanner
      }</div>

      <div class="steps-ladder">
        ${CLOSING_CONTENT.steps
          .map(
            (st) => `
          <div class="ladder-step ${st.current ? 'current' : ''}">
            <div class="step-num">${st.num}</div>
            <div class="step-body">
              <div class="step-title">${st.title}</div>
              <div class="step-desc">${st.desc}</div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="closing-actions">
        ${
          !isRegisterMode && waHref
            ? `<a id="wa-confirm-cta" class="btn-primary" href="${waHref}" target="_blank" rel="noopener noreferrer">Confirm My Seat on WhatsApp →</a>`
            : `<a id="book-cta" class="btn-primary" href="${bookingHref}" target="_blank" rel="noopener noreferrer">${
                isRegisterMode ? 'Register for Info Session →' : 'Open Info Session & MSAT Page →'
              }</a>`
        }
        ${
          !isRegisterMode
            ? `<a id="cal-cta" class="btn-secondary-link" href="${calHref}" target="_blank" rel="noopener noreferrer">📅 Add Info Session to Calendar (Reminder)</a>`
            : ''
        }
        <button id="copy-link-btn" class="btn-secondary" type="button">
          Share This 360° Tour With a Friend
        </button>
      </div>
      <div class="card-source">${CLOSING_CONTENT.source}</div>
    `;

    contentEl.querySelector('#book-cta')?.addEventListener('click', () => {
      tracker.track('cta_click', { module: 'closing_register', chosen_track: selectedTrack });
    });
    contentEl.querySelector('#wa-confirm-cta')?.addEventListener('click', () => {
      tracker.track('cta_click', { module: 'closing_whatsapp', chosen_track: selectedTrack });
    });
    contentEl.querySelector('#cal-cta')?.addEventListener('click', () => {
      tracker.track('cta_click', { module: 'closing_calendar', chosen_track: selectedTrack });
    });

    const copyBtn = contentEl.querySelector('#copy-link-btn');
    copyBtn.addEventListener('click', async () => {
      const shareUrl = new URL(window.location.href);
      shareUrl.searchParams.set('mode', 'register');
      try {
        await navigator.clipboard.writeText(shareUrl.toString());
        copyBtn.textContent = 'Share Link Copied!';
      } catch {
        copyBtn.textContent = 'Copy this page URL to share';
      }
      tracker.track('share', { module: 'closing', chosen_track: selectedTrack });
    });

    closeBtnEl.textContent = 'Keep Exploring Campus';
    showSheet();
  }

  backdropEl.addEventListener('click', closeSheet);
  closeBtnEl.addEventListener('click', closeSheet);

  updateProgress();

  return {
    openModule,
    openClosing,
    closeSheet,
    getOpenedCount: () => openedModules.size,
  };
}
