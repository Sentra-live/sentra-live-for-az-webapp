/**
 * Accessibility menu: floating button on the left edge of every page.
 *
 *  - page zoom, scrolling and previous / next page buttons
 *  - pointer helper: follows the cursor, outlines the closest link or button,
 *    and suggests the best options when an empty area is clicked
 *  - the button can be dragged to either side, or held to tuck it behind an arrow
 *  - hand gestures through the camera (accessibility-hands.js, loaded on demand)
 *
 * Everything is drawn in a shadow root attached to <html>, outside <body>, so
 * site styles don't affect it and page zoom doesn't move it.
 *
 * /js/ is cached for a year: raise ?v= on the script tags and VERSION below
 * whenever this file or accessibility-hands.js changes.
 */
(function () {
    'use strict';

    if (document.getElementById('sentra-a11y')) return;

    const VERSION = '3';
    const HANDS_URL = new URL('accessibility-hands.js?v=' + VERSION, document.currentScript.src).href;
    const ZOOM_MIN = 0.8, ZOOM_MAX = 2, ZOOM_STEP = 0.1;
    const SCROLL_SPEED = 1800; // px per second at full hand travel
    const SNAP = 90;          // px: how far a hand click reaches for a target
    const INTERACTIVE = 'a[href], button, input:not([type=hidden]), select, textarea, summary, label[for], ' +
        '[role=button], [role=link], [role=tab], [role=menuitem], [onclick], [tabindex]:not([tabindex="-1"])';

    // Storage can be unavailable (private mode, blocked cookies).
    const store = {
        get(area, key) { try { return window[area].getItem(key); } catch (e) { return null; } },
        set(area, key, value) { try { window[area].setItem(key, value); } catch (e) { /* not remembered */ } }
    };

    /* ---------- Gesture drawings ---------- */

    const FOLDED = '<path class="knuckle" d="M29 34v8M35 34v8M40.5 35v7"/>';
    const PALM = '<rect class="skin" x="20" y="32" width="25" height="24" rx="8"/>';
    const FIST = PALM + '<path class="knuckle" d="M26 34v8M32 34v8M38 34v8"/><path class="f" d="M24 47h11"/><path class="knuckle" d="M23 43.7h13"/>';
    const OPEN = PALM + '<path class="f" d="M23 37L20 17M29.5 35L29 11M36 35L37 13M42 37L45 20M24 49L11 36"/>';
    const POINTING = PALM + FOLDED + '<path class="f" d="M24 36V12M24 47h10"/>';
    const TWO = PALM + '<path class="knuckle" d="M35 34v8M40.5 35v7"/><path class="f" d="M24 36L21 13M30.5 36L33 12M24 47h10"/>';
    const THREE = PALM + '<path class="knuckle" d="M40.5 35v7"/><path class="f" d="M24 36L19 15M30 36L30 11M36 36L41 14M24 47h10"/>';
    const THUMB = '<circle class="cue a-hold" pathLength="100" cx="32" cy="34" r="29" transform="rotate(-90 32 34)"/>' +
        '<rect class="skin" x="25" y="24" width="23" height="26" rx="8"/><path class="f" d="M31 27H11"/>' +
        '<path class="knuckle" d="M26 32.5h11M26 38h11M26 43.5h11"/>';

    const GUIDE = [
        ['Move pointer', 'Raise one finger and move it', `<g class="a-roam">${POINTING}</g>`],
        ['Click', 'Close your hand into a fist', `<circle class="cue a-tap" cx="32" cy="40" r="25"/><g class="a-fist">${FIST}</g><g class="a-open">${POINTING}</g>`],
        ['Scroll', 'Two fingers, move hand up or down', `<g class="a-lift">${TWO}</g><path class="cue" d="M57 27V13M52 18l5-5 5 5M57 37v14M52 46l5 5 5-5"/>`],
        ['Zoom', 'Three fingers, move hand up or down', `<g class="a-lift">${THREE}</g><path class="cue" d="M57 12v12M51 18h12M51 46h12"/>`],
        ['Previous page', 'Hold thumb to the left', THUMB],
        ['Next page', 'Hold thumb to the right', `<g transform="matrix(-1 0 0 1 64 0)">${THUMB}</g>`]
    ].map(([name, how, art]) =>
        `<li><svg viewBox="0 0 64 64" aria-hidden="true">${art}</svg><b>${name}</b><span>${how}</span></li>`).join('');

    /* ---------- Markup ---------- */

    const host = document.createElement('div');
    host.id = 'sentra-a11y';
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `
<style>
:host { all: initial; position: fixed; inset: 0; z-index: 2147483000; pointer-events: none;
    --bg: #161618; --fg: #fff; --muted: #b9b9bf; --line: #3a3a40; --soft: #26262a; --accent: #f48120; --edge: 14px; --beside: 78px;
    font: 500 15px/1.4 "Plus Jakarta Sans", system-ui, sans-serif; color: var(--fg); }
:host([data-theme=light]) { --bg: #fff; --fg: #17171a; --muted: #55555c; --line: #d4d4d9; --soft: #f1f1f3; }
@media print { :host { display: none; } }
* { box-sizing: border-box; }
[hidden] { display: none !important; }
button { font: inherit; color: inherit; cursor: pointer; pointer-events: auto; }
button:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
button:disabled { opacity: .45; cursor: default; }
svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; flex: none; }
/* High enough to clear the audio player bar, low enough to clear the hero text. */
.fab { position: absolute; left: var(--edge); bottom: 96px; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; width: 52px; height: 52px; border-radius: 50%;
    border: 2px solid #fff; background: var(--accent); color: #111; display: grid; place-items: center; box-shadow: 0 4px 16px rgba(0,0,0,.35); }
.fab:focus-visible { outline-color: #fff; box-shadow: 0 0 0 7px #111; }
.fab svg { width: 28px; height: 28px; pointer-events: none; }
.fab.held { transform: scale(.8); transition: transform .6s; }
.fab.dragging { cursor: grabbing; box-shadow: 0 10px 28px rgba(0,0,0,.5); }
.tab { position: absolute; left: 0; bottom: 96px; width: 28px; height: 60px; padding: 0; display: grid; place-items: center;
    background: var(--accent); color: #111; border: 2px solid #fff; border-left: 0; border-radius: 0 12px 12px 0; box-shadow: 0 4px 16px rgba(0,0,0,.35); }
.tab:focus-visible { outline-color: #fff; box-shadow: 0 0 0 7px #111; }
:host([data-side=right]) .fab { left: auto; right: var(--edge); }
:host([data-side=right]) .tab { left: auto; right: 0; transform: scaleX(-1); }
:host([data-side=right]) .panel { left: auto; right: var(--beside); }
:host([data-side=right]) .dock { left: auto; right: var(--edge); }
.panel, .menu, .dock { position: absolute; background: var(--bg); border: 1px solid var(--line); border-radius: 14px;
    box-shadow: 0 12px 40px rgba(0,0,0,.4); pointer-events: auto; }
.panel { left: var(--beside); bottom: 12px; width: 320px; max-width: calc(100vw - 90px); height: min(520px, calc(100vh - 24px));
    display: flex; flex-direction: column; padding: 12px 16px 0; }
.tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 4px; margin-top: 6px; background: var(--soft); border-radius: 12px; flex: none; }
.tabs button { min-height: 44px; padding: 4px; background: none; border: 0; border-radius: 9px; font-weight: 600; }
.tabs [aria-selected=true] { background: var(--accent); color: #111; }
.tabs [aria-selected=true]:focus-visible { outline-color: var(--fg); }
.page { flex: 1; min-height: 0; overflow-y: auto; margin: 0 -16px; padding: 4px 16px 16px; }
.page:focus-visible { outline: 3px solid var(--accent); outline-offset: -3px; }
h2, h3, p, ul { margin: 0; padding: 0; }
h2 { font-size: 18px; font-weight: 700; }
h3 { font-size: 14px; font-weight: 600; margin: 16px 0 8px; color: var(--muted); }
.head { display: flex; align-items: center; justify-content: space-between; }
.icon { width: 44px; height: 44px; display: grid; place-items: center; background: none; border: 0; border-radius: 10px; }
.icon:hover, .btn:hover:not(:disabled), .menu button:hover { background: var(--soft); }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.btn { min-height: 44px; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 8px 10px;
    background: none; border: 1px solid var(--line); border-radius: 10px; }
.zoom { display: grid; grid-template-columns: 52px 1fr 52px; gap: 8px; }
.switch { width: 100%; min-height: 44px; display: flex; align-items: center; justify-content: space-between; gap: 12px;
    padding: 0; background: none; border: 0; text-align: left; font-weight: 600; }
.track { width: 44px; height: 26px; border-radius: 13px; background: #77777f; padding: 3px; flex: none; }
.track::after { content: ""; display: block; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: transform .15s; }
[aria-checked=true] .track { background: #ba5a09; }
[aria-checked=true] .track::after { transform: translateX(18px); }
.note { font-size: 13px; color: var(--muted); }
ul { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
li { background: var(--soft); border-radius: 10px; padding: 8px; text-align: center; font-size: 13px; line-height: 1.3; }
li b { display: block; font-weight: 700; font-size: 14px; }
li span { color: var(--muted); }
.guide { display: flex; align-items: center; justify-content: space-between; margin: 8px 0; font-weight: 600; font-size: 14px; }
.guide .btn { padding: 4px 14px; font-size: 13px; }

/* Gesture drawings: one hand made of thick lines, moved by CSS. */
li svg { display: block; width: 84px; height: 84px; margin: 0 auto 4px; overflow: visible; stroke: none; }
.skin { fill: var(--fg); }
.f { stroke: var(--fg); stroke-width: 5.2; }
.knuckle { stroke: var(--soft); stroke-width: 1.4; }
.cue { stroke: var(--accent); stroke-width: 3.5; }
li svg * { animation: 2.4s ease-in-out infinite; }
ul.paused li svg * { animation-play-state: paused; }
li svg .a-lift { animation-name: lift; animation-duration: 3.2s; }
li svg .a-roam { animation-name: roam; animation-duration: 3.2s; }
li svg .a-fist { animation-name: fist; }
li svg .a-open { animation-name: open; }
li svg .a-tap { transform-origin: 32px 40px; animation-name: tap; }
li svg .a-hold { stroke-dasharray: 100; animation-name: hold; animation-timing-function: linear; }
@keyframes lift { 0%, 10%, 100% { transform: translateY(0); } 30%, 45% { transform: translateY(-7px); } 70%, 85% { transform: translateY(8px); } }
@keyframes roam { 0%, 100% { transform: translate(-7px, 3px); } 35% { transform: translate(6px, -4px); } 70% { transform: translate(5px, 4px); } }
@keyframes fist { 0%, 40% { opacity: 1; } 48%, 92% { opacity: 0; } 100% { opacity: 1; } }
@keyframes open { 0%, 40% { opacity: 0; } 48%, 92% { opacity: 1; } 100% { opacity: 0; } }
@keyframes tap { 0% { transform: scale(.75); opacity: 1; } 40%, 92% { transform: scale(1.1); opacity: 0; } 100% { transform: scale(.75); opacity: 0; } }
@keyframes hold { 0% { stroke-dashoffset: 65; } 75%, 100% { stroke-dashoffset: 0; } }
.menu { width: 270px; padding: 8px; }
.menu p { padding: 4px 10px 6px; font-size: 13px; color: var(--muted); }
.menu button { width: 100%; min-height: 44px; padding: 8px 10px; background: none; border: 0; border-radius: 9px; text-align: left; overflow-wrap: anywhere; }
.menu .row { display: flex; border-top: 1px solid var(--line); margin-top: 6px; padding-top: 6px; }
.menu .row button { text-align: center; }
.menu .aim, .panel .aim { box-shadow: inset 0 0 0 2px var(--accent); }
.tabs [aria-selected=true].aim { box-shadow: inset 0 0 0 2px #111; }
.dock { left: var(--edge); bottom: 164px; width: 176px; padding: 8px; }
.dock video { width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: 8px; background: #000; transform: scaleX(-1); display: block; }
.view { position: relative; }
/* The dark gap in the middle of the bar is the resting zone. */
.gauge { position: absolute; right: 8px; top: 8px; bottom: 8px; width: 10px; border-radius: 5px; border: 1px solid #111;
    background: linear-gradient(#fff 44%, #555 44% 56%, #fff 56%); }
.gauge i { position: absolute; left: 50%; width: 20px; height: 20px; margin: -10px 0 0 -10px; border-radius: 50%; background: var(--accent); border: 2px solid #111; }
.dock p { font-size: 13px; padding: 6px 2px; min-height: 48px; }
.dock .btn { width: 100%; }
.ring { position: absolute; left: 0; top: 0; width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%;
    border: 3px solid var(--accent); box-shadow: 0 0 0 2px #111, inset 0 0 0 2px #111; }
.ring.hand { background: rgba(244,129,32,.35); }
.outline { position: absolute; left: 0; top: 0; border: 3px solid var(--accent); border-radius: 8px; box-shadow: 0 0 0 2px #111; }
.toast { position: absolute; left: 50%; bottom: 28px; transform: translateX(-50%); background: #111; color: #fff; border: 1px solid #fff;
    border-radius: 10px; padding: 10px 16px; max-width: 80vw; }
.toast:empty { display: none; }
@media (max-width: 520px) { :host { --edge: 8px; --beside: 62px; } .fab { width: 46px; height: 46px; } .panel { max-width: calc(100vw - 72px); } .dock { width: 140px; } }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
</style>
<div class="outline" hidden></div>
<div class="ring" hidden></div>
<section class="dock" aria-label="Hand gesture camera" hidden>
    <div class="view"><video muted playsinline aria-hidden="true"></video><div class="gauge" hidden><i></i></div></div>
    <p></p>
    <button class="btn" data-do="hands">Turn camera off</button>
</section>
<div class="menu" role="group" aria-label="Suggested options" hidden></div>
<section class="panel" id="panel" role="dialog" aria-labelledby="title" hidden>
    <div class="head"><h2 id="title">Accessibility</h2>
        <button class="icon" data-do="close" aria-label="Close accessibility menu"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="tabs" role="tablist" aria-label="Accessibility options">
        <button role="tab" id="tab-page" aria-controls="page-page">Page</button>
        <button role="tab" id="tab-pointer" aria-controls="page-pointer">Pointer</button>
        <button role="tab" id="tab-gestures" aria-controls="page-gestures">Gestures</button>
    </div>
    <div class="page" role="tabpanel" id="page-page" aria-labelledby="tab-page" tabindex="0">
    <h3>Move around</h3>
    <div class="grid">
        <button class="btn" data-do="back"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>Previous</button>
        <button class="btn" data-do="forward">Next<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
        <button class="btn" data-do="top">Page top</button>
        <button class="btn" data-do="bottom">Page bottom</button>
        <button class="btn" data-do="home">Home</button>
        <button class="btn" data-do="contact">Contact us</button>
    </div>
    <h3>Page size</h3>
    <div class="zoom">
        <button class="btn" data-do="zoomout" aria-label="Make page smaller"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>
        <button class="btn" data-do="zoomreset"></button>
        <button class="btn" data-do="zoomin" aria-label="Make page larger"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button>
    </div>
    <h3>This button</h3>
    <div class="grid">
        <button class="btn" data-do="side">Switch side</button>
        <button class="btn" data-do="hide">Hide</button>
    </div>
    </div>
    <div class="page" role="tabpanel" id="page-pointer" aria-labelledby="tab-pointer" tabindex="0">
        <button class="switch" role="switch" data-do="pointer" aria-checked="false">Pointer helper<span class="track"></span></button>
        <p class="note">Outlines the closest link or button. Click an empty area to see the best options nearby.</p>
    </div>
    <div class="page" role="tabpanel" id="page-gestures" aria-labelledby="tab-gestures" tabindex="0">
        <button class="switch" role="switch" data-do="hands" aria-checked="false">Hand gestures<span class="track"></span></button>
        <p class="note">Uses your camera. Video stays on your device. First use downloads about 20 MB.</p>
        <div class="guide">Gesture guide<button class="btn" data-do="motion"></button></div>
        <ul>${GUIDE}</ul>
    </div>
</section>
<button class="fab" data-do="toggle" aria-label="Accessibility menu" aria-expanded="false" aria-controls="panel" title="Drag to move, hold to hide">
    <svg viewBox="0 0 24 24"><circle cx="12" cy="4" r="1.6"/><path d="M4.5 8.5L12 10l7.5-1.5M12 10v4.5M12 14.5L8.5 21M12 14.5l3.5 6.5"/></svg>
</button>
<button class="tab" data-do="show" aria-label="Show accessibility button" title="Show accessibility button" hidden>
    <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
</button>
<div class="toast" role="status"></div>`;
    document.documentElement.appendChild(host);

    const $ = selector => root.querySelector(selector);
    const panel = $('.panel'), fab = $('.fab'), menu = $('.menu'), dock = $('.dock');
    const ring = $('.ring'), outline = $('.outline'), toast = $('.toast'), dockText = $('.dock p'), gauge = $('.gauge');
    const setSwitch = (name, on) => $('.switch[data-do=' + name + ']').setAttribute('aria-checked', on);

    let toastTimer;
    function say(text) {
        toast.textContent = text;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toast.textContent = ''; }, 3500);
    }

    const syncTheme = () => {
        host.dataset.theme = document.body.classList.contains('lightmode') ? 'light' : 'dark';
    };
    syncTheme();
    document.addEventListener('themeChanged', syncTheme);

    /* ---------- Navigation ---------- */

    // The Navigation API knows whether there is a page to go to; without it, just try.
    const canGo = step => {
        const nav = window.navigation;
        if (nav && 'canGoBack' in nav) return step < 0 ? nav.canGoBack || history.length > 1 : nav.canGoForward;
        return step > 0 || history.length > 1;
    };
    function navigate(step) {
        if (!canGo(step)) return say(step < 0 ? 'There is no previous page' : 'There is no next page');
        say(step < 0 ? 'Previous page' : 'Next page');
        history.go(step);
    }

    const calmScroll = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    const scrollToY = top => window.scrollTo({ top, behavior: calmScroll() });

    let scrollDir = 0, scrollFrame = 0, scrollLast = 0;
    function setScroll(direction) {
        scrollDir = direction;
        if (!direction) {
            cancelAnimationFrame(scrollFrame);
            scrollFrame = 0;
        }
        // Called for every camera frame: keep a running loop, only change its speed.
        if (!direction || scrollFrame) return;
        scrollLast = performance.now();
        scrollFrame = requestAnimationFrame(function step(now) {
            const elapsed = Math.min(64, Math.max(0, now - scrollLast));
            scrollLast = now;
            window.scrollBy({ top: scrollDir * SCROLL_SPEED * elapsed / 1000, behavior: 'instant' });
            scrollFrame = requestAnimationFrame(step);
        });
    }

    /* ---------- Zoom ---------- */

    // CSS zoom enlarges the page but, unlike browser zoom, leaves media queries
    // at the full window width, so wide layouts would run off the right edge.
    // Scaling the breakpoints brings in the tablet and phone layouts instead.
    const originalMedia = new Map();
    function scaleBreakpoints(rules) {
        for (const rule of rules) {
            if (rule.media && /(min|max)-width/.test(rule.media.mediaText)) {
                if (!originalMedia.has(rule)) originalMedia.set(rule, rule.media.mediaText);
                rule.media.mediaText = originalMedia.get(rule)
                    .replace(/((?:min|max)-width:\s*)([\d.]+)(px|r?em)/g, (_, name, size, unit) => name + size * zoom + unit);
            }
            if (rule.cssRules && rule.cssRules.length) scaleBreakpoints(rule.cssRules);
        }
    }
    function reflow() {
        for (const sheet of document.styleSheets) {
            try { scaleBreakpoints(sheet.cssRules); } catch (e) { /* stylesheet from another site */ }
        }
    }

    let zoom = 1;
    function setZoom(value, quiet) {
        const next = Math.round(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, value)) * 10) / 10;
        const changed = next !== zoom;
        if (changed) {
            // Keep the same part of the page in view.
            const place = window.scrollY / zoom;
            zoom = next;
            document.body.style.zoom = zoom === 1 ? '' : zoom;
            reflow();
            window.scrollTo({ top: place * zoom, behavior: 'instant' });
            window.dispatchEvent(new Event('resize')); // carousels and scroll effects re-measure
            store.set('localStorage', 'a11yZoom', zoom);
        }
        const percent = Math.round(zoom * 100) + '%';
        const reset = $('[data-do=zoomreset]');
        reset.textContent = percent;
        reset.setAttribute('aria-label', 'Page size ' + percent + '. Reset to 100%');
        $('[data-do=zoomout]').disabled = zoom <= ZOOM_MIN;
        $('[data-do=zoomin]').disabled = zoom >= ZOOM_MAX;
        if (!quiet) say('Page size ' + percent);
    }

    /* ---------- Finding targets ---------- */

    function labelOf(el) {
        const img = el.querySelector('img[alt]');
        const heading = el.querySelector('h1, h2, h3, h4, h5, h6'); // cards: the title is enough
        const text = el.getAttribute('aria-label') || (heading && heading.innerText) || el.innerText || el.getAttribute('title') ||
            el.getAttribute('placeholder') || (img && img.alt) || '';
        const clean = text.replace(/\s+/g, ' ').trim();
        return clean.length > 60 ? clean.slice(0, 57) + '...' : clean;
    }

    function gap(rect, x, y) {
        return Math.hypot(Math.max(rect.left - x, 0, x - rect.right), Math.max(rect.top - y, 0, y - rect.bottom));
    }

    // False when another element (menu, dialog, sticky header) covers it.
    function reachable(el, rect) {
        const x = (Math.max(rect.left, 0) + Math.min(rect.right, innerWidth)) / 2;
        const y = (Math.max(rect.top, 0) + Math.min(rect.bottom, innerHeight)) / 2;
        const hit = document.elementFromPoint(x, y);
        return !!hit && (hit === host || el.contains(hit) || hit.contains(el));
    }

    /** On-screen links and controls, best first: close to the point, with a lead for main buttons
     *  and page content ahead of the site menu. */
    function bestTargets(x, y, count, reach) {
        const found = [];
        const SITE_MENU = 'header, nav, footer';
        const start = document.elementFromPoint(x, y);
        const inMenu = !!start && !!start.closest(SITE_MENU);
        for (const el of document.querySelectorAll(INTERACTIVE)) {
            const rect = el.getBoundingClientRect();
            if (rect.width < 4 || rect.height < 4 || rect.bottom <= 0 || rect.right <= 0 ||
                rect.top >= innerHeight || rect.left >= innerWidth || el.disabled) continue;
            const away = gap(rect, x, y);
            if (away > reach) continue;
            const main = el.matches('button, [role=button], [class*=btn], [class*=cta]');
            found.push({ el, rect, away, score: away - (main ? 60 : 0) + (!inMenu && el.closest(SITE_MENU) ? 300 : 0) });
        }
        found.sort((a, b) => a.score - b.score);

        const picked = [], seen = new Set();
        for (const item of found) {
            if (picked.length === count) break;
            const label = labelOf(item.el);
            const key = item.el.href || label;
            if (!label || seen.has(key)) continue;
            if (item.el.checkVisibility && !item.el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
            if (!reachable(item.el, item.rect)) continue;
            seen.add(key);
            picked.push({ ...item, label });
        }
        return picked;
    }

    /** The control under a point, in this menu or on the page. */
    function targetAt(x, y) {
        let el = document.elementFromPoint(x, y);
        if (el === host) {
            el = root.elementFromPoint(x, y);
            return { own: true, el: el && el.closest('button') };
        }
        return { own: false, el: el && el.closest(INTERACTIVE) };
    }

    function activate(el) {
        if (el.matches('select, textarea, input:not([type=button], [type=submit], [type=reset], [type=checkbox], [type=radio], [type=file])')) {
            el.focus();
            return;
        }
        // Browsers block new tabs that don't come from a real click, so a hand
        // click on such a link opens it in this tab.
        const active = navigator.userActivation && navigator.userActivation.isActive;
        if (el.matches('a[target=_blank]') && /^https?:/.test(el.href) && !active) {
            location.href = el.href;
            return;
        }
        el.focus({ preventScroll: true });
        el.click();
    }

    /* ---------- Pointer helper ---------- */

    let pointerOn = false, aimed = null, trackTimer = 0, lastX = 0, lastY = 0, handPointer = false;

    function setAim(el, own) {
        if (aimed) aimed.classList.remove('aim');
        aimed = own && el && !el.classList.contains('fab') ? el : null;
        if (aimed) aimed.classList.add('aim');
        outline.hidden = !el || own;
        if (el && !own) {
            const r = el.getBoundingClientRect();
            outline.style.cssText = `transform:translate(${r.left - 5}px,${r.top - 5}px);width:${r.width + 10}px;height:${r.height + 10}px`;
        }
    }

    function aim() {
        trackTimer = 0;
        if (ring.hidden) return;
        const at = targetAt(lastX, lastY);
        const near = !at.el && !at.own && bestTargets(lastX, lastY, 1, SNAP)[0];
        setAim(at.el || (near && near.el), at.own);
    }

    function track(x, y, hand) {
        lastX = x; lastY = y;
        handPointer = hand;
        ring.hidden = false;
        ring.classList.toggle('hand', hand);
        ring.style.transform = `translate(${x}px,${y}px)`;
        if (!trackTimer) trackTimer = setTimeout(aim, 80);
    }

    function hidePointer() {
        ring.hidden = true;
        setAim(null);
    }

    function setPointer(on) {
        pointerOn = on;
        setSwitch('pointer', on);
        store.set('localStorage', 'a11yPointer', on ? '1' : '');
        if (!on) { closeMenu(); hidePointer(); }
    }

    function closeMenu() {
        if (menu.contains(root.activeElement)) root.activeElement.blur();
        menu.hidden = true;
        menu.replaceChildren();
    }

    function openMenu(x, y, focus) {
        const options = bestTargets(x, y, 4, Infinity);
        const add = (parent, text, run) => {
            const button = document.createElement('button');
            button.textContent = text;
            button.addEventListener('click', () => { closeMenu(); run(); });
            parent.append(button);
        };
        const title = document.createElement('p');
        title.textContent = options.length ? 'Best options near here' : 'Nothing to click nearby';
        const row = document.createElement('div');
        row.className = 'row';
        menu.replaceChildren(title);
        options.forEach(option => add(menu, option.label, () => activate(option.el)));
        add(row, 'Previous', () => navigate(-1));
        add(row, 'Next', () => navigate(1));
        add(row, 'Close', () => {});
        menu.append(row);

        menu.hidden = false;
        menu.style.left = Math.max(8, Math.min(x + 12, innerWidth - menu.offsetWidth - 8)) + 'px';
        menu.style.top = Math.max(8, Math.min(y + 12, innerHeight - menu.offsetHeight - 8)) + 'px';
        if (focus) menu.querySelector('button').focus({ preventScroll: true });
    }

    document.addEventListener('pointermove', e => {
        if (pointerOn && e.pointerType === 'mouse') track(e.clientX, e.clientY, false);
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => { if (!handPointer) hidePointer(); });
    addEventListener('scroll', () => {
        closeMenu();
        if (!ring.hidden && !trackTimer) trackTimer = setTimeout(aim, 80);
    }, { passive: true });

    document.addEventListener('click', e => {
        if (e.composedPath().includes(host)) return;
        if (!menu.hidden) return closeMenu();
        if (!pointerOn || !e.isTrusted || e.defaultPrevented) return;
        // Leave anything that already reacts to clicks, and text selection, alone.
        if (e.target.closest(INTERACTIVE + ', video, audio, iframe') || getComputedStyle(e.target).cursor === 'pointer') return;
        if (String(getSelection())) return;
        openMenu(e.clientX, e.clientY, true);
    });

    /* ---------- Hand gestures ---------- */

    const HINTS = {
        none: 'Show one hand to the camera',
        point: 'Moving pointer. Make a fist to click.',
        palm: 'Moving pointer. Make a fist to click.',
        scroll: 'Scroll: raise or lower your hand',
        zoom: 'Zoom: raise your hand for larger, lower it for smaller',
        fist: 'Raise one finger to move the pointer',
        left: 'Hold for previous page',
        right: 'Hold for next page'
    };

    let handsOn = false, handsRun = null;

    const handActions = {
        scroll: setScroll,
        zoom: step => setZoom(zoom + step * ZOOM_STEP),
        navigate,
        pose(pose) {
            dockText.textContent = HINTS[pose];
            if (!['point', 'palm', 'fist'].includes(pose) && handPointer) hidePointer();
        },
        // Shows how far the hand is from its resting height while scrolling or zooming.
        level(value) {
            gauge.hidden = value === null;
            if (value !== null) gauge.firstElementChild.style.top = 50 - value * 42 + '%';
        },
        move: (x, y) => track(x * innerWidth, y * innerHeight, true),
        click(x, y) {
            x *= innerWidth; y *= innerHeight;
            const at = targetAt(x, y);
            if (at.el) {
                if (!at.own) closeMenu();
                return activate(at.el);
            }
            if (at.own) return;
            const near = bestTargets(x, y, 1, SNAP)[0];
            closeMenu();
            if (near) activate(near.el);
            else openMenu(x, y, false);
        },
        lost() { setHands(false); say('The camera was disconnected'); }
    };

    function cameraProblem(error) {
        const policy = document.permissionsPolicy || document.featurePolicy;
        if (policy && !policy.allowsFeature('camera')) return 'The camera is blocked by this website\'s settings';
        switch (error.name) {
            case 'NotAllowedError': return 'Camera access is blocked. Allow it in your browser\'s site settings, then try again.';
            case 'NotFoundError': return 'No camera was found';
            case 'NotReadableError': return 'The camera is in use by another app';
            default: return 'Hand gestures could not start. Check your connection and try again.';
        }
    }

    function stopHands() {
        if (handsRun) handsRun.abort();
        handsRun = null;
        dock.hidden = true;
        gauge.hidden = true;
        if (handPointer) hidePointer();
        handPointer = false;
    }

    async function startHands() {
        if (handsRun) return;
        const run = handsRun = new AbortController();
        dock.hidden = false;
        dockText.textContent = 'Starting camera...';
        try {
            if (!navigator.mediaDevices) throw new DOMException('Needs https', 'NotSupportedError');
            const hands = await import(HANDS_URL);
            await hands.startHands($('video'), handActions, run.signal);
            dockText.textContent = HINTS.none;
        } catch (error) {
            if (run.signal.aborted) return; // turned off while starting
            console.warn('Hand gestures:', error);
            setHands(false);
            say(cameraProblem(error));
        }
    }

    function setHands(on) {
        handsOn = on;
        setSwitch('hands', on);
        // Per tab, so gestures carry on across pages but not into the next visit.
        store.set('sessionStorage', 'a11yHands', on ? '1' : '');
        if (on) startHands(); else stopHands();
    }

    // Never keep the camera running in a hidden tab.
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopHands();
        else if (handsOn) startHands();
    });
    addEventListener('pagehide', stopHands);
    addEventListener('pageshow', e => { if (e.persisted && handsOn && !document.hidden) startHands(); });

    /* ---------- Menu ---------- */

    function togglePanel(open) {
        const hadFocus = panel.contains(root.activeElement);
        panel.hidden = !open;
        fab.setAttribute('aria-expanded', open);
        if (open) {
            closeMenu();
            $('[data-do=back]').disabled = !canGo(-1);
            $('[data-do=forward]').disabled = !canGo(1);
            $('[data-do=close]').focus({ preventScroll: true });
        } else if (hadFocus) fab.focus({ preventScroll: true });
    }

    const tabs = [...root.querySelectorAll('[role=tab]')];
    function selectTab(chosen) {
        for (const tab of tabs) {
            const on = tab === chosen;
            tab.setAttribute('aria-selected', on);
            tab.tabIndex = on ? 0 : -1; // arrow keys move between tabs
            $('#' + tab.getAttribute('aria-controls')).hidden = !on;
        }
    }
    selectTab(tabs[0]);
    $('.tabs').addEventListener('click', e => {
        const tab = e.target.closest('[role=tab]');
        if (tab) selectTab(tab);
    });
    $('.tabs').addEventListener('keydown', e => {
        const at = tabs.indexOf(root.activeElement);
        const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        const tab = tabs[(to + tabs.length) % tabs.length];
        selectTab(tab);
        tab.focus();
    });

    let motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    function setMotion(on) {
        motion = on;
        $('ul').classList.toggle('paused', !on);
        const button = $('[data-do=motion]');
        button.textContent = on ? 'Pause' : 'Play';
        button.setAttribute('aria-label', (on ? 'Pause' : 'Play') + ' gesture animations');
    }
    setMotion(motion);

    /* ---------- Moving and hiding the button ---------- */

    const HOLD_TO_HIDE = 700; // ms
    const tab = $('.tab');
    let bottom = parseFloat(store.get('localStorage', 'a11yBottom')) || 96;

    function place() {
        // On the right, stay above the chat button in the corner.
        const lowest = host.dataset.side === 'right' ? 96 : 12;
        const at = Math.max(lowest, Math.min(bottom, innerHeight - 72));
        fab.style.left = fab.style.right = '';
        fab.style.bottom = tab.style.bottom = at + 'px';
        // The camera preview goes above the button, or below it when there's no room.
        const DOCK = 240;
        dock.style.bottom = (at + 68 + DOCK < innerHeight ? at + 68 : Math.max(12, at - DOCK - 8)) + 'px';
    }
    function setSide(side) {
        host.dataset.side = side;
        store.set('localStorage', 'a11ySide', side);
        place();
    }
    function setHidden(hidden, focus) {
        fab.hidden = hidden;
        tab.hidden = !hidden;
        store.set('localStorage', 'a11yHidden', hidden ? '1' : '');
        if (hidden) togglePanel(false);
        if (focus) (hidden ? tab : fab).focus({ preventScroll: true });
    }

    let press = null, swallowClick = false;
    function endPress() {
        if (press) clearTimeout(press.timer);
        press = null;
        fab.classList.remove('held', 'dragging');
    }
    fab.addEventListener('pointerdown', e => {
        if (e.button || press) return;
        const box = fab.getBoundingClientRect();
        press = { id: e.pointerId, x: e.clientX, y: e.clientY, left: box.left, bottom: innerHeight - box.bottom, size: box.width, moved: false };
        fab.setPointerCapture(e.pointerId);
        fab.classList.add('held');
        const held = press;
        press.timer = setTimeout(() => {
            // Browsers deliver movement once per frame, so on a busy page a drag
            // can arrive late. Let two frames pass before calling this a hold.
            requestAnimationFrame(() => requestAnimationFrame(() => {
                if (press !== held || held.moved) return;
                endPress();
                swallowClick = true;
                setHidden(true);
                say('Button hidden. Press the arrow at the edge to bring it back.');
            }));
        }, HOLD_TO_HIDE);
    });
    fab.addEventListener('pointermove', e => {
        if (!press || e.pointerId !== press.id) return;
        const dx = e.clientX - press.x, dy = e.clientY - press.y;
        if (!press.moved) {
            if (Math.hypot(dx, dy) < 8) return; // a shaky hand is not a drag
            press.moved = true;
            clearTimeout(press.timer);
            fab.classList.remove('held');
            fab.classList.add('dragging');
            togglePanel(false);
        }
        fab.style.right = 'auto';
        fab.style.left = Math.max(4, Math.min(press.left + dx, innerWidth - press.size - 4)) + 'px';
        fab.style.bottom = Math.max(4, Math.min(press.bottom - dy, innerHeight - press.size - 4)) + 'px';
    });
    fab.addEventListener('pointerup', () => {
        if (press && press.moved) {
            swallowClick = true;
            const box = fab.getBoundingClientRect();
            bottom = innerHeight - box.bottom;
            store.set('localStorage', 'a11yBottom', Math.round(bottom));
            setSide(box.left + box.width / 2 < innerWidth / 2 ? 'left' : 'right');
        }
        endPress();
    });
    fab.addEventListener('pointercancel', () => { endPress(); place(); });
    fab.addEventListener('contextmenu', e => { if (press) e.preventDefault(); }); // long press on touch screens
    // The click that follows a drag or hold must not open the menu.
    addEventListener('pointerup', () => setTimeout(() => { swallowClick = false; }), true);
    addEventListener('resize', place);

    const commands = {
        side: () => setSide(host.dataset.side === 'right' ? 'left' : 'right'),
        hide: () => { setHidden(true, true); say('Button hidden. Press the arrow at the edge to bring it back.'); },
        show: () => setHidden(false, true),
        motion: () => setMotion(!motion),
        toggle: () => togglePanel(panel.hidden),
        close: () => togglePanel(false),
        back: () => navigate(-1),
        forward: () => navigate(1),
        top: () => scrollToY(0),
        bottom: () => scrollToY(document.documentElement.scrollHeight),
        home: () => { location.href = new URL('../index.html', HANDS_URL).href; },
        contact: () => { location.href = new URL('../contact.html', HANDS_URL).href; },
        zoomin: () => setZoom(zoom + ZOOM_STEP),
        zoomout: () => setZoom(zoom - ZOOM_STEP),
        zoomreset: () => setZoom(1),
        pointer: () => setPointer(!pointerOn),
        hands: () => setHands(!handsOn)
    };
    root.addEventListener('click', e => {
        const button = e.target.closest('[data-do]');
        if (swallowClick && e.isTrusted) return;
        if (button) commands[button.dataset.do]();
    });
    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        if (!menu.hidden) closeMenu();
        else if (!panel.hidden) togglePanel(false);
    });

    /* ---------- Restore choices from earlier pages ---------- */

    setSide(store.get('localStorage', 'a11ySide') === 'right' ? 'right' : 'left');
    if (store.get('localStorage', 'a11yHidden')) setHidden(true);
    setZoom(parseFloat(store.get('localStorage', 'a11yZoom')) || 1, true);
    if (store.get('localStorage', 'a11yPointer')) setPointer(true);
    if (store.get('sessionStorage', 'a11yHands') && navigator.permissions) {
        // Only resume when that won't bring up a permission prompt on page load.
        navigator.permissions.query({ name: 'camera' })
            .then(p => { if (p.state === 'granted' && !document.hidden) setHands(true); })
            .catch(() => { /* browser can't tell: visitor turns it on again */ });
    }
})();
