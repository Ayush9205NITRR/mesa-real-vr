import * as THREE from 'three';

/**
 * GTA-style third-person character controller + trailing orbit camera.
 * - Mobile: bottom-left virtual joystick + bottom-right RUN button + touch drag anywhere else to orbit camera
 * - Desktop: WASD / Arrow keys + Shift to run + mouse drag to orbit camera
 * - Smooth velocity-aligned turning, clamped pitch (-32° to +8°), and wall raycast pullback
 */
export function createPlayerController({
  player,
  camera,
  domElement,
  bounds,
  blockedBoxes,
  wallColliders,
  joystickEl,
  knobEl,
  runBtnEl,
}) {
  const keys = new Set();
  const joy = { active: false, id: null, dx: 0, dy: 0 };
  let isRunPressed = false;

  // Camera orbit state (elevated warm GTA 3rd-person view matching reference framing)
  let camYaw = 0;
  let camPitch = -0.44; // ~ -25° elevated look down the WeWork aisle
  const MIN_PITCH = THREE.MathUtils.degToRad(-32);
  const MAX_PITCH = THREE.MathUtils.degToRad(8);
  const CAM_DIST = 5.2;
  const CAM_HEIGHT = 2.4;

  // Drag orbit state
  const drag = { active: false, id: null, lastX: 0, lastY: 0 };

  const raycaster = new THREE.Raycaster();
  const currentCamPos = new THREE.Vector3(0, 3.8, 12.2);
  const targetLookAt = new THREE.Vector3();
  const moveDir = new THREE.Vector3();

  // Keyboard listeners
  window.addEventListener('keydown', (e) => {
    keys.add(e.code);
  });
  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
  });

  // RUN button (touch + mouse)
  const setRun = (v) => {
    isRunPressed = v;
    runBtnEl.classList.toggle('active', v);
  };
  runBtnEl.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    setRun(true);
  });
  window.addEventListener('pointerup', () => setRun(false));
  window.addEventListener('pointercancel', () => setRun(false));

  // Virtual Joystick (bottom-left)
  function updateKnob(clientX, clientY) {
    const rect = joystickEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.36;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    joy.dx = dx / maxR;
    joy.dy = dy / maxR;
    knobEl.style.transform = `translate(${dx}px, ${dy}px)`;
  }

  joystickEl.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    joystickEl.setPointerCapture(e.pointerId);
    joy.active = true;
    joy.id = e.pointerId;
    updateKnob(e.clientX, e.clientY);
  });

  joystickEl.addEventListener('pointermove', (e) => {
    if (!joy.active || e.pointerId !== joy.id) return;
    e.stopPropagation();
    updateKnob(e.clientX, e.clientY);
  });

  function resetJoy(e) {
    if (!joy.active || (e && e.pointerId !== joy.id)) return;
    joy.active = false;
    joy.id = null;
    joy.dx = 0;
    joy.dy = 0;
    knobEl.style.transform = 'translate(0px, 0px)';
  }
  joystickEl.addEventListener('pointerup', resetJoy);
  joystickEl.addEventListener('pointercancel', resetJoy);

  // Camera orbit drag on canvas
  domElement.addEventListener('pointerdown', (e) => {
    drag.active = true;
    drag.id = e.pointerId;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
  });

  window.addEventListener('pointermove', (e) => {
    if (!drag.active || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.lastX;
    const dy = e.clientY - drag.lastY;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    camYaw -= dx * 0.0055;
    camPitch = THREE.MathUtils.clamp(camPitch - dy * 0.004, MIN_PITCH, MAX_PITCH);
  });

  window.addEventListener('pointerup', (e) => {
    if (drag.active && e.pointerId === drag.id) {
      drag.active = false;
      drag.id = null;
    }
  });

  function isBlocked(x, z) {
    for (const box of blockedBoxes) {
      if (x >= box.minX && x <= box.maxX && z >= box.minZ && z <= box.maxZ) {
        return true;
      }
    }
    return false;
  }

  let paused = false;
  function setPaused(v) {
    paused = v;
    if (v) {
      resetJoy();
      setRun(false);
    }
  }

  function update(dt, elapsed) {
    let inputX = 0;
    let inputZ = 0;

    if (!paused) {
      if (keys.has('KeyW') || keys.has('ArrowUp')) inputZ -= 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) inputZ += 1;
      if (keys.has('KeyA') || keys.has('ArrowLeft')) inputX -= 1;
      if (keys.has('KeyD') || keys.has('ArrowRight')) inputX += 1;

      if (joy.active) {
        inputX += joy.dx;
        inputZ += joy.dy;
      }
    }

    const len = Math.hypot(inputX, inputZ);
    const running = isRunPressed || keys.has('ShiftLeft') || keys.has('ShiftRight');
    const maxSpeed = running ? 6.2 : 3.4;
    let speed = 0;

    if (len > 0.08) {
      const nx = inputX / Math.max(1, len);
      const nz = inputZ / Math.max(1, len);

      // Transform input relative to camera yaw
      const sinY = Math.sin(camYaw);
      const cosY = Math.cos(camYaw);
      moveDir.set(nx * cosY + nz * sinY, 0, -nx * sinY + nz * cosY).normalize();

      speed = maxSpeed * Math.min(1, len);
      const nextX = THREE.MathUtils.clamp(
        player.root.position.x + moveDir.x * speed * dt,
        bounds.minX,
        bounds.maxX
      );
      const nextZ = THREE.MathUtils.clamp(
        player.root.position.z + moveDir.z * speed * dt,
        bounds.minZ,
        bounds.maxZ
      );

      if (!isBlocked(nextX, player.root.position.z)) {
        player.root.position.x = nextX;
      }
      if (!isBlocked(player.root.position.x, nextZ)) {
        player.root.position.z = nextZ;
      }

      // Smoothly turn character to face travel direction (GTA style)
      const targetAngle = Math.atan2(moveDir.x, moveDir.z);
      let diff = targetAngle - player.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      player.root.rotation.y += diff * Math.min(1, dt * 11);
    }

    player.update(elapsed, speed, running);

    // Trailing GTA third-person orbit camera
    const focus = new THREE.Vector3(
      player.root.position.x,
      player.root.position.y + 1.45,
      player.root.position.z
    );

    const horizDist = Math.cos(camPitch) * CAM_DIST;
    const vertOffset = -Math.sin(camPitch) * CAM_DIST;
    const desiredCamPos = new THREE.Vector3(
      focus.x + Math.sin(camYaw) * horizDist,
      Math.max(0.75, focus.y + vertOffset + (CAM_HEIGHT - 1.45) * 0.45),
      focus.z + Math.cos(camYaw) * horizDist
    );

    // Wall raycast pullback so camera never passes through walls (F2)
    const rayDir = desiredCamPos.clone().sub(focus);
    const rayLen = rayDir.length();
    if (rayLen > 0.1) {
      raycaster.set(focus, rayDir.normalize());
      raycaster.far = rayLen;
      const hits = raycaster.intersectObjects(wallColliders, false);
      if (hits.length > 0) {
        desiredCamPos.copy(focus).addScaledVector(rayDir, Math.max(1.2, hits[0].distance - 0.35));
      }
    }

    currentCamPos.lerp(desiredCamPos, Math.min(1, dt * 8.5));
    camera.position.copy(currentCamPos);
    targetLookAt.lerp(focus, Math.min(1, dt * 10));
    camera.lookAt(targetLookAt);
  }

  return { update, setPaused };
}
