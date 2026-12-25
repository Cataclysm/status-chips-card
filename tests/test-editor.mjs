// The visual editor: every option of the README, both languages, and nothing changes that you did not change
import {hassOf, ok, done, load, T} from './setup.mjs';
import {open, check, documented, same} from './editor-check.mjs';
window.statusChips = [{type: 'tides', name: 'Tides', chips: () => [], schema: [{name: 'port', label: {en: 'Port', de: 'Hafen'}, selector: {text: {}}}]}];
await load();
const hass = hassOf({'weather.home': ['sunny', {friendly_name: 'Home'}], 'sensor.a': ['5', {friendly_name: 'A'}], 'lock.door': ['locked', {friendly_name: 'Door'}]});
const tag = 'status-chips-card', a = 'sensor.a', tap_action = {action: 'more-info', confirmation: {text: 'Sure?'}}, visibility = [{condition: 'state', entity: a, state: '5'}];
const when = {state: 'x', state_not: ['y', 'z'], above: 3, below: 'sensor.a', attribute: 'level'};
const chips = [{entity: a, name: 'A', ...when, text: 't', detail: 'd', progress: a, section: 'today', icon: 'mdi:eye', color: 'error', tap_action, visibility},
  {type: 'group', entities: [{entity: a, name: 'A', state: 'off', color: 'info', visibility}, a], ...when, text: 't', text_one: 'o', detail: 'd', detail_one: 'e', separator: ' + ', show_missing: true, summary_tap_action: tap_action},
  {type: 'job', entity: a, name: 'J', progress: a, end: a, remaining: a, text: 't', detail: 'd'}, {type: 'person', entity: 'person.a', name: 'P'}, {type: 'lock', entity: 'lock.door', door: 'binary_sensor.door', name: 'L', show_locked: false},
  {type: 'unread', entity: a, total: a, name: 'M'}, {type: 'waste', entities: [a, {entity: a, name: 'Bio'}]}, 'weather', {type: 'weather', entity: 'weather.home', days: 1, warnings: false}, {type: 'weather', warnings: [a]},
  {type: 'charging', level: a, state: a, charger: a, name: 'C', below: 30, critical: 5}, {type: 'vacuum', entity: 'vacuum.v', name: 'V', progress: a, room: a, status: a, status_text: {idle: 'waits'}},
  {type: 'openings', include: ['*_window'], exclude: ['cover.garage', '/x/']}, {type: 'batteries', below: 15, critical: 5, offline: false, exclude: [a], mains_powered_models: ['M'], exclude_platforms: ['hue']}, {type: 'problems', exclude: ['binary_sensor.x']},
  {type: 'media', exclude: ['media_player.x']}, {type: 'updates', exclude: ['update.x']}, 'repairs', {type: 'integrations', exclude: ['hue']}, 'notifications', {type: 'nina', entities: ['binary_sensor.n']}, {type: 'ups', entity: a, charge: a, runtime: a},
  {type: 'backup', overdue_after: 24, entity: a, last_successful: a, last_attempted: a}, {type: 'cloud', entity: 'binary_sensor.c'}, {type: 'custom:tides', port: 'Husum'}, {type: 'custom:unknown', foo: {bar: 1}}];
const config = {type: `custom:${tag}`, chips, clock: true, greeting: 'Alex', weather: 'weather.home', sun: 'sun.sun', moon: 'sensor.moon', weather_tap_action: {action: 'none'}, quiet_text: 'Quiet', names: {'media_player.x': 'TV'}, rows: 1};
const names = await check(ok, [{tag, config}, {tag, config: {type: config.type, clock: true, greeting: false, weather: 'weather.home', current_weather: false, quiet_text: false}}, {tag, config: {type: config.type, weather: 'weather.home', sun: false}}], hass);
const all = [...new Set([...documented(), ...chips.flatMap(c => (typeof c === 'string' ? [] : Object.keys(c)))])].filter(n => !['type', 'foo'].includes(n));
ok(!all.some(n => !names.has(n)), 'the editor has every option of the README', all.filter(n => !names.has(n)));
ok(names.has('port'), 'a chip type of another file brings its own fields');

let e = await open(tag, config, hass);
ok(same(e.set('tap_action?', '').chips[0].tap_action, {action: 'more-info'}), 'an emptied question goes, the action stays');
e.close(); e = await open(tag, {type: config.type}, hass);
ok(e.list('chips').length === 1 && e.out.length === 0, 'without chips the editor lists the ones that find themselves');
done('test-editor');
