import { CONFIG, MODULES, CLOSING_CONTENT } from '../data/mesaContent.js';

export function renderScrollFallback(containerEl, tracker) {
  tracker.setFellBack(true);
  tracker.track('start', { module: 'fallback' });

  const moduleOrder = ['wework_building', 'founders', 'builders', 'shantanu', 'your_desk', 'four_years'];
  let selectedTrack = null;

  containerEl.innerHTML = `
    <div class="fb-wrap">
      <header class="fb-header">
        <div class="fb-badge">MESA SCHOOL OF BUSINESS · UG PROGRAMME</div>
        <h1>Step Inside Mesa at WeWork Bengaluru</h1>
        <p>${CONFIG.campusName}, ${CONFIG.campusAddress}.</p>
      </header>

      ${moduleOrder
        .map((id) => {
          const m = MODULES[id];
          if (m.isBuilderDeck) {
            return `
              <section class="fb-card" data-fb-module="${id}">
                <div class="card-tag">${m.tag}</div>
                <h2>${m.title}</h2>
                <div class="builder-deck">
                  ${m.students
                    .map(
                      (s) => `
                    <div class="builder-card unlocked">
                      <img class="builder-photo" src="${s.photo}" alt="${s.name}" />
                      <div class="builder-info">
                        <div class="builder-headline">${s.name} — <span>${s.built}</span></div>
                        <div class="builder-school">${s.school}</div>
                        <div class="builder-tag-row">
                          <span class="builder-result-tag">${s.resultTag}</span>
                          <a class="builder-story-link" href="${s.storyUrl}" target="_blank" rel="noopener noreferrer">Read Story ↗</a>
                        </div>
                      </div>
                    </div>
                  `
                    )
                    .join('')}
                </div>
                <div class="card-source">${m.source}</div>
              </section>
            `;
          }
          if (m.isFourYearTimeline) {
            return `
              <section class="fb-card" data-fb-module="${id}">
                <div class="card-tag">${m.tag}</div>
                <h2>${m.title}</h2>
                <div class="card-rows">
                  ${m.years
                    .map(
                      (y) => `
                    <div class="card-row">
                      <div class="row-label">${y.year} · ${y.badge} (${y.internships} · ${y.aiHours})</div>
                      <div class="row-value">${y.whatYouBuild} ${y.realWorldProof}</div>
                    </div>
                  `
                    )
                    .join('')}
                </div>
                <div class="card-source">${m.source}</div>
              </section>
            `;
          }
          if (m.isTrackPicker) {
            return `
              <section class="fb-card" data-fb-module="${id}">
                <div class="card-tag">${m.tag}</div>
                <h2>${m.title}</h2>
                <p class="card-sub">${m.subtitle}</p>
                <div class="track-list">
                  ${m.tracks
                    .map(
                      (t) => `
                    <button class="track-option" data-fb-track="${t.id}" type="button">
                      <div class="track-title">${t.title}</div>
                      <div class="track-desc">${t.desc}</div>
                    </button>
                  `
                    )
                    .join('')}
                </div>
                <div id="fb-track-proof" class="track-confirm hidden"></div>
                <div class="card-source">${m.source}</div>
              </section>
            `;
          }
          return `
            <section class="fb-card" data-fb-module="${id}">
              <div class="card-tag">${m.tag}</div>
              <h2>${m.title}</h2>
              <p class="card-sub">${m.subtitle}</p>
              <div class="card-rows">
                ${m.sections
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
              <div class="card-source">${m.source}</div>
            </section>
          `;
        })
        .join('')}

      <section class="fb-card" data-fb-module="closing">
        <div class="cohort-badge">${CLOSING_CONTENT.badge}</div>
        <h2>${CLOSING_CONTENT.title}</h2>
        <div class="compulsory-box">${CLOSING_CONTENT.registeredBanner}</div>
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
          <a id="fb-book-cta" class="btn-primary" href="${CONFIG.bookingUrl}" target="_blank" rel="noopener noreferrer">
            Be Part of This Cohort →
          </a>
        </div>
        <div class="card-source">${CLOSING_CONTENT.source}</div>
      </section>
    </div>
  `;

  containerEl.classList.remove('hidden');

  const seen = new Set();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const mod = entry.target.dataset.fbModule;
        if (seen.has(mod)) continue;
        seen.add(mod);
        if (mod === 'closing') tracker.track('complete', { module: 'closing', chosen_track: selectedTrack });
        else tracker.track('card_open', { module: mod });
      }
    },
    { threshold: 0.45 }
  );
  containerEl.querySelectorAll('[data-fb-module]').forEach((el) => io.observe(el));

  containerEl.querySelectorAll('[data-fb-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedTrack = btn.dataset.fbTrack;
      const chosen = MODULES.your_desk.tracks.find((t) => t.id === selectedTrack);
      containerEl.querySelectorAll('[data-fb-track]').forEach((b) =>
        b.classList.toggle('selected', b.dataset.fbTrack === selectedTrack)
      );
      const proofEl = containerEl.querySelector('#fb-track-proof');
      if (proofEl && chosen) {
        proofEl.textContent = chosen.proof;
        proofEl.classList.remove('hidden');
      }
      tracker.track('track_select', { module: 'your_desk', chosen_track: selectedTrack });
    });
  });

  containerEl.querySelector('#fb-book-cta')?.addEventListener('click', () => {
    tracker.track('cta_click', { module: 'closing', chosen_track: selectedTrack });
  });
}
