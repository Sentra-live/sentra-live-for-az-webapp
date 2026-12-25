/**
 * Hand gesture control for the accessibility menu (see accessibility.js).
 *
 * Loaded only after the visitor turns hand gestures on. Camera frames are
 * processed in the browser by MediaPipe Hand Landmarker and are never uploaded
 * or stored.
 *
 *   index finger up / down   scroll up / down
 *   thumb + index spreading  zoom in   (other three fingers folded)
 *   thumb + index closing    zoom out
 *   open palm                move the pointer
 *   open palm, then fist     click
 *   thumb left / right       previous / next page (hold for a second)
 */

const TASKS = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

const STABLE_FRAMES = 4;    // frames a pose must hold before it counts
const ZOOM_TRAVEL = 0.22;   // finger travel per zoom step, in palm lengths
const CLICK_WINDOW = 900;   // ms allowed between open palm and fist
const HOLD_TO_NAVIGATE = 1000;

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/**
 * Names the pose of one hand. `p` is the 21 MediaPipe landmarks in pixels, from
 * the unmirrored camera image. Finger bends are measured from the wrist, so
 * the result does not depend on how the hand is rotated.
 */
export function classify(p) {
    const palm = dist(p[0], p[9]) || 1;
    const reach = (tip, joint) => dist(p[tip], p[0]) / (dist(p[joint], p[0]) || 1);
    const index = reach(8, 6);
    const others = [reach(12, 10), reach(16, 14), reach(20, 18)];
    const spread = dist(p[4], p[8]) / palm;
    const thumbOut = dist(p[4], p[5]) / palm;

    if (index > 1.12 && others.every(r => r > 1.12)) return { pose: 'palm', spread };
    if (!others.every(r => r < 1.05)) return { pose: 'none', spread };

    if (index > 1.05) {
        if (spread < 0.45 || thumbOut > 0.65) return { pose: 'pinch', spread };
        const dx = p[8].x - p[5].x, dy = p[8].y - p[5].y;
        if (Math.abs(dy) < Math.abs(dx) * 1.2) return { pose: 'none', spread };
        return { pose: dy < 0 ? 'up' : 'down', spread };
    }

    const tx = p[4].x - p[2].x, ty = p[4].y - p[2].y;
    if (Math.hypot(tx, ty) / palm > 0.45 && thumbOut > 0.45) {
        if (Math.abs(tx) < Math.abs(ty) * 1.3) return { pose: 'none', spread };
        // The camera sees the visitor's left on the right-hand side.
        return { pose: tx > 0 ? 'left' : 'right', spread };
    }
    return { pose: 'fist', spread };
}

/** Turns a stream of poses into page actions. */
export function createGestures(actions) {
    let candidate = 'none', frames = 0, pose = 'none';
    let zoomBase = 0, heldSince = 0, fired = false;
    let lastPalm = -Infinity, trail = [];

    function enter(next, spread, now) {
        pose = next;
        heldSince = now;
        fired = false;
        zoomBase = spread;
        actions.scroll(next === 'up' ? -1 : next === 'down' ? 1 : 0);
        actions.pose(next);

        if (next === 'fist' && now - lastPalm < CLICK_WINDOW && trail.length) {
            // Closing the hand drags the pointer, so click where it was just before.
            const spot = trail.filter(t => t.at <= lastPalm - 200).pop() || trail[0];
            trail = [];
            actions.click(spot.x, spot.y);
        }
    }

    return function update(points, width, height, now) {
        let { pose: seen, spread } = points ? classify(points) : { pose: 'none', spread: 0 };

        // While zooming, a wide spread can look like pointing. Stay in zoom
        // until the hand opens, closes or leaves.
        if (pose === 'pinch' && (seen === 'up' || seen === 'down')) seen = 'pinch';

        if (seen === candidate) frames++;
        else { candidate = seen; frames = 1; }
        if (candidate !== pose && frames >= STABLE_FRAMES) enter(candidate, spread, now);

        if (seen === 'palm' && pose === 'palm') {
            // The middle 60% of the picture covers the whole screen.
            const span = v => Math.min(1, Math.max(0, (v - 0.2) / 0.6));
            const goal = { x: span(1 - points[9].x / width), y: span(points[9].y / height) };
            const last = trail[trail.length - 1] || goal;
            // Smooth small tremors strongly, follow large movements quickly.
            const pull = Math.min(0.6, 0.12 + dist(goal, last) * 2);
            const spot = { x: last.x + (goal.x - last.x) * pull, y: last.y + (goal.y - last.y) * pull, at: now };
            trail.push(spot);
            if (trail.length > 60) trail.shift();
            lastPalm = now;
            actions.move(spot.x, spot.y);
        }

        if (seen === 'pinch' && pose === 'pinch') {
            const change = spread - zoomBase;
            if (Math.abs(change) >= ZOOM_TRAVEL) {
                zoomBase += Math.sign(change) * ZOOM_TRAVEL;
                actions.zoom(Math.sign(change));
            }
        }

        if ((pose === 'left' || pose === 'right') && seen === pose && !fired && now - heldSince >= HOLD_TO_NAVIGATE) {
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
            const hand = landmarker.detectForVideo(video, now).landmarks[0];
            const w = video.videoWidth, h = video.videoHeight;
            update(hand && hand.map(q => ({ x: q.x * w, y: q.y * h })), w, h, now);
        };
        loop();
        return stop;
    } catch (error) {
        stop();
        throw error;
    }
}
