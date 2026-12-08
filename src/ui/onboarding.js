import { CONFIG, GRAD_YEARS, CHARACTER_TRAITS } from '../data/mesaContent.js';

const STORAGE_KEY = 'mesa_vr_profile_v3';

function decodeJwtPayload(token) {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(
      decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      )
    );
  } catch {
    return null;
  }
}

export function loadSavedProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveProfile(profile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore quota errors
  }
}

/**
 * 2-step entry gate:
 * 1) Google Login + Class 12 Graduation Year (filters bots & ineligible false positives)
 * 2) Build Your Character: equip up to 4 real-world skill traits onto ONE Mesa student character
 *    ("Normal colleges don't let you add these 4 skills — at Mesa you unlock all 4")
 */
export function createOnboarding({ overlayEl, avatarHudBtn, tracker, onComplete }) {
  let profile = loadSavedProfile() || {
    name: '',
    email: '',
    gradYear: '',
    traits: ['brand_builder', 'ai_maker'],
    loggedIn: false,
    builtCharacter: false,
  };

  function updateHudChip() {
    const count = (profile.traits || []).length;
    const label = profile.name ? profile.name.split(' ')[0] : 'My Character';
    avatarHudBtn.innerHTML = `<span class="av-emoji">✨</span><span class="av-name">${label} · ${count}/4</span>`;
  }

  function render({ traitsOnly = false } = {}) {
    const showLoginStep = !traitsOnly && (!profile.loggedIn || !profile.gradYear);

    if (showLoginStep) {
      overlayEl.innerHTML = `
        <div class="onb-card">
          <div class="onb-badge">MESA SCHOOL OF BUSINESS · BENGALURU</div>
          <h1 class="onb-title">Step Inside Mesa in 360°</h1>
          <p class="onb-sub">Sign in and pick your Class 12 graduation year to build your Mesa character and explore our WeWork campus.</p>

          <div class="grad-section">
            <div class="grad-label">When do you finish Class 12?</div>
            <div class="grad-grid">
              ${GRAD_YEARS.map(
                (g) => `
                <button class="grad-pill ${profile.gradYear === g.id ? 'selected' : ''}" data-grad="${g.id}" type="button">
                  ${g.label}
                </button>
              `
              ).join('')}
            </div>
          </div>

          <div id="google-btn-slot" class="google-slot"></div>
          ${
            !CONFIG.googleClientId
              ? `
            <div class="onb-quick">
              <button id="demo-google-btn" class="google-fallback-btn" type="button">
                <span class="g-icon">G</span> Continue with Google
              </button>
              <div id="quick-name-wrap" class="quick-name-wrap hidden">
                <input id="quick-name-input" class="onb-input" type="text" placeholder="Your first name (e.g. Rohan)" value="${profile.name || ''}" maxlength="32" />
                <input id="quick-email-input" class="onb-input" type="email" placeholder="Your Gmail address" value="${profile.email || ''}" maxlength="64" />
                <button id="quick-continue-btn" class="onb-primary-btn" type="button">Next: Build Your Character →</button>
              </div>
              <div id="grad-error" class="grad-error hidden">Please pick your Class 12 graduation year first.</div>
            </div>
          `
              : '<div id="grad-error" class="grad-error hidden">Please pick your Class 12 graduation year first.</div>'
          }
        </div>
      `;

      overlayEl.classList.remove('hidden');

      overlayEl.querySelectorAll('.grad-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          profile.gradYear = btn.dataset.grad;
          overlayEl.querySelectorAll('.grad-pill').forEach((b) =>
            b.classList.toggle('selected', b.dataset.grad === profile.gradYear)
          );
          overlayEl.querySelector('#grad-error')?.classList.add('hidden');
        });
      });

      if (CONFIG.googleClientId) {
        mountRealGoogleSignIn();
      } else {
        const gBtn = overlayEl.querySelector('#demo-google-btn');
        const wrap = overlayEl.querySelector('#quick-name-wrap');
        const nameInput = overlayEl.querySelector('#quick-name-input');
        const emailInput = overlayEl.querySelector('#quick-email-input');
        const contBtn = overlayEl.querySelector('#quick-continue-btn');
        const errEl = overlayEl.querySelector('#grad-error');

        gBtn.addEventListener('click', () => {
          if (!profile.gradYear) {
            errEl.classList.remove('hidden');
            return;
          }
          gBtn.classList.add('hidden');
          wrap.classList.remove('hidden');
          nameInput.focus();
        });

        contBtn.addEventListener('click', () => {
          if (!profile.gradYear) {
            errEl.classList.remove('hidden');
            return;
          }
          profile.name = (nameInput.value || '').trim() || 'Student';
          profile.email = (emailInput.value || '').trim();
          profile.loggedIn = true;
          saveProfile(profile);
          tracker.track('start', { module: 'login_grad_year', grad_year: profile.gradYear });
          render({ traitsOnly: true });
        });
      }
      return;
    }

    // STEP 2: BUILD YOUR CHARACTER (Equip 4 real-world skill traits onto ONE Mesa character)
    const selectedSet = new Set(profile.traits || []);
    const selectedTraits = CHARACTER_TRAITS.filter((t) => selectedSet.has(t.id));

    overlayEl.innerHTML = `
      <div class="onb-card onb-char-card">
        <div class="onb-badge">BUILD YOUR CHARACTER · ${selectedSet.size}/4 SKILLS EQUIPPED</div>
        <h1 class="onb-title">Add Skills to Your Character</h1>

        <div class="char-stage">
          <img class="char-stage-img" src="./students/player_character.webp" alt="Your Mesa Character" />
          <div class="char-stage-info">
            <div class="char-stage-name">${profile.name || 'Your Character'} · Class of ${profile.gradYear === '2028' ? '2032' : '2031'}</div>
            <div class="char-equipped-list">
              ${
                selectedTraits.length
                  ? selectedTraits
                      .map((t) => `<span class="equipped-chip">${t.icon} ${t.short}</span>`)
                      .join('')
                  : '<span class="equipped-empty">Tap skills below to equip your character</span>'
              }
            </div>
            <div class="char-meter">
              <div class="char-meter-fill" style="width:${(selectedSet.size / 4) * 100}%"></div>
            </div>
          </div>
        </div>

        <div class="trait-grid">
          ${CHARACTER_TRAITS.map(
            (t) => `
            <button class="trait-btn ${selectedSet.has(t.id) ? 'selected' : ''}" data-trait="${t.id}" type="button">
              <div class="trait-top">
                <span class="trait-icon">${t.icon}</span>
                <span class="trait-check">${selectedSet.has(t.id) ? '✓ Added' : '+ Add'}</span>
              </div>
              <div class="trait-name">${t.name}</div>
              <div class="trait-desc">${t.desc}</div>
            </button>
          `
          ).join('')}
        </div>

        <div class="contrast-callout">
          <strong>Normal college:</strong> mostly textbooks &amp; exams — hard to build all 4.<br/>
          <strong>At Mesa:</strong> you unlock all 4 skills across 4 years. Let's see how!
        </div>

        <button id="enter-campus-btn" class="onb-primary-btn" type="button">
          ${profile.builtCharacter ? 'Save Skills & Back to Campus' : 'See How Mesa Builds These Skills →'}
        </button>
      </div>
    `;

    overlayEl.classList.remove('hidden');

    overlayEl.querySelectorAll('.trait-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.trait;
        const set = new Set(profile.traits || []);
        if (set.has(id)) set.delete(id);
        else set.add(id);
        profile.traits = [...set];
        render({ traitsOnly: true });
      });
    });

    overlayEl.querySelector('#enter-campus-btn').addEventListener('click', () => {
      profile.builtCharacter = true;
      saveProfile(profile);
      updateHudChip();
      overlayEl.classList.add('hidden');
      tracker.track('start', {
        module: 'character_built',
        grad_year: profile.gradYear,
        traits: profile.traits,
      });
      onComplete?.(profile);
    });
  }

  function mountRealGoogleSignIn() {
    const slot = overlayEl.querySelector('#google-btn-slot');
    const errEl = overlayEl.querySelector('#grad-error');
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (!window.google?.accounts?.id) return;
      window.google.accounts.id.initialize({
        client_id: CONFIG.googleClientId,
        callback: (res) => {
          const payload = decodeJwtPayload(res.credential);
          profile.name = payload?.given_name || payload?.name || 'Student';
          profile.email = payload?.email || '';
          profile.loggedIn = true;
          if (!profile.gradYear) {
            errEl?.classList.remove('hidden');
            return;
          }
          saveProfile(profile);
          tracker.track('start', { module: 'google_login', grad_year: profile.gradYear });
          render({ traitsOnly: true });
        },
      });
      window.google.accounts.id.renderButton(slot, {
        theme: 'filled_black',
        size: 'large',
        shape: 'pill',
        width: 280,
      });
    };
    document.head.appendChild(script);
  }

  avatarHudBtn.addEventListener('click', () => render({ traitsOnly: true }));

  updateHudChip();
  if (!profile.loggedIn || !profile.gradYear || !profile.builtCharacter) {
    render({ traitsOnly: false });
  } else {
    overlayEl.classList.add('hidden');
    onComplete?.(profile);
  }

  return {
    openCharacterBuilder: () => render({ traitsOnly: true }),
    getProfile: () => profile,
  };
}
