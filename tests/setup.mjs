// Fake Home Assistant page for the tests (jsdom), a fixed clock and a tiny test runner.
process.env.TZ = 'UTC';
import {JSDOM} from 'jsdom';

// "now" for every test: Wednesday, 17 March 2027, 10:00 UTC; move it with at()
export const NOW = Date.UTC(2027, 2, 17, 10, 0, 0);
let now = NOW;
const D = Date;
globalThis.Date = class extends D { constructor(...a) { super(...(a.length ? a : [now])); } static now() { return now; } };
export const at = t => { now = t; };

const w = new JSDOM('<!doctype html><html><body></body></html>', {url: 'http://ha.test/lovelace/home', pretendToBeVisual: true}).window;
Object.assign(globalThis, {window: w, document: w.document, HTMLElement: w.HTMLElement, customElements: w.customElements, CustomEvent: w.CustomEvent});
Object.defineProperty(globalThis, 'navigator', {configurable: true, value: {language: 'en'}});
console.info = () => {};

export const iso = (minutesAgo = 0) => new D(now - minutesAgo * 6e4).toISOString();
// states: {id: state | [state, attributes, minutes since the last change]}; ws: answers to requests, push: to subscriptions
export function hassOf(states = {}, {lang = 'en', entities = {}, devices = {}, areas = {}, ws = {}, push = {}, locale = {}, zone = 'UTC'} = {}) {
  const S = {}, calls = [], subs = {};
  for (const [id, v] of Object.entries(states)) { const [state, attributes = {}, ago = 5] = Array.isArray(v) ? v : [v];
    S[id] = {entity_id: id, state: String(state), last_changed: iso(ago), attributes}; }
  return {states: S, entities, devices, areas, calls, subs, language: lang, user: {id: 'u1', name: 'Alex Example'}, config: {time_zone: zone},
    locale: {language: lang, number_format: 'language', time_format: '24', ...locale}, formatEntityState: s => s.state,
    callWS: async m => { calls.push(m); if (!(m.type in ws)) throw new Error('unknown'); return typeof ws[m.type] === 'function' ? ws[m.type](m) : ws[m.type]; },
    connection: {connected: true, addEventListener() {}, subscribeEvents: async (cb, ev) => { subs[ev] = cb; return () => {}; },
      subscribeMessage: async (cb, m) => { const k = m.forecast_type || m.type; calls.push(m); subs[k] = cb; if (!(k in push)) throw new Error('refused'); cb(push[k]); return () => { calls.push({off: k}); }; }}};
}
export const T = {};
export function card(config, hass) {
  T.X.SRC.clear(); T.X.IX.t = 0;
  document.body.replaceChildren();
  const c = document.createElement('status-chips-card');
  c.setConfig(config); document.body.append(c); c.hass = hass;
  return c;
}
export const change = (h, id, state, attributes) => ({...h, states: {...h.states, [id]: {...h.states[id], state: String(state), last_changed: iso(), ...(attributes ? {attributes} : {})}}});
export const $ = (c, sel) => c.shadowRoot.querySelector(sel), $$ = (c, sel) => [...c.shadowRoot.querySelectorAll(sel)];
export const text = e => e?.textContent.replace(/\s+/g, ' ').trim();
export const chips = (c, row) => $$(c, `${row ? `[data-row=${row}] ` : ''}.c`).map(text);
// the first chip of a card with one entry: [row, colour, text]
export const one = (chip, states, opt) => { const c = card({chips: [chip]}, hassOf(states, opt)); return first(c); };
export const first = c => { const e = $(c, '.c'); return e ? [e.parentNode.dataset.row, e.className.replace(/^c ?| ?pg$/g, ''), text(e)].join('|') : null; };
export const sleep = (ms = 5) => new Promise(r => setTimeout(r, ms));
export const throws = f => { try { f(); return null; } catch (e) { return e.message; } };
export const tapped = (c, el = $(c, '.c')) => { let got = null; const L = ['hass-more-info', 'hass-action', 'hass-show-notifications'], f = e => { got = [e.type, e.detail?.entityId ?? e.detail?.config?.tap_action]; };
  L.forEach(t => c.addEventListener(t, f)); el.dispatchEvent(new w.MouseEvent('click', {bubbles: true, composed: true})); L.forEach(t => c.removeEventListener(t, f)); return got; };

let failed = 0, passed = 0;
export function ok(cond, name, detail) {
  if (cond) { passed++; console.log('PASS ' + name); return; }
  failed++; process.exitCode = 1;
  console.log('FAIL ' + name + (detail === undefined ? '' : '\n     ' + JSON.stringify(detail)));
}
export const eq = (a, b, name) => ok(JSON.stringify(a) === JSON.stringify(b), name, {got: a, want: b});
export function done(file) { console.log(`${file}: ${passed} passed, ${failed} failed`); process.exit(); }
export const load = async () => { await import(new URL('../status-chips-card.js', import.meta.url)); T.X = w.StatusChipsCard; };
