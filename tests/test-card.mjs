// The card itself: rows, redraws, taps, config errors, your own chips (entity, group, job ...) and chip types of other files
import fs from 'fs';
import {hassOf, card, change, $, $$, text, chips, one, first, sleep, throws, tapped, ok, eq, done, load, T, NOW, at, iso} from './setup.mjs';
window.statusChips = [{type: 'early', chips: ctx => [{section: 'today', text: ctx.state('sensor.a')?.state, detail: ctx.time(ctx.now)}]}];
await load();
eq(T.X.VERSION, JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url))).version, 'one version number everywhere');
ok(fs.readFileSync(new URL('../status-chips-card.js', import.meta.url), 'utf8').startsWith(`/*! Status Chips Card ${T.X.VERSION} |`), 'and in the file header');
eq(Object.keys(T.X.TEXT.de), Object.keys(T.X.TEXT.en), 'every text in both languages');

// rows
let h = hassOf({'person.alex': ['home', {friendly_name: 'Alex Example'}], 'binary_sensor.leak': ['on', {friendly_name: 'Leak'}]});
let c = card({chips: [{type: 'person', entity: 'person.alex'}, {entity: 'binary_sensor.leak', state: 'on', color: 'error'}]}, h);
eq($$(c, '.rw').map(r => r.dataset.row), ['status', 'attention'], 'a row without chips is left out');
eq(chips(c), ['Alex Home', 'Leak'], 'person and entity');
c.hass = change(h, 'binary_sensor.leak', 'off');
eq(text($(c, '[data-row=attention]')), 'All quiet', 'nothing needs attention: All quiet');
c = card({chips: [{type: 'person', entity: 'person.alex'}], quiet_text: false}, h); eq($$(c, '.rw').length, 1, 'quiet_text: false leaves the row out');
c = card({chips: [], quiet_text: 'Fine'}, h); eq(text($(c, '.calm')), 'Fine', 'own quiet text');
c = card({rows: 1, chips: [{type: 'person', entity: 'person.alex'}, {entity: 'binary_sensor.leak', state: 'on'}]}, h); eq(chips(c, 'all'), ['Leak', 'Alex Home'], 'rows: 1 puts all in one row, urgent first');

// redraws
h = hassOf({'sensor.a': '1', 'sensor.b': '1'}); c = card({chips: [{entity: 'sensor.a', text: 'A {state}'}]}, h);
let draws = 0; const render = c._render; c._render = function () { draws++; return render.call(this); };
const icon = $(c, 'ha-icon'); h = change(h, 'sensor.b', '2'); c.hass = h; eq(draws, 0, 'an unrelated state change does not redraw');
h = change(h, 'sensor.a', '2'); c.hass = h; ok(draws === 1 && first(c) === 'attention||A 2' && $(c, 'ha-icon') === icon, 'a state on show redraws, in place');

// taps
eq(tapped(c), ['hass-more-info', 'sensor.a'], 'a tap opens the entity');
c = card({chips: [{entity: 'sensor.a', tap_action: {action: 'navigate', navigation_path: '#x'}}]}, h); eq(tapped(c), ['hass-action', {action: 'navigate', navigation_path: '#x'}], 'own tap action goes to Home Assistant');
c = card({chips: [{entity: 'sensor.a', tap_action: {action: 'none'}}]}, h); ok(tapped(c) === null && !$(c, '[role=button]'), 'action none: not clickable');
c = card({chips: [{entity: 'sensor.a', tap_action: {action: 'perform-action', perform_action: 'x.y', confirmation: {text: 'Clear {state}?'}}}]}, h); eq(tapped(c)[1].confirmation.text, 'Clear 2?', 'the question can name the state');
{ let got = 0; c.addEventListener('hass-action', () => got++); $(c, '.c').dispatchEvent(new window.KeyboardEvent('keydown', {key: 'Enter', bubbles: true, composed: true})); eq(got, 1, 'Enter works like a tap'); }

// entity
eq(one({entity: 'sensor.t', above: 25, color: 'warning', name: 'Attic', detail: '{state} · {sensor.o:unit} · {sensor.when|time}'}, {'sensor.t': 26, 'sensor.o': ['1', {unit: 'x'}], 'sensor.when': '2027-03-17T15:30:00Z'}), 'attention|warning|Attic 26 · x · 15:30', 'above, placeholders');
eq(one({entity: 'sensor.t', above: 25}, {'sensor.t': 25}), null, 'not above: no chip');
eq(one({entity: 'sensor.t', above: 25}, {'sensor.t': 'unavailable'}), null, 'unavailable is no number');
eq(one({entity: 'sensor.t'}, {'sensor.t': 'unavailable'}), null, 'without a condition: only while available');
eq(one({entity: 'input_text.x', state_not: ['', 'unknown'], name: 'Text', detail: '{state}'}, {'input_text.x': '<b>&'}), 'attention||Text <b>&', 'texts are escaped');
const vis = v => one({entity: 'sensor.t', visibility: v}, {'sensor.t': 5, 'sensor.u': 'on'});
ok(vis([{condition: 'state', entity: 'sensor.u', state: 'on'}, {condition: 'numeric_state', entity: 'sensor.t', below: 6}]), 'visibility: all conditions hold');
ok(!vis([{condition: 'not', conditions: [{entity: 'sensor.u', state: 'on'}]}]) && vis([{condition: 'or', conditions: [{entity: 'sensor.u', state: 'off'}, {entity: 'sensor.t', state: '5'}]}]), 'not, or, and a condition without "condition"');
ok(vis([{condition: 'user', users: ['u1']}]) && !vis([{condition: 'user', users: ['u2']}]), 'user');

// group
const AP = {'sensor.ap1': ['connected', {friendly_name: 'AP 1'}], 'sensor.ap2': ['disconnected', {friendly_name: 'AP 2'}], 'sensor.ap3': ['unavailable', {friendly_name: 'AP 3'}]};
const G = {type: 'group', entities: Object.keys(AP), state_not: 'connected', color: 'error', text: '{name} offline', detail: '{more}'};
eq(one(G, AP), 'attention|error|AP 2 offline +1', 'group: the first and how many more');
eq(one({...G, entities: ['sensor.ap1', 'sensor.nope']}, AP), null, 'group: none matches, a missing entity is ignored');
eq(one({type: 'group', state: 'on', text: '{n} bays', text_one: '1 bay', detail: '{names}', detail_one: 'only', entities: ['binary_sensor.a', {entity: 'binary_sensor.b', name: 'B'}]}, {'binary_sensor.a': ['on', {friendly_name: 'A'}], 'binary_sensor.b': 'on'}), 'attention||2 bays A · B', 'group: number and names');
eq(one({type: 'group', state: 'on', text: '{n} bays', text_one: '1 bay', detail: '{names}', entities: ['binary_sensor.a']}, {'binary_sensor.a': ['on', {friendly_name: 'A'}]}), 'attention||1 bay A', 'group: singular');
eq(one({type: 'group', text: 'Robot', detail: '{names}', color: 'warning', entities: [{entity: 'sensor.e', state_not: 'none', name: '{state}', color: 'error'}, {entity: 'binary_sensor.t', state: 'on', name: 'Tank empty'}]}, {'sensor.e': 'stuck', 'binary_sensor.t': 'on'}), 'attention|error|Robot stuck · Tank empty', 'group: own condition, name and colour per entity, the worst colour wins');

// job
const J = {type: 'job', entity: 'switch.washer', name: 'Washer', progress: 'sensor.p', end: 'sensor.end'};
eq(one(J, {'switch.washer': 'on', 'sensor.p': 42.4, 'sensor.end': '2027-03-17T11:10:00Z'}), 'status|info|Washer 42 % until 11:10', 'job: progress and end');
eq($(card({chips: [J]}, hassOf({'switch.washer': 'on', 'sensor.p': 42.4})), '.c').getAttribute('style'), '--pg:42.4%', 'job: the fill shows the progress');
eq(one(J, {'switch.washer': 'off', 'sensor.p': 42}), null, 'job: off');
eq(one({...J, remaining: 'sensor.r'}, {'switch.washer': 'on', 'sensor.p': 5, 'sensor.end': '2027-03-17T09:00:00Z', 'sensor.r': ['30', {unit_of_measurement: 'min'}]}), 'status|info|Washer 5 % until 10:30', 'job: an end in the past gives way to the remaining time');

// person, lock, unread, waste
eq(one({type: 'person', entity: 'person.a'}, {'person.a': ['not_home', {friendly_name: 'Alex Example'}]}), 'status||Alex Away', 'person away');
eq(one({type: 'person', entity: 'person.a'}, {'person.a': ['unknown', {friendly_name: 'Alex Example'}]}), 'status||Alex Location unknown', 'person without a position');
const L = {type: 'lock', entity: 'lock.f', door: 'binary_sensor.f', name: 'Front door'}, lock = (s, d = 'off', o) => one(L, {'lock.f': s, 'binary_sensor.f': d}, o);
eq([lock('locked'), lock('unlocked'), lock('locked', 'on'), lock('unavailable'), lock('jammed')], ['status|success|Front door locked', 'attention|warning|Front door not locked', 'attention|error|Front door open', 'attention|warning|Front door: lock unavailable', 'attention|error|Front door jammed'], 'lock: status only while all is well');
eq(one({type: 'unread', entity: 'sensor.u', total: 'sensor.n'}, {'sensor.u': 2, 'sensor.n': 1500}), 'status|info|2 unread of 1,500', 'unread mail');
eq([one({type: 'unread', entity: 'sensor.u'}, {'sensor.u': 0}), one({type: 'unread', entity: 'sensor.u', total: 'sensor.n'}, {'sensor.u': 0, 'sensor.n': 7})], [null, 'status||Inbox 7'], 'nothing unread');
const W = {type: 'waste', entities: [{entity: 'sensor.a', name: 'Paper'}, {entity: 'sensor.b', name: 'Glass'}]}, waste = (a, b) => one(W, {'sensor.a': a, 'sensor.b': b});
eq([waste(1, 1), waste(0, 3), waste(4, 9)], ['today|warning|Paper + Glass tomorrow', 'today|error|Paper today', 'status||Paper in 4 days'], 'waste: days until the pickup');
eq([waste('2027-03-18', '2027-03-20'), waste('2027-03-16', '2027-03-20'), waste('unknown', '2027-03-17T06:00:00+00:00')], ['today|warning|Paper tomorrow', 'status||Glass in 3 days', 'today|error|Glass today'], 'waste: dates, past ones ignored');

// charging, vacuum
const M = {type: 'charging', level: 'sensor.l', state: 'sensor.s', charger: 'sensor.c', name: 'Phone'};
const charge = async (l, s, plug, seen = [l - 1, l]) => { const k = card({chips: [M]}, hassOf({'sensor.l': l, 'sensor.s': s, 'sensor.c': plug}, {ws: {'history/history_during_period': {'sensor.l': seen.map(v => ({s: String(v)}))}}})); await sleep(); return first(k); };
eq([await charge(8, 'discharging', 'none'), await charge(15, 'discharging', 'none'), await charge(80, 'discharging', 'none')], ['attention|error|Phone battery 8 %', 'attention|warning|Phone battery 15 %', null], 'low and off the charger');
eq([await charge(8, 'charging', 'ac'), await charge(80, 'charging', 'wireless')], ['status|info|Phone charging 8 %', 'status|info|Phone charging 80 %'], 'on the charger: information at any level');
eq([await charge(100, 'full', 'ac', [100]), await charge(80, 'not_charging', 'ac')], ['status|success|Phone charged 100 %', 'status|info|Phone charging paused 80 %'], 'full, paused');
eq(await charge(72, 'charging', 'ac', [72, 'unavailable', 72]), null, 'a device stuck on "charging" shows nothing');
const V = {type: 'vacuum', entity: 'vacuum.r', name: 'Robot', progress: 'sensor.p', room: 'sensor.r', status: 'sensor.s', status_text: {mop: 'washes the mop'}};
const vac = (s, p, r, st = 'x') => one(V, {'vacuum.r': s, 'sensor.p': p, 'sensor.r': r, 'sensor.s': st});
eq([vac('cleaning', 40, 'Kitchen'), vac('cleaning', 0, 'unknown'), vac('docked', 60, 'Kitchen', 'mop'), vac('returning', 0, 'Kitchen'), vac('docked', 0, 'Kitchen')],
  ['status|info|Robot is cleaning 40 % Kitchen', 'status|info|Robot is cleaning', 'status|info|Robot washes the mop 60 %', 'status|info|Robot is returning', null], 'vacuum');

// time and weather beside the chips
c = card({clock: true, weather: 'weather.h', moon: 'sensor.m', chips: []}, hassOf({'weather.h': ['sunny', {temperature: 12.34, humidity: 50, wind_speed: 9}], 'sun.sun': ['x', {next_rising: '2027-03-18T06:20:00Z', next_setting: '2027-03-17T18:10:00Z'}], 'sensor.m': 'full_moon'}));
eq([text($(c, '.clk')), text($(c, '.wx'))], ['10:00Wednesday, March 17Good morning, Alex', '12.3°sunny · 50 % · 9 km/h06:2018:10full_moon'], 'clock and weather');
ok($(c, 'ha-icon[icon="mdi:moon-full"]') && tapped(c, $(c, '.wx'))[1] === 'weather.h', 'moon icon, a tap opens the weather');
at(Date.UTC(2027, 2, 17, 23, 30));
c = card({clock: true, greeting: 'Sam', chips: []}, hassOf({}, {lang: 'de', locale: {time_zone: 'server'}, zone: 'Asia/Tokyo'})); eq(text($(c, '.clk')), '08:30Donnerstag, 18. MärzGuten Morgen, Sam', "the server's time zone, German");
at(NOW);

// chip types of other files
c = card({chips: [{type: 'custom:early'}, {type: 'custom:late', x: 7}]}, hassOf({'sensor.a': 'E'}));
eq(chips(c), ['E 10:00'], 'registered before the card was loaded; an unknown one shows nothing');
window.statusChips.push({type: 'late', chips: ({config}) => ({text: `late ${config.x}`, color: 'info', progress: 200})}); await sleep();
eq(chips(c), ['E 10:00', 'late 7'], 'registered later: shown at once');
c.hass = change(c.hass, 'sensor.a', 'F'); eq(chips(c)[0], 'F 10:00', 'what a chip reads through state() redraws it');
const err = console.error; let said = 0; console.error = () => said++;
window.statusChips.push({type: 'late', chips() { throw new Error('x'); }}); await sleep(); c.update(); await sleep(); eq([chips(c), said], [['F 10:00'], 1], 'an error drops only that chip and is told once'); console.error = err;

// config errors
const bad = chips => throws(() => document.createElement('status-chips-card').setConfig({chips}));
ok(/list/.test(bad('x')) && /unknown type "nope"/.test(bad(['nope'])) && /chip 2 \(person\) needs "entity"/.test(bad(['updates', 'person'])) && /section/.test(bad([{type: 'updates', section: 'x'}]))
  && /condition "sun"/.test(bad([{entity: 'a.b', visibility: ['sun']}])) && /must be a list/.test(bad([{type: 'group', entities: 'a.b'}])), 'config errors name the chip', bad(['nope']));

// conditions this card does not know itself (template, sun, or with `entity_id`): a hidden conditional card of Home Assistant judges them
const asked = [];
customElements.define('hui-conditional-card', class extends HTMLElement {});
window.loadCardHelpers = async () => ({createCardElement: cfg => { const e = document.createElement('hui-conditional-card'); e.cfg = cfg; e.show = on => { e.hidden = !on; e.dispatchEvent(new CustomEvent('card-visibility-changed', {bubbles: true})); }; asked.push(e); return e; }});
const template = {condition: 'template', value_template: '{{ true }}'};
h = hassOf({'sensor.a': ['1', {friendly_name: 'A'}], 'sensor.b': ['1', {friendly_name: 'B'}]});
c = card({chips: [{entity: 'sensor.a', visibility: [template]}, {entity: 'sensor.b', visibility: [template, {condition: 'state', entity: 'sensor.a', state: '1'}]}]}, h); await sleep();
eq([asked.length, asked[0]?.cfg.conditions, asked[0]?.hass === h, chips(c)], [1, [template], true, []], 'asked once for the same condition; hidden until it holds');
asked[0].show(true); await sleep(); eq(chips(c).length, 2, 'shown when it holds');
const h3 = c.hass = change(h, 'sensor.a', '2'); await sleep(); eq([chips(c).length, asked.length, asked[0].hass === h3], [1, 1, true], 'the other conditions still count, the hidden card follows the states');
asked[0].show(false); await sleep(); eq(chips(c), [], 'and gone again');
c.setConfig({chips: [{entity: 'sensor.a'}]}); c.hass = h; await sleep(); eq([chips(c).length, asked[0].isConnected], [1, false], 'a condition that is no longer used goes');
done('test-card.mjs');
