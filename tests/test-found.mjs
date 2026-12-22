// Chips that find their entities by themselves
import {hassOf, card, change, $, chips, one, first, sleep, tapped, ok, eq, done, load, iso, text, at, NOW} from './setup.mjs';
await load();
const all = (cfg, states, opt) => { const c = card(cfg, hassOf(states, opt)); return c; };

// openings
const REG = {entities: {'binary_sensor.w1': {area_id: 'k'}, 'binary_sensor.w2': {device_id: 'd'}, 'binary_sensor.hid': {hidden: true}}, devices: {d: {area_id: 'o'}}, areas: {k: {name: 'Kitchen'}, o: {name: 'Office'}}};
const W = (s, m) => [s, {device_class: 'window'}, m];
eq(one('openings', {'binary_sensor.w1': W('on', 12), 'binary_sensor.w2': W('off'), 'binary_sensor.hid': W('on')}, REG), 'attention|warning|Window open Kitchen · 12 min', 'one window: its room and since when');
let c = all({chips: [{type: 'openings', exclude: ['*_washer'], summary_tap_action: {action: 'navigate', navigation_path: '/x'}}]}, {'binary_sensor.w1': W('on', 12), 'binary_sensor.w2': W('on', 3000), 'binary_sensor.d': ['on', {device_class: 'door', friendly_name: 'Back door'}], 'binary_sensor.door_washer': ['on', {device_class: 'door'}]}, REG);
eq(chips(c), ['2 windows open Office, Kitchen', 'Door open Back door · 5 min'], 'windows and doors apart, the longest open first, exclusions');
eq([tapped(c)[1].navigation_path, tapped(c, c.shadowRoot.querySelectorAll('.c')[1])[1]], ['/x', 'binary_sensor.d'], 'the summary has its own tap action');
eq(one({type: 'openings', include: '/_x$/'}, {'binary_sensor.w1': W('on')}, REG), null, 'include, as a regular expression');

// batteries
const B = (v, name, m, more) => [v, {device_class: 'battery', unit_of_measurement: '%', friendly_name: name, ...more}, m];
eq(one('batteries', {'sensor.a': B(7, 'Remote Battery'), 'sensor.b': B(50, 'B')}), 'attention|error|Remote 7 %', 'one low battery');
c = all({chips: [{type: 'batteries', below: 30, mains_powered_models: ['*mini*']}]}, {'sensor.a': B(25, 'Sensor Batterie'), 'sensor.b': B(12, 'Remote battery level'), 'sensor.p': B(3, 'Phone'), 'binary_sensor.c': ['on', {device_class: 'battery', friendly_name: 'Cam'}],
  'sensor.g1': B('unavailable', 'Gone 1', 10), 'sensor.g2': B('unavailable', 'Short', 2), 'sensor.g3': B('unavailable', 'Old', 99, {restored: true})}, {entities: {'sensor.p': {platform: 'mobile_app'}, 'binary_sensor.c': {device_id: 'cam'}}, devices: {cam: {model: 'Cam Mini 2'}}});
eq(chips(c), ['Gone 1 not connected', '2 batteries low Remote 12 % …'], 'phones, mains-powered models, short drop-outs and leftovers are left out');

// problems, updates, media
eq(chips(all({chips: ['problems']}, {'binary_sensor.p': ['on', {device_class: 'problem', friendly_name: 'Pump'}], 'binary_sensor.s': ['on', {device_class: 'smoke', friendly_name: 'Smoke'}], 'binary_sensor.o': ['off', {device_class: 'gas'}]})), ['Smoke', 'Pump'], 'one chip per problem, dangers first');
eq([one('updates', {'update.a': ['on', {title: 'Core'}]}), one('updates', {'update.a': ['on', {title: 'Core'}], 'update.b': ['on', {title: 'B'}], 'update.c': 'off'})], ['attention|info|Update Core', 'attention|info|2 updates Core …'], 'updates');
eq(one({type: 'media', exclude: ['media_player.x']}, {'media_player.x': 'playing', 'media_player.a': ['playing', {friendly_name: 'Radio', media_title: 'Song', media_artist: 'Band'}], 'media_player.b': 'playing', 'media_player.c': 'paused'}), 'status|info|Radio Song · Band +1', 'media');

// media: the playing time fills the chip and runs on between two drawings
const M = (more, state = 'playing') => ({'media_player.a': [state, {friendly_name: 'Plex (Plex for Windows - PC)', media_title: 'Film', media_duration: 1000, media_position: 100, media_position_updated_at: iso(5), ...more}]});
const width = k => $(k, '.c').style.getPropertyValue('--pg');
c = all({chips: ['media']}, M());
eq([text($(c, '.c')), width(c)], ['Plex Film', '40.0%'], 'media: short Plex name, position plus the time since then');
eq([M({media_duration: undefined}), M({media_duration: 0}), M({media_position: undefined})].map(s => $(all({chips: ['media']}, s), '.c').className), ['c info', 'c info', 'c info'], 'media: no fill without a length or position');
eq(width(all({chips: ['media']}, M({media_position: 990}))), '100.0%', 'media: never over 100 %');
eq(width(all({chips: ['media']}, M({media_position_updated_at: undefined}))), '10.0%', 'media: position without a time stands still');
c = all({chips: ['media']}, M({media_duration: 200, media_position: 0, media_position_updated_at: iso(0)}));
const el = $(c, '.c'); at(NOW + 50e3); await sleep(1100);
eq([width(c), $(c, '.c') === el], ['25.0%', true], 'media: the fill moves on without a new drawing');
at(NOW); c.remove();

// names
const names = {'media_player.a': 'TV', '/^Window sensor \\((.+?)\\)/': 'Window $1', 'Cellar *': 'Cellar'};
const named = (chip, states) => chips(all({chips: [chip], names}, states));
eq([named('media', M()), named('problems', {'binary_sensor.t': ['on', {device_class: 'problem', friendly_name: 'Window sensor (Kitchen) Tamper'}]}), named('batteries', {'sensor.a': B(7, 'Window sensor (Kitchen) Battery'), 'sensor.b': B('50', 'x')}),
  named('batteries', {'sensor.a': B(7, 'Cellar pump sensor Battery')}), named('problems', {'binary_sensor.t': ['on', {device_class: 'problem', friendly_name: 'Lamp Lamp Overheating'}]})],
  [['TV Film'], ['Window Kitchen Tamper'], ['Window Kitchen 7 %'], ['Cellar 7 %'], ['Lamp Overheating']], 'names: entity id, regular expression, name with *, doubled words');

// ups, cloud, backup, nina: found by their integration
const ups = f => one('ups', {'sensor.u': f, 'sensor.c': 88, 'sensor.r': ['1500', {unit_of_measurement: 's'}]}, {entities: {'sensor.u': {platform: 'nut', translation_key: 'ups_status', device_id: 'n'}, 'sensor.c': {platform: 'nut', translation_key: 'battery_charge', device_id: 'n'}, 'sensor.r': {platform: 'nut', translation_key: 'battery_runtime', device_id: 'n'}}});
eq([ups('OL CHRG'), ups('OB DISCHRG'), ups('OL RB'), ups('OL LB')], [null, 'attention|error|Power failure · UPS 88 % 25 min left', 'attention|warning|Replace UPS battery', 'attention|error|UPS battery low'], 'ups');
const BK = {entities: Object.fromEntries([['s', 'backup_manager_state'], ['ok', 'last_successful_automatic_backup'], ['try', 'last_attempted_automatic_backup']].map(([k, t]) => [`sensor.${k}`, {platform: 'backup', translation_key: t}]))};
const backup = (s, okAgo, tryAgo, cfg = 'backup') => one(cfg, {'sensor.s': s, 'sensor.ok': iso(okAgo * 60), 'sensor.try': iso(tryAgo * 60)}, BK);
eq([backup('idle', 5, 5), backup('create_backup', 5, 5), backup('blocked', 5, 5), backup('idle', 30, 5), backup('idle', 200, 200), backup('idle', 30, 30, {type: 'backup', overdue_after: 26})],
  [null, 'status|info|Backup running', 'attention|warning|Backup blocked', 'attention|error|Backup failed 03/17, 05:00', 'attention|warning|Backup overdue last 03/09, 02:00', 'attention|warning|Backup overdue last 03/16, 04:00'], 'backup');
const cloud = async (s, sub) => { const k = all({chips: ['cloud']}, {'binary_sensor.r': s}, {entities: {'binary_sensor.r': {platform: 'cloud'}}, ws: {'cloud/subscription': sub}}); await sleep(); return chips(k); };
const day = n => (Date.now() + n * 864e5) / 1e3;
eq([await cloud('on', {subscription: {status: 'active', current_period_end: day(5)}}), await cloud('off', {}), await cloud('on', {subscription: {status: 'canceled', current_period_end: day(5)}}), await cloud('on', {subscription: {status: 'canceled', current_period_end: day(-1)}})],
  [[], ['Remote access disconnected'], ['Home Assistant Cloud ends 03/22'], ['Home Assistant Cloud expired']], 'cloud: a subscription that renews itself is quiet');
const NE = Object.fromEntries(['headline', 'sender', 'severity'].flatMap(k => [1, 2].map(i => [`sensor.${k}_${i}`, {platform: 'nina', translation_key: k, device_id: 'n'}])));
const nina = {'binary_sensor.w_1': ['on', {device_class: 'safety'}], 'binary_sensor.w_2': ['on', {device_class: 'safety'}], 'sensor.headline_1': 'Bomb found', 'sensor.sender_1': 'City', 'sensor.severity_1': 'severe', 'sensor.headline_2': 'Frost', 'sensor.sender_2': 'Deutscher Wetterdienst', 'sensor.severity_2': 'minor'};
const NR = {'binary_sensor.w_1': {platform: 'nina', translation_key: 'warning', device_id: 'n'}, 'binary_sensor.w_2': {platform: 'nina', translation_key: 'warning', device_id: 'n'}, ...NE};
eq(chips(all({chips: ['nina', 'problems']}, nina, {entities: NR})), ['Bomb found', 'Frost'], 'nina, and not once more as a problem');
eq(chips(all({chips: ['nina']}, {...nina, 'sensor.d': 0}, {entities: {...NR, 'sensor.d': {platform: 'dwd_weather_warnings', translation_key: 'current_warning_level'}}})), ['Bomb found'], 'weather warnings are left to the weather chip when that has them');

// what Home Assistant tells only on request
const issues = [{issue_id: 'restart_required_1', domain: 'hacs', translation_placeholders: {name: 'Card X'}}, {issue_id: 'a', domain: 'zha', severity: 'error'}, {issue_id: 'b', domain: 'x', ignored: true}];
let h = hassOf({}, {ws: {'repairs/list_issues': () => ({issues})}, push: {'config_entries/subscribe': [{type: null, entry: {entry_id: '1', domain: 'hue', title: 'Hue', state: 'setup_retry'}}, {type: null, entry: {entry_id: '2', domain: 'ipp', title: 'Printer', state: 'setup_error'}}],
  'persistent_notification/subscribe': {type: 'current', notifications: {a: {title: 'Hello'}}}}});
c = card({chips: ['repairs', {type: 'integrations', exclude: ['ipp']}, 'notifications']}, h); await sleep();
eq(chips(c), ['Restart needed Card X', 'Repair zha', 'Integration failed Hue', 'Notification Hello'], 'restart, repairs, integrations, notifications');
eq(tapped(c, c.shadowRoot.querySelectorAll('.c')[3]), ['hass-show-notifications', null], 'notifications open the drawer');
h.subs['config_entries/subscribe']([{type: 'changed', entry: {entry_id: '1', domain: 'hue', title: 'Hue', state: 'loaded'}}]);
h.subs['persistent_notification/subscribe']({type: 'added', notifications: {b: {title: 'B'}}}); issues.length = 1; h.subs.repairs_issue_registry_updated(); await sleep(); await sleep();
eq(chips(c), ['Restart needed Card X', '2 notifications Hello'], 'changes arrive without a reload');

// no "chips" at all
c = card({}, hassOf({'update.a': ['on', {title: 'Core'}], 'binary_sensor.w1': W('on')}, REG)); await sleep(); eq(chips(c), ['Window open Kitchen · 5 min', 'Update Core'], 'without "chips" everything finds itself; refused requests do no harm');
c = card({}, hassOf({'update.a': ['on', {title: 'Core'}], 'binary_sensor.w1': W('on')}, {...REG, lang: 'fr'})); eq(first(c), 'attention|warning|Window open Kitchen · 5 min', 'other languages use English');
done('test-found.mjs');
