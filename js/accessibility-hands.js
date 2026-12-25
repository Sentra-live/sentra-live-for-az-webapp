/**
 * Hand gesture control for the accessibility menu (see accessibility.js).
 *
 * Loaded only after the visitor turns hand gestures on. Camera frames are
 * processed in the browser by MediaPipe Hand Landmarker and are never uploaded
 * or stored.
 *
 * Gestures are told apart by counting raised fingers (the thumb is ignored):
 *
 *   1 finger, or open palm   move the pointer with the index fingertip
 *   then a fist              click
 *   2 fingers                scroll: raise or lower the hand, further is faster
 *   3 fingers                zoom: raise the hand for in, lower it for out
 *   thumb left / right       previous / next page (hold for a second)
 */

const TASKS = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

const STABLE_FRAMES = 3;      // frames a pose must hold before it counts
const RAISED = 1.1;           // fingertip this much further from the wrist than its middle joint
const CLICK_WINDOW = 900;     // ms allowed between pointing and fist
const CLICK_LOOKBACK = 220;   // ms: the fingertip already moves while the hand is closing
const HOLD_TO_NAVIGATE = 1000;
const REST_ZONE = 0.15;       // hand travel with no effect, in palm lengths
const FULL_TRAVEL = 1;        // hand travel for full speed, in palm lengths

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0));
const clamp = (v, low, high) => Math.min(high, Math.max(low, v));

/**
 * Names the pose of one hand. `p` is the 21 MediaPipe landmarks in pixels, from
 * the unmirrored camera image. `world` is the same hand in 3D, which still
 * shows a raised finger when it points towards the camera.
 */
export function classify(p, world = p) {
    const raised = [[8, 6], [12, 10], [16, 14], [20, 18]]
        .map(([tip, joint]) => dist(world[tip], world[0]) > dist(world[joint], world[0]) * RAISED ? 1 : 0)
        .join('');

    switch (raised) {
        case '1000': return 'point';
        case '1100': return 'scroll';
        case '1110': return 'zoom';
        case '1111': return 'palm';
        case '0000': break;
        default: return 'none';
    }

    const palm = dist(p[0], p[9]) || 1;
    const tx = p[4].x - p[2].x, ty = p[4].y - p[2].y;
    if (Math.hypot(tx, ty) / palm > 0.5 && dist(p[4], p[5]) / palm > 0.6) {
        if (Math.abs(tx) < Math.abs(ty) * 1.3) return 'none';
        // The camera sees the visitor's left on the right-hand side.
        return tx > 0 ? 'left' : 'right';
    }
    return 'fist';
}

/** One Euro filter: steady when the hand is still, quick when it moves. */
function smoother() {
    let value = null, speed = 0, last = 0;
    const weight = (cutoff, dt) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));
    return (target, now) => {
        const dt = clamp((now - last) / 1000, 0.001, 0.2);
        last = now;
        if (value === null) return value = target;
        speed += ((target - value) / dt - speed) * weight(1, dt);
        value += (target - value) * weight(1.1 + 5 * Math.abs(speed), dt);
        return value;
    };
}

/** Turns a stream of poses into page actions. */
export function createGestures(actions) {
    let candidate = 'none', frames = 0, pose = 'none';
    let heldSince = 0, fired = false;
    let restY = null, nextZoom = 0;
    let smoothX = smoother(), smoothY = smoother();
    let lastPoint = -Infinity, trail = [];
    const pointing = name => name === 'point' || name === 'palm';

    function enter(next, now) {
        const travels = next === 'scroll' || next === 'zoom';
        pose = next;
        heldSince = now;
        fired = false;
        restY = null; // where the hand is now becomes the resting height
        nextZoom = 0;
        actions.scroll(0);
        actions.level(travels ? 0 : null);
        actions.pose(next);

        // Closing the hand after scrolling or zooming must not click.
        if (travels) lastPoint = -Infinity;
        if (pointing(next) && now - lastPoint > 500) {
            smoothX = smoother();
            smoothY = smoother();
            trail = [];
        }
        if (next === 'fist' && now - lastPoint < CLICK_WINDOW && trail.length) {
            const spot = trail.filter(t => t.at <= lastPoint - CLICK_LOOKBACK).pop() || trail[0];
            trail = [];
            actions.click(spot.x, spot.y);
        }
    }

    /** Hand height from its resting place: -1 (low) to 1 (high), 0 near rest. */
    function lift(p) {
        const y = (p[5].y + p[9].y + p[0].y) / 3;
        if (restY === null) restY = y;
        const travel = (restY - y) / (dist(p[0], p[9]) || 1);
        const past = clamp((Math.abs(travel) - REST_ZONE) / (FULL_TRAVEL - REST_ZONE), 0, 1);
        return Math.sign(travel) * past;
    }

    return function update(p, world, width, height, now) {
        const seen = p ? classify(p, world) : 'none';
        if (seen === candidate) frames++;
        else { candidate = seen; frames = 1; }
        if (candidate !== pose && frames >= STABLE_FRAMES) enter(candidate, now);
        if (seen !== pose) return;

        if (pointing(pose)) {
            // Comfortable reach in the picture covers the whole screen. It sits
            // high because the wrist has to stay in view below the fingertip.
            const x = smoothX(clamp((1 - p[8].x / width - 0.2) / 0.6, 0, 1), now);
            const y = smoothY(clamp((p[8].y / height - 0.12) / 0.5, 0, 1), now);
            trail.push({ x, y, at: now });
            if (trail.length > 60) trail.shift();
            lastPoint = now;
            actions.move(x, y);
        } else if (pose === 'scroll') {
            const level = lift(p);
            actions.level(level);
            // Gentle near rest for reading, fast at full travel.
            actions.scroll(-Math.sign(level) * Math.abs(level) ** 1.5);
        } else if (pose === 'zoom') {
            const level = lift(p);
            actions.level(level);
            if (!level) nextZoom = 0;
            else if (now >= nextZoom) {
                actions.zoom(Math.sign(level));
                nextZoom = now + 650 - 350 * Math.abs(level);
            }
        } else if ((pose === 'left' || pose === 'right') && !fired && now - heldSince >= HOLD_TO_NAVIGATE) {
            fired = true;
            actions.navigate(pose === 'left' ? -1 : 1);
        }
    };
}

let landmarkerPromise = null;

function loadLandmarker() {
    if (!landmarkerPromise) {
        landmarkerPromise = (async () => {
            const { FilesetResolver, HandLandmarker } = await import(TASKS + '/vision_bundle.mjs');
            const files = await FilesetResolver.forVisionTasks(TASKS + '/wasm');
            const create = delegate => HandLandmarker.createFromOptions(files, {
                baseOptions: { modelAssetPath: MODEL, delegate },
                runningMode: 'VIDEO',
                numHands: 1
            });
            return create('GPU').catch(() => create('CPU'));
        })();
        // Let a later attempt retry after a network failure.
        landmarkerPromise.catch(() => { landmarkerPromise = null; });
    }
    return landmarkerPromise;
}

/**
 * Starts the camera and tracking. Resolves to a stop function. `signal` aborts
 * a start that is still in progress.
 */
export async function startHands(video, actions, signal) {
    const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false
    });
    let frame = 0, stopped = false;

    function stop() {
        if (stopped) return;
        stopped = true;
        cancelAnimationFrame(frame);
        stream.getTracks().forEach(t => t.stop());
        video.srcObject = null;
        actions.scroll(0);
    }
    signal.addEventListener('abort', stop);

    try {
        signal.throwIfAborted();
        video.srcObject = stream;
        await video.play();
        const landmarker = await loadLandmarker();
        signal.throwIfAborted();

        stream.getVideoTracks()[0].addEventListener('ended', () => { if (!stopped) actions.lost(); });

        const update = createGestures(actions);
        let lastTime = -1;
        const loop = () => {
            if (stopped) return;
            frame = requestAnimationFrame(loop);
            if (video.readyState < 2 || video.currentTime === lastTime) return;
            lastTime = video.currentTime;
            const now = performance.now();
            const found = landmarker.detectForVideo(video, now);
            const hand = found.landmarks[0];
            const w = video.videoWidth, h = video.videoHeight;
            update(hand && hand.map(q => ({ x: q.x * w, y: q.y * h })), found.worldLandmarks[0], w, h, now);
        };
        loop();
        return stop;
    } catch (error) {
        stop();
        throw error;
    }
}
