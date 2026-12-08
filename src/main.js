import '@photo-sphere-viewer/core/index.css';
import '@photo-sphere-viewer/markers-plugin/index.css';
import '@photo-sphere-viewer/virtual-tour-plugin/index.css';

import { Viewer } from '@photo-sphere-viewer/core';
import { MarkersPlugin } from '@photo-sphere-viewer/markers-plugin';
import { VirtualTourPlugin } from '@photo-sphere-viewer/virtual-tour-plugin';
import { GyroscopePlugin } from '@photo-sphere-viewer/gyroscope-plugin';
import { VisibleRangePlugin } from '@photo-sphere-viewer/visible-range-plugin';

import { createCardController } from './ui/cards.js';
import { createOnboarding } from './ui/onboarding.js';
import { createIntentTracker } from './tracking/intent.js';
import { renderScrollFallback } from './fallback/scrollFallback.js';

const tracker = createIntentTracker();
tracker.track('load');

const params = new URLSearchParams(window.location.search);
const gameShell = document.getElementById('game-shell');
const fallbackShell = document.getElementById('fallback-shell');

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

if (params.get('fallback') === '1' || !hasWebGL()) {
  gameShell.classList.add('hidden');
  renderScrollFallback(fallbackShell, tracker);
} else {
  initVrTour();
}

function markerHtml(color, title, sub = '') {
  return `
    <div class="vr-marker vr-${color}">
      <div class="vr-dot"></div>
      <div class="vr-label">
        <div class="vr-label-title">${title}</div>
        ${sub ? `<div class="vr-label-sub">${sub}</div>` : ''}
      </div>
    </div>
  `;
}

function playElevatorUp(onArrive) {
  const overlay = document.getElementById('elevator-overlay');
  const floorEl = document.getElementById('elevator-floor');
  const statusEl = document.getElementById('elevator-status');
  if (!overlay || !floorEl || !statusEl) {
    return onArrive();
  }

  const floors = [
    { label: 'G', text: 'Entering WeWork Salarpuria Symbiosis...' },
    { label: '1', text: 'Going up...' },
    { label: '2', text: 'Going up...' },
    { label: '3', text: 'Approaching Mesa School of Business...' },
    { label: 'MESA', text: 'Doors opening — Welcome to Mesa’s Floor!' },
  ];

  overlay.classList.remove('hidden');
  let i = 0;
  floorEl.textContent = floors[0].label;
  statusEl.textContent = floors[0].text;

  return new Promise((resolve) => {
    const timer = setInterval(async () => {
      i += 1;
      if (i < floors.length) {
        floorEl.textContent = floors[i].label;
        statusEl.textContent = floors[i].text;
      } else {
        clearInterval(timer);
        await onArrive();
        setTimeout(() => {
          overlay.classList.add('hidden');
          resolve();
        }, 260);
      }
    }, 260);
  });
}

function initVrTour() {
  const vrHint = document.getElementById('vr-hint');
  const gyroBtn = document.getElementById('gyro-btn');
  const admissionsPill = document.getElementById('admissions-pill');
  const dockBtns = [...document.querySelectorAll('.dock-btn')];

  const cards = createCardController({
    backdropEl: document.getElementById('sheet-backdrop'),
    sheetEl: document.getElementById('bottom-sheet'),
    contentEl: document.getElementById('sheet-content'),
    closeBtnEl: document.getElementById('sheet-close-btn'),
    progressEl: document.getElementById('progress-count'),
    tracker,
  });

  // Google Login + Grad Year + Build Your Character Gate
  if (params.get('skip_gate') !== '1') {
    createOnboarding({
      overlayEl: document.getElementById('onboarding-overlay'),
      avatarHudBtn: document.getElementById('avatar-hud-btn'),
      tracker,
    });
  } else {
    document.getElementById('avatar-hud-btn').textContent = '✨ 4/4 Traits';
  }

  // 4 Real-Photo 4096x2048 Power-of-Two WebP 360° Nodes
  const NODES = [
    {
      id: 'wework_exterior',
      panorama: './panos/real_exterior_4k.webp',
      name: 'Outside WeWork Salarpuria Symbiosis · Bengaluru',
      links: [
        {
          nodeId: 'mesa_floor',
          position: { yaw: '0deg', pitch: '-12deg' },
          name: 'Take Elevator Up to Mesa’s Floor ↑',
        },
      ],
      markers: [
        {
          id: 'm-take-elevator',
          position: { yaw: '0deg', pitch: '-3deg' },
          html: markerHtml('emerald', 'Take Elevator Up ↑', 'Go to Mesa’s Floor'),
          data: { elevatorTo: 'mesa_floor', yaw: '0deg', pitch: '-2deg' },
        },
        {
          id: 'm-wework-info',
          position: { yaw: '-24deg', pitch: '5deg' },
          html: markerHtml('amber', 'WeWork Bengaluru', 'Bannerghatta Rd Campus'),
          data: { module: 'wework_building' },
        },
      ],
    },
    {
      id: 'mesa_floor',
      panorama: './panos/real_floor_4k.webp',
      name: 'Mesa’s Open-Plan WeWork Floor · Chai Point & Founders',
      links: [
        {
          nodeId: 'peers_zone',
          position: { yaw: '22deg', pitch: '-12deg' },
          name: 'Walk to Your Peers →',
        },
        {
          nodeId: 'wework_exterior',
          position: { yaw: '-30deg', pitch: '-12deg' },
          name: '↓ Back Outside WeWork',
        },
      ],
      markers: [
        {
          id: 'm-founders',
          position: { yaw: '-12deg', pitch: '-2deg' },
          html: markerHtml('amber', 'Meet the Founders', 'Ankit & Varun on this floor'),
          data: { module: 'founders' },
        },
        {
          id: 'm-walk-peers',
          position: { yaw: '22deg', pitch: '-4deg' },
          html: markerHtml('emerald', 'Interact With Your Peers →', 'Meet 18-yr-old builders'),
          data: { goToNode: 'peers_zone', yaw: '0deg', pitch: '-4deg', dockStop: 'builders' },
        },
        {
          id: 'm-walk-shantanu',
          position: { yaw: '48deg', pitch: '2deg' },
          html: markerHtml('cyan', 'Shantanu Deshpande Live →', 'Far end of the floor'),
          data: { goToNode: 'shantanu_session', yaw: '-14deg', pitch: '-2deg', dockStop: 'shantanu' },
        },
      ],
    },
    {
      id: 'peers_zone',
      panorama: './panos/real_peers_4k.webp',
      name: 'Interacting With Your Peers · Builder Tables',
      links: [
        {
          nodeId: 'shantanu_session',
          position: { yaw: '42deg', pitch: '-10deg' },
          name: 'Walk to Shantanu’s Live Session →',
        },
        {
          nodeId: 'mesa_floor',
          position: { yaw: '-46deg', pitch: '-10deg' },
          name: '← Back to Mesa Main Floor',
        },
      ],
      markers: [
        {
          id: 'm-builders',
          position: { yaw: '-16deg', pitch: '-6deg' },
          html: markerHtml('emerald', 'Meet Your Peers', 'Tap to unlock 4 stories'),
          data: { module: 'builders' },
        },
        {
          id: 'm-your-desk',
          position: { yaw: '18deg', pitch: '-8deg' },
          html: markerHtml('amber', 'YOUR Desk (2030)', 'Pick your Year-1 path'),
          data: { module: 'your_desk' },
        },
        {
          id: 'm-to-shantanu',
          position: { yaw: '44deg', pitch: '2deg' },
          html: markerHtml('purple', 'Shantanu’s Live Session →', 'Walk to far end'),
          data: { goToNode: 'shantanu_session', yaw: '-14deg', pitch: '-2deg', dockStop: 'shantanu' },
        },
      ],
    },
    {
      id: 'shantanu_session',
      panorama: './panos/real_shantanu_4k.webp',
      name: 'Far End of Floor · Shantanu Deshpande Live Session',
      links: [
        {
          nodeId: 'peers_zone',
          position: { yaw: '-55deg', pitch: '-12deg' },
          name: '← Back to Your Peers',
        },
      ],
      markers: [
        {
          id: 'm-shantanu',
          position: { yaw: '-28deg', pitch: '-2deg' },
          html: markerHtml('amber', 'Shantanu Deshpande · Live', 'Founder, Bombay Shaving Co.'),
          data: { module: 'shantanu' },
        },
        {
          id: 'm-four-years',
          position: { yaw: '16deg', pitch: '-4deg' },
          html: markerHtml('purple', 'Your 4 Years + Global', 'Level up Year 1 → Year 4'),
          data: { module: 'four_years' },
        },
        {
          id: 'm-join-cohort',
          position: { yaw: '46deg', pitch: '2deg' },
          html: markerHtml('emerald', 'BE PART OF THIS COHORT →', 'See 5-step selection'),
          data: { openClosing: true },
        },
      ],
    },
  ];

  const STOP_TARGETS = {
    wework_building: { nodeId: 'wework_exterior', yaw: '0deg', pitch: '0deg', module: 'wework_building' },
    founders: { nodeId: 'mesa_floor', yaw: '-12deg', pitch: '-2deg', module: 'founders', useElevatorFromExterior: true },
    builders: { nodeId: 'peers_zone', yaw: '-10deg', pitch: '-5deg', module: 'builders' },
    shantanu: { nodeId: 'shantanu_session', yaw: '-20deg', pitch: '-2deg', module: 'shantanu' },
    four_years: { nodeId: 'shantanu_session', yaw: '16deg', pitch: '-4deg', module: 'four_years' },
  };

  function highlightDock(stopKey) {
    if (!stopKey) return;
    dockBtns.forEach((b) => b.classList.toggle('active', b.dataset.stop === stopKey));
  }

  let viewer;
  try {
    viewer = new Viewer({
      container: document.getElementById('vr-viewer'),
      navbar: false,
      defaultYaw: '0deg',
      defaultPitch: '0deg',
      minFov: 60,
      maxFov: 82,
      defaultZoomLvl: 20,
      mousewheel: true,
      touchmoveTwoFingers: false,
      rendererParameters: {
        antialias: window.devicePixelRatio <= 1.5,
        powerPreference: 'high-performance',
      },
      plugins: [
        MarkersPlugin,
        [
          VisibleRangePlugin,
          {
            // Clamp vertical pitch to ±24° so users never hit stretched ceiling/floor pole pixels
            verticalRange: [-Math.PI / 7.5, Math.PI / 7.5],
          },
        ],
        [
          VirtualTourPlugin,
          {
            positionMode: 'manual',
            renderMode: '3d',
            nodes: NODES,
            startNodeId: 'wework_exterior',
            transitionOptions: {
              speed: '16rpm',
              fadeIn: false,
              rotation: false,
            },
          },
        ],
        [
          GyroscopePlugin,
          {
            touchmove: true,
            absolutePosition: false,
          },
        ],
      ],
    });
  } catch (err) {
    gameShell.classList.add('hidden');
    renderScrollFallback(fallbackShell, tracker);
    return;
  }

  const markersPlugin = viewer.getPlugin(MarkersPlugin);
  const virtualTour = viewer.getPlugin(VirtualTourPlugin);
  const gyroPlugin = viewer.getPlugin(GyroscopePlugin);

  viewer.addEventListener('ready', () => {
    tracker.track('start');
  });

  const hideHint = () => vrHint?.classList.add('fade-out');
  viewer.addEventListener('position-updated', hideHint, { once: true });

  markersPlugin.addEventListener('select-marker', async ({ marker }) => {
    hideHint();
    const d = marker.data || {};
    if (d.openClosing) {
      cards.openClosing();
    } else if (d.elevatorTo) {
      highlightDock('founders');
      await playElevatorUp(async () => {
        await virtualTour.setCurrentNode(d.elevatorTo);
        viewer.rotate({ yaw: d.yaw || '0deg', pitch: d.pitch || '-2deg' });
      });
    } else if (d.module) {
      viewer.animate({ yaw: marker.config.position.yaw, pitch: marker.config.position.pitch, speed: '8rpm' });
      cards.openModule(d.module);
    } else if (d.goToNode) {
      if (d.dockStop) highlightDock(d.dockStop);
      await virtualTour.setCurrentNode(d.goToNode);
      if (d.yaw) viewer.animate({ yaw: d.yaw, pitch: d.pitch || '0deg', speed: '8rpm' });
    }
  });

  dockBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      hideHint();
      const stopKey = btn.dataset.stop;
      const target = STOP_TARGETS[stopKey];
      if (!target) return;

      highlightDock(stopKey);

      const currentNode = virtualTour.getCurrentNode()?.id;
      if (currentNode !== target.nodeId) {
        if (currentNode === 'wework_exterior' && target.useElevatorFromExterior) {
          await playElevatorUp(async () => {
            await virtualTour.setCurrentNode(target.nodeId);
            viewer.rotate({ yaw: target.yaw, pitch: target.pitch });
          });
        } else {
          await virtualTour.setCurrentNode(target.nodeId);
          await viewer.animate({ yaw: target.yaw, pitch: target.pitch, speed: '10rpm' });
        }
      } else {
        await viewer.animate({ yaw: target.yaw, pitch: target.pitch, speed: '10rpm' });
      }
      cards.openModule(target.module);
    });
  });

  let gyroOn = false;
  gyroBtn.addEventListener('click', async () => {
    try {
      if (!gyroOn) {
        await gyroPlugin.start();
        gyroOn = true;
        gyroBtn.classList.add('active');
        gyroBtn.textContent = 'VR ON';
      } else {
        gyroPlugin.stop();
        gyroOn = false;
        gyroBtn.classList.remove('active');
        gyroBtn.textContent = '360°';
      }
    } catch {
      gyroBtn.textContent = 'DRAG';
    }
  });

  admissionsPill.addEventListener('click', () => cards.openClosing());
}
