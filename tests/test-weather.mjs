// The weather chips: one for today, one for tomorrow
import {hassOf, card, change, chips, $$, sleep, ok, eq, done, load, NOW, at} from './setup.mjs';
await load();
const H = (from, n, f) => Array.from({length: n}, (_, i) => { const t = NOW + (from + i) * 36e5, hour = new Date(t).getUTCHours(); return {datetime: new Date(t).toISOString(), temperature: 8, condition: 'cloudy', ...f(hour, i)}; });
const A = {temperature: 8, supported_features: 3, wind_speed_unit: 'km/h', temperature_unit: '°C', precipitation_unit: 'mm'};
const show = async (hourly, {daily = [], attr = {}, states = {}, opt = {}, cfg = {}} = {}) => { const c = card({weather: 'weather.h', chips: [{type: 'weather', ...cfg}]}, hassOf({'weather.h': ['cloudy', {...A, ...attr}], ...states}, {push: {daily: {forecast: daily}, hourly: {forecast: hourly}}, ...opt})); await sleep(); return c; };
const DE = {opt: {lang: 'de'}};
const day = (i, f) => (i < 14 ? 0 : i < 38 ? 1 : 2) === f;                    // hours from 10:00: today until 24:00, then tomorrow

let c = await show(H(0, 48, () => ({})));
eq(chips(c, 'today'), ['Today 8° · dry', 'Tomorrow 8° · dry'], 'nothing notable: dry');
c = await show(H(0, 48, (h, i) => ({temperature: i < 14 ? 5 + i / 2 : h < 8 ? -2 : 6, condition: day(i, 0) && h >= 15 && h < 18 ? 'rainy' : 'cloudy'})), DE);
eq(chips(c), ['Heute 5…12° · Regen 15–18 Uhr', 'Morgen −2…6° · Frost bis 8 Uhr'], 'hours of rain and frost, German');
eq($$(c, '.c').map(e => e.className), ['c info', 'c warning'], 'rain informs, frost warns');
c = await show(H(0, 48, (h, i) => ({condition: day(i, 1) && h >= 9 ? 'pouring' : 'cloudy'})), {opt: {locale: {time_format: '12'}}}); eq(chips(c)[1], 'Tomorrow 8° · Heavy rain from 9 am', '12-hour clock');
c = await show(H(0, 48, (h, i) => ({wind_gust_speed: day(i, 1) ? 50 : 5})), {attr: {wind_speed_unit: 'mph'}}); eq(chips(c)[1], 'Tomorrow 8° · Storm 50 mph all day', 'gusts in the unit of the weather entity: 50 mph is a storm');
c = await show(H(0, 48, () => ({temperature: 40})), {attr: {temperature: 40, temperature_unit: '°F'}}); eq(chips(c)[0], 'Today 40° · dry', '40 °F is no frost');
c = await show(H(0, 48, (h, i) => ({uv_index: day(i, 1) && h >= 11 && h < 15 ? 8 : 1, condition: day(i, 1) ? (h < 10 ? 'snowy' : h < 12 ? 'rainy' : 'cloudy') : 'cloudy'}))); eq(chips(c)[1], 'Tomorrow 8° · Snow/Rain until 12:00 · UV 8 11:00–15:00', 'snow and rain are one thing, UV');
c = await show([], {daily: [{datetime: '2027-03-17T11:00:00Z', temperature: 9, templow: 1, condition: 'rainy'}, {datetime: '2027-03-18T11:00:00Z', temperature: 7, templow: -3, condition: 'sunny'}], attr: {supported_features: 1}}); eq(chips(c), ['Today 1…9° · Rain', 'Tomorrow −3…7° · Frost'], 'daily forecast only: no hours');
c = await show([]); eq(chips(c), ['Today 8° · dry'], 'no forecast: only what is known now');
c = await show(H(0, 48, () => ({})), {cfg: {days: 1}}); eq(chips(c).length, 1, 'days: 1');

// DWD warnings
const warn = (...L) => ({warning_count: L.length, ...Object.assign({}, ...L.map(([name, level, start, end], i) => ({[`warning_${i + 1}_name`]: name, [`warning_${i + 1}_level`]: level, [`warning_${i + 1}_start`]: start, [`warning_${i + 1}_end`]: end})))});
const dwd = (...L) => ({states: {'sensor.d': ['1', warn(...L)]}, opt: {lang: 'de', entities: {'sensor.d': {platform: 'dwd_weather_warnings', translation_key: 'current_warning_level'}}}});
c = await show(H(0, 48, h => ({temperature: h < 8 ? -1 : 5})), dwd(['FROST', 1, '2027-03-17T18:00:00Z', '2027-03-18T06:00:00Z'], ['FROST', 1, '2027-03-18T06:00:00Z', '2027-03-18T09:00:00Z'], ['STURMBÖEN', 3, '2027-03-17T12:00:00Z', '2027-03-17T16:00:00Z'], ['NEBEL', 1, '2027-03-17T05:00:00Z', '2027-03-17T09:00:00Z']));
eq(chips(c), ['Heute 5…8° · Sturm 12–16 Uhr · Frost ab 18 Uhr', 'Morgen −1…5° · Frost bis 9 Uhr'], 'official warnings: severe first, renewed ones joined, expired ones dropped, the own forecast steps aside');
eq($$(c, '.c').map(e => e.className), ['c error', 'c warning'], 'colour by level');
c = await show(H(0, 48, () => ({})), {...dwd(['FROST', 1, null, null]), cfg: {warnings: false}}); eq(chips(c)[0], 'Heute 8° · trocken', 'warnings: false');

// a restart of the integration ends the subscription silently
c = await show(H(0, 48, () => ({}))); let h = c.hass; const subs = () => h.calls.filter(m => m.forecast_type).length; eq(subs(), 2, 'one subscription per kind');
h.subs.hourly({forecast: H(0, 48, () => ({condition: 'pouring'}))}); await sleep(); eq(chips(c)[0], 'Today 8° · Heavy rain', 'a new forecast is shown at once');
c.hass = change(h, 'weather.h', 'unavailable'); at(NOW + 6e4); c.hass = change(h, 'weather.h', 'sunny'); eq(subs(), 4, 'subscribed again after a restart'); at(NOW);

// the day the clock changes has 23 hours
at(Date.UTC(2027, 2, 27, 12)); const mid = document.createElement('i') && window.StatusChipsCard.midnight, z = {locale: {time_zone: 'server'}, config: {time_zone: 'Europe/Berlin'}};
eq([mid(z, Date.now(), 1), mid(z, Date.now(), 2)].map(t => new Date(t).toISOString()), ['2027-03-27T23:00:00.000Z', '2027-03-28T22:00:00.000Z'], 'midnight around the clock change');
done('test-weather.mjs');
