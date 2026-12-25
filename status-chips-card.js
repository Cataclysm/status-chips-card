/*! Status Chips Card 1.0.0 | MIT License | https://github.com/Cataclysm/status-chips-card */
// A status bar for Home Assistant dashboards: chips that appear only while they matter, in three rows (status, today and
// tomorrow, needs attention), optionally with the time and the current weather beside them.
// One file, no build step, no dependencies.
(() => {
  const VERSION = '1.0.0', TAG = 'status-chips-card', REPO = 'https://github.com/Cataclysm/status-chips-card';

  // ---- texts: English and German built in, every other language uses English ---------------------------------
  const TEXT = {
    en: {
      quiet: 'All quiet', night: 'Good night', morning: 'Good morning', day: 'Good afternoon', evening: 'Good evening',
      home: 'Home', away: 'Away', noPlace: 'Location unknown',
      locked: '{name} locked', unlocked: '{name} not locked', lockGone: '{name}: lock unavailable', open: '{name} open',
      today: 'Today', tomorrow: 'Tomorrow', todayL: 'today', tomorrowL: 'tomorrow', inDays: 'in {n} days', inDay: 'in 1 day',
      unread: '{n} unread', ofN: 'of {n}', inbox: 'Inbox', empty: 'empty',
      window1: 'Window open', windowN: '{n} windows open', door1: 'Door open', doorN: '{n} doors open', garage_door1: 'Garage door open', garage_doorN: '{n} garage doors open',
      day1: '1 day', dayN: '{n} days', low1: '{name}', lowN: '{n} batteries low', off1: '{name}', offN: '{n} battery devices not connected', notConnected: 'not connected',
      battery: '{name} battery', charging: '{name} charging', paused: '{name} charging paused', charged: '{name} charged',
      until: 'until {t}', vacuum: '{name} is cleaning', vacuumBack: '{name} is returning',
      onBattery: 'Power failure · UPS {n} %', left: '{n} min left', upsLow: 'UPS battery low', upsReplace: 'Replace UPS battery',
      update1: 'Update', updateN: '{n} updates', restart: 'Restart needed', repair1: 'Repair', repairN: '{n} repairs', entry1: 'Integration failed', entryN: '{n} integrations failed',
      note1: 'Notification', noteN: '{n} notifications',
      create_backup: 'Backup running', receive_backup: 'Receiving backup', restore_backup: 'Restore running', blocked: 'Backup blocked',
      backupFailed: 'Backup failed', backupLate: 'Backup overdue', last: 'last {t}', remote: 'Remote access disconnected', cloudOver: 'Home Assistant Cloud expired', cloudEnds: 'Home Assistant Cloud ends',
      playing: 'playing', dry: 'dry', allDay: 'all day', to: 'until {t}', from: 'from {t}',
      ice: 'Ice', frost: 'Frost', snow: 'Snow', thunder: 'Thunderstorm', thaw: 'Thaw', rain: 'Rain', heavyRain: 'Heavy rain', hurricane: 'Hurricane', storm: 'Storm', gusts: 'Gusts', fog: 'Fog', heat: 'Heat', uv: 'UV',
      warning: 'Warning', cfgChips: '"chips" must be a list', cfgNames: '"names" must be a map', cfgChip: 'chip {i}: unknown type "{t}"', cfgNeeds: 'chip {i} ({t}) needs "{k}"', cfgList: 'chip {i} ({t}): "{k}" must be a list',
      cfgSection: 'chip {i}: "section" must be status, today or attention', cfgCond: 'chip {i}: unknown condition "{t}"',
    },
    de: {
      quiet: 'Alles ruhig', night: 'Gute Nacht', morning: 'Guten Morgen', day: 'Guten Tag', evening: 'Guten Abend',
      home: 'Zuhause', away: 'Unterwegs', noPlace: 'Standort unbekannt',
      locked: '{name} abgeschlossen', unlocked: '{name} nicht abgeschlossen', lockGone: '{name}: Schloss nicht erreichbar', open: '{name} offen',
      today: 'Heute', tomorrow: 'Morgen', todayL: 'heute', tomorrowL: 'morgen', inDays: 'in {n} Tagen', inDay: 'in 1 Tag',
      unread: '{n} ungelesen', ofN: 'von {n}', inbox: 'Posteingang', empty: 'leer',
      window1: 'Fenster offen', windowN: '{n} Fenster offen', door1: 'Tür offen', doorN: '{n} Türen offen', garage_door1: 'Garagentor offen', garage_doorN: '{n} Garagentore offen',
      day1: '1 Tag', dayN: '{n} Tage', low1: '{name}', lowN: '{n} Batterien schwach', off1: '{name}', offN: '{n} Batteriegeräte nicht verbunden', notConnected: 'nicht verbunden',
      battery: '{name} Akku', charging: '{name} lädt', paused: '{name} Ladepause', charged: '{name} geladen',
      until: 'bis {t}', vacuum: '{name} reinigt', vacuumBack: '{name} fährt heim',
      onBattery: 'Stromausfall · USV {n} %', left: 'noch {n} min', upsLow: 'USV Batterie niedrig', upsReplace: 'USV: Batterie tauschen',
      update1: 'Update', updateN: '{n} Updates', restart: 'Neustart nötig', repair1: 'Reparatur', repairN: '{n} Reparaturen', entry1: 'Integration gestört', entryN: '{n} Integrationen gestört',
      note1: 'Benachrichtigung', noteN: '{n} Benachrichtigungen',
      create_backup: 'Backup läuft', receive_backup: 'Backup wird empfangen', restore_backup: 'Wiederherstellung läuft', blocked: 'Backup blockiert',
      backupFailed: 'Backup fehlgeschlagen', backupLate: 'Backup überfällig', last: 'letztes {t}', remote: 'Fernzugriff getrennt', cloudOver: 'Home Assistant Cloud abgelaufen', cloudEnds: 'Home Assistant Cloud endet',
      playing: 'spielt', dry: 'trocken', allDay: 'ganztags', to: 'bis {t}', from: 'ab {t}',
      ice: 'glatt', frost: 'Frost', snow: 'Schnee', thunder: 'Gewitter', thaw: 'Tauwetter', rain: 'Regen', heavyRain: 'Starkregen', hurricane: 'Orkan', storm: 'Sturm', gusts: 'Böen', fog: 'Nebel', heat: 'Hitze', uv: 'UV',
      warning: 'Warnung', cfgChips: '„chips“ muss eine Liste sein', cfgNames: '„names“ muss eine Zuordnung sein', cfgChip: 'Chip {i}: unbekannter Typ „{t}“', cfgNeeds: 'Chip {i} ({t}) braucht „{k}“', cfgList: 'Chip {i} ({t}): „{k}“ muss eine Liste sein',
      cfgSection: 'Chip {i}: „section“ muss status, today oder attention sein', cfgCond: 'Chip {i}: unbekannte Bedingung „{t}“',
    },
  };
  const baseLang = l => String(l || 'en').toLowerCase().split(/[-_]/)[0];
  const tr = (lang, key, vars = {}) => (TEXT[baseLang(lang)] || TEXT.en)[key].replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  const langOf = h => h?.locale?.language || h?.language || 'en';
  // config errors appear before hass is known: use the page's language
  const uiLang = () => langOf(document.querySelector('home-assistant')?.hass || {language: navigator.language});

  // ---- helpers -----------------------------------------------------------------------------------------------
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const list = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
  const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const numOf = s => { const v = parseFloat(s?.state ?? s); return isFinite(v) ? v : null; };
  const GONE = ['unavailable', 'unknown'];
  const isGone = s => !s || GONE.includes(s.state);
  // "sensor.phone_*" (the * stands for any text) or "/regular expression/"
  const RX = new Map();
  const matcher = p => { let r = RX.get(p); if (r) return r;
    const m = /^\/(.*)\/$/.exec(p);
    try { r = m ? new RegExp(m[1], 'i') : new RegExp(`^${String(p).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`, 'i'); } catch (e) { r = /$^/; }
    RX.set(p, r); return r; };
  const hits = (patterns, text) => list(patterns).some(p => matcher(p).test(text));
  const SECTIONS = ['status', 'today', 'attention'];
  const COLORS = ['success', 'info', 'warning', 'error'], RANK = c => COLORS.indexOf(c);
  const worst = (a, b) => (RANK(b) > RANK(a) ? b : a);

  // numbers and times follow the Home Assistant profile. Formatters are kept: building one is slow
  const FMT = new Map();
  const cached = (key, make) => { let f = FMT.get(key); if (!f) FMT.set(key, f = make()); return f; };
  function fmtNum(h, x, dec = 0) {
    const lang = langOf(h), nf = h?.locale?.number_format || 'language';
    return cached(`n|${lang}|${nf}|${dec}`, () => {
      const loc = {comma_decimal: ['en-US', 'en'], decimal_comma: ['de', 'es', 'it'], space_comma: ['fr', 'sv', 'cs'], quote_decimal: ['de-CH']}[nf];
      return new Intl.NumberFormat(nf === 'none' ? 'en-US' : nf === 'system' ? undefined : loc || lang, {minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: nf !== 'none'});
    }).format(x);
  }
  const zoneOf = h => (h?.locale?.time_zone === 'server' && h.config?.time_zone) || undefined;   // undefined: the browser's
  const hour12 = h => { const f = h?.locale?.time_format || 'language'; if (f === '12') return true; if (f === '24') return false;
    const lang = f === 'system' ? undefined : langOf(h);
    return cached(`h|${lang}`, () => ({v: !!new Intl.DateTimeFormat(lang, {hour: 'numeric'}).resolvedOptions().hour12})).v; };
  const fmtDate = (h, t, o) => { const zone = zoneOf(h), opt = {...o, timeZone: zone, ...(o.hour ? (hour12(h) ? {hour12: true} : {hourCycle: 'h23'}) : {})};
    return cached(`d|${langOf(h)}|${JSON.stringify(opt)}`, () => new Intl.DateTimeFormat(langOf(h), opt)).format(t); };
  const fmtTime = (h, x) => { const t = new Date(x); return isNaN(t) ? '–' : fmtDate(h, t, {hour: hour12(h) ? 'numeric' : '2-digit', minute: '2-digit'}); };
  // the calendar in the profile's time zone
  const zoned = (h, t) => { const p = {};
    for (const {type, value} of cached(`z|${zoneOf(h)}`, () => new Intl.DateTimeFormat('en-US', {timeZone: zoneOf(h), hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric'})).formatToParts(t)) p[type] = +value;
    return p; };
  // midnight of the day `add` days after t; days of a clock change have 23 or 25 hours
  const midnight = (h, t, add = 0) => { const p = zoned(h, t), want = Date.UTC(p.year, p.month - 1, p.day + add); let x = want;
    for (let i = 0; i < 2; i++) { const q = zoned(h, x); x += want - Date.UTC(q.year, q.month - 1, q.day, q.hour, q.minute); }
    return x; };
  const dayNo = (h, t) => { const p = zoned(h, t); return Date.UTC(p.year, p.month - 1, p.day) / 864e5; };
  function age(lang, iso) {
    const m = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 6e4));      // 0: this device's clock may be behind the server's
    if (!isFinite(m)) return '–';
    if (m < 60) return `${m} min`;
    if (m < 1440) return `${Math.round(m / 60)} h`;
    const d = Math.round(m / 1440);
    return tr(lang, d === 1 ? 'day1' : 'dayN', {n: d});
  }
  const minutes = s => { const v = numOf(s); return v === null ? null : v * ({s: 1 / 60, min: 1, h: 60, d: 1440}[s.attributes?.unit_of_measurement] ?? 1); };
  // a websocket request that always settles: on a dead connection a call may never be answered
  const callWS = (h, msg, ms = 45e3) => { let t;
    const late = new Promise((_, no) => { t = setTimeout(() => no(new Error('timeout')), ms); });
    return Promise.race([h.callWS(msg), late]).finally(() => clearTimeout(t)); };

  // bring the DOM below `a` in line with `b`, touching only what differs: icons keep their pictures and nothing blinks
  function morph(a, b) {
    const A = [...a.childNodes], B = [...b.childNodes];
    B.forEach((n, i) => {
      const o = A[i];
      if (!o) { a.appendChild(n); return; }
      if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName) { a.replaceChild(n, o); return; }
      if (o.nodeType !== 1) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; return; }
      for (const {name} of [...o.attributes]) if (!n.hasAttribute(name)) o.removeAttribute(name);
      for (const {name, value} of [...n.attributes]) if (o.getAttribute(name) !== value) o.setAttribute(name, value);
      morph(o, n);
    });
    for (const o of A.slice(B.length)) o.remove();
  }

  // ---- what Home Assistant tells only on request, shared by all cards on the page -----------------------------
  // a source starts when the first chip asks for it, and draws every card that uses it again when its data changes
  const SRC = new Map();
  function source(ctx, key, make) {
    let s = SRC.get(key);
    if (!s) { s = {cards: new Set(), data: undefined}; SRC.set(key, s); }
    s.cards.add(ctx.card);
    s.set = d => { s.data = d; for (const c of s.cards) if (c.isConnected) c.update(); else s.cards.delete(c); };
    make(s);
    return s.data;
  }
  // asked again after `every` ms, sooner after s.t = 0
  const polled = (ctx, key, every, ask) => source(ctx, key, s => {
    const h = ctx.hass;
    if (s.busy || Date.now() - (s.t || 0) < every || !h.callWS || h.connection?.connected === false) return;
    s.busy = true;
    ask(h).then(d => { s.busy = false; s.t = Date.now(); s.set(d); }, () => { s.busy = false; s.t = Date.now(); });
  });
  // the subscription is sent again by Home Assistant's connection after a reconnect
  const pushed = (ctx, key, msg, on) => source(ctx, key, s => {
    const conn = ctx.hass.connection;
    if (!conn?.subscribeMessage || s.conn === conn) return;
    s.conn = conn;
    // refused: asked twice more, a minute apart (some of these are for administrators only)
    Promise.resolve(conn.subscribeMessage(m => s.set(on(m, s.data)), msg)).catch(() => { s.no = (s.no || 0) + 1; if (s.no < 3) setTimeout(() => { s.conn = null; }, 6e4); });
  });
  function repairs(ctx) {
    source(ctx, 'repairs-events', s => { const conn = ctx.hass.connection;
      if (!conn?.subscribeEvents || s.conn === conn) return;
      s.conn = conn;
      const again = () => { const r = SRC.get('repairs'); if (r) r.t = 0; s.set(); };
      conn.addEventListener?.('ready', again);
      for (const ev of ['repairs_issue_registry_updated', 'component_loaded']) Promise.resolve(conn.subscribeEvents(again, ev)).catch(() => {}); });
    return polled(ctx, 'repairs', 59e3, h => callWS(h, {type: 'repairs/list_issues'}).then(r => (r?.issues || []).filter(i => !i.ignored && !i.dismissed_version))) || [];
  }
  const entries = ctx => pushed(ctx, 'entries', {type: 'config_entries/subscribe'}, (msgs, old) => {
    const init = (msgs || []).length > 0 && msgs.every(m => m.type == null), E = init ? {} : {...old};      // the first message: all entries
    for (const m of msgs || []) if (m.entry) { if (m.type === 'removed') delete E[m.entry.entry_id]; else E[m.entry.entry_id] = m.entry; }
    return E; }) || {};
  const notifications = ctx => pushed(ctx, 'notifications', {type: 'persistent_notification/subscribe'}, (ev, old) => {
    if (ev.type === 'current') return {...ev.notifications};
    const N = {...old};
    if (ev.type === 'removed') for (const k of Object.keys(ev.notifications || {})) delete N[k]; else Object.assign(N, ev.notifications);
    return N; }) || {};
  // forecasts are pushed; the subscription ends silently when Home Assistant or the integration restarts, and the weather
  // entity was unavailable then: a new last_changed subscribes again
  function forecast(ctx, id) {
    return source(ctx, `forecast:${id}`, s => {
      const conn = ctx.hass.connection, w = ctx.state(id);
      if (!conn?.subscribeMessage || isGone(w) || (s.conn === conn && s.since === w.last_changed)) return;
      for (const off of s.subs || []) off.then(f => f && f()).catch(() => {});
      Object.assign(s, {conn, since: w.last_changed, data: s.data || {}});
      const has = w.attributes.supported_features ?? 3;
      s.subs = [['daily', 1], ['hourly', 2], ['twice_daily', 4]].filter(([, bit]) => has & bit)
        .map(([type]) => Promise.resolve(conn.subscribeMessage(m => s.set({...s.data, [type]: m.forecast || []}), {type: 'weather/subscribe_forecast', entity_id: id, forecast_type: type})));
      for (const p of s.subs) p.catch(() => {});
    }) || {};
  }

  // the entity ids the finding chips look at: scanned again when the registry changes, or once a minute
  const IX = {t: 0};
  const PROBLEM = {moisture: 'mdi:water-alert', smoke: 'mdi:smoke-detector-alert', gas: 'mdi:gas-cylinder', carbon_monoxide: 'mdi:molecule-co', safety: 'mdi:shield-alert', problem: 'mdi:alert-circle-outline'};
  const OPENING = {window: 'window', door: 'door', opening: 'door', garage_door: 'garage_door'};
  function index(h) {
    if (IX.t && IX.reg === h.entities && Math.abs(Date.now() - IX.t) < 59e3) return IX;
    const E = h.entities || {}, X = {t: Date.now(), reg: h.entities, battery: [], update: [], problem: [], opening: [], media: [], key: {}};
    for (const id in h.states) {
      const e = E[id]; if (e?.hidden) continue;
      const d = id.slice(0, id.indexOf('.')), dc = h.states[id].attributes?.device_class;
      if (dc === 'battery' && (d === 'sensor' || d === 'binary_sensor')) X.battery.push(id);
      else if (d === 'update') X.update.push(id);
      else if (d === 'media_player') X.media.push(id);
      else if (d === 'binary_sensor' && PROBLEM[dc] && e?.platform !== 'nina') X.problem.push(id);
      else if (d === 'binary_sensor' && OPENING[dc]) X.opening.push(id);
      if (e?.platform && ['backup', 'cloud', 'dwd_weather_warnings', 'nina', 'nut'].includes(e.platform)) (X.key[`${e.platform}.${d}.${e.translation_key || ''}`] ||= []).push(id);
    }
    return Object.assign(IX, X);
  }
  const areaOf = (h, id) => { const e = h.entities?.[id], a = e?.area_id || h.devices?.[e?.device_id]?.area_id; return a ? h.areas?.[a]?.name || a : null; };

  // ---- conditions, as in Home Assistant's own visibility ------------------------------------------------------
  const CONDITIONS = {
    state: (c, x) => { const s = x.state(c.entity), v = c.attribute ? s?.attributes?.[c.attribute] : s?.state ?? 'unavailable', is = l => list(l).map(String).includes(String(v));
      return (c.state === undefined || is(c.state)) && (c.state_not === undefined || !is(c.state_not)); },
    numeric_state: (c, x) => { const s = x.state(c.entity), v = numOf(c.attribute ? s?.attributes?.[c.attribute] : s);
      const lim = l => (typeof l === 'string' && l.includes('.') && isNaN(l) ? numOf(x.state(l)) : numOf(l));
      return v !== null && (c.above === undefined || v > lim(c.above)) && (c.below === undefined || v < lim(c.below)); },
    user: (c, x) => list(c.users).includes(x.hass.user?.id),
    screen: c => !c.media_query || !!window.matchMedia?.(c.media_query).matches,
    and: (c, x) => list(c.conditions).every(y => holds(y, x)),
    or: (c, x) => list(c.conditions).some(y => holds(y, x)),
    not: (c, x) => !list(c.conditions).some(y => holds(y, x)),
  };
  const holds = (c, x) => (CONDITIONS[c.condition || 'state'] || (() => false))(c, x);
  // state / state_not / above / below directly on a chip or on one of its entities
  const SHORT = ['state', 'state_not', 'above', 'below'];
  const short = (c, entity, x) => { const {state, state_not, above, below, attribute} = c;
    return ((state === undefined && state_not === undefined) || CONDITIONS.state({entity, attribute, state, state_not}, x))
      && ((above === undefined && below === undefined) || CONDITIONS.numeric_state({entity, attribute, above, below}, x)); };
  const visible = (c, x) => list(c.visibility).every(y => holds(y, x));

  // ---- placeholders: {name}, {state}, {sensor.x}, {sensor.x:attribute}, {sensor.x|time} ------------------------
  function fill(text, x, vars = {}, own) {
    if (text == null) return undefined;
    return String(text).replace(/\{([^{}|]+)(?:\|(\w+))?\}/g, (_, key, how) => {
      if (key in vars) return vars[key] ?? '';
      const [ref, attr] = key.split(':'), id = ref === 'state' ? own : ref, s = id && x.state(id);
      if (!s) return how || id ? '–' : '';
      const raw = attr ? s.attributes?.[attr] : s.state;
      if (how === 'time') return x.time(raw);
      if (how === 'age') return age(x.lang, attr ? raw : s.last_changed);
      if (how === 'int') { const v = numOf(raw); return v === null ? '–' : x.number(v); }
      return attr ? String(raw ?? '–') : x.format(id);
    });
  }
  const info = id => ({action: 'more-info', entity: id});
  const go = path => ({action: 'navigate', navigation_path: path});
  // an entity's name, shortened by the card's `names`: an entity id or a name (* stands for any text) gets a new name, a /regular expression/ replaces what it matches
  const nameOf = (x, id, clean) => { let n = String(x.state(id)?.attributes?.friendly_name || id).replace(/^(.+?)\s+\1(?=\s|$)/i, '$1');       // "Lamp Lamp Overheating"
    if (clean) n = clean(n);
    for (const [p, to] of Object.entries(x.names || {})) {
      if (/^\/.*\/$/.test(p)) n = n.replace(matcher(p), to);
      else if (matcher(p).test(id) || matcher(p).test(n)) return String(to); }
    return n.trim() || id; };

  // ---- weather: one chip per day, written to decide on ---------------------------------------------------------
  const WX = {'clear-night': 'night', cloudy: 'cloudy', fog: 'fog', hail: 'hail', lightning: 'lightning', 'lightning-rainy': 'lightning-rainy', partlycloudy: 'partly-cloudy', pouring: 'pouring',
    rainy: 'rainy', snowy: 'snowy', 'snowy-rainy': 'snowy-rainy', sunny: 'sunny', windy: 'windy', 'windy-variant': 'windy-variant'};
  const wxIcon = c => (c === 'exceptional' ? 'mdi:alert-circle-outline' : `mdi:weather-${WX[c] || 'cloudy'}`);
  const KMH = {'km/h': 1, 'm/s': 3.6, mph: 1.609, kn: 1.852, 'ft/s': 1.097};
  // the event names of the DWD integration are German in every language: [pattern, kind, text, icon]
  const DWD = [[/glätte|glatteis/i, 'frost', 'ice', 'mdi:car-traction-control'], [/frost/i, 'frost', 'frost', 'mdi:snowflake-alert'], [/schnee/i, 'snow', 'snow', 'mdi:weather-snowy-heavy'],
    [/gewitter/i, 'rain', 'thunder', 'mdi:weather-lightning-rainy'], [/tauwetter/i, 'rain', 'thaw', 'mdi:water-alert'], [/regen/i, 'rain', 'rain', 'mdi:weather-pouring'],
    [/orkan/i, 'wind', 'hurricane', 'mdi:weather-tornado'], [/sturm/i, 'wind', 'storm', 'mdi:weather-windy'], [/wind|böen/i, 'wind', 'gusts', 'mdi:weather-windy'],
    [/nebel/i, 'fog', 'fog', 'mdi:weather-fog'], [/hitze/i, 'heat', 'heat', 'mdi:thermometer-high'], [/uv/i, 'uv', 'uv', 'mdi:weather-sunny-alert']];
  // which come first when only three fit: severe warnings (0), slippery roads and frost, rain and snow, wind, the rest
  const PRIO = {frost: 1, snow: 2, rain: 2, wind: 3};
  const capital = s => String(s || '').toLowerCase().replace(/(^|[\s\-/])(\S)/g, (m, a, b) => a + b.toUpperCase());
  function dwdWarnings(x, ids) {
    const out = [];
    for (const id of ids) { const a = x.state(id)?.attributes || {};
      for (let i = 1; i <= (a.warning_count || 0); i++) { const p = k => a[`warning_${i}_${k}`], to = p('end') ? Date.parse(p('end')) : Infinity, from = p('start') ? Date.parse(p('start')) : 0;
        if (p('name') == null || to < Date.now()) continue;                    // an expired warning stays in the sensor until its next refresh
        const w = {level: p('level') || 1, name: capital(p('name')), from, to};
        // a renewed warning starts where the old one ends: one per type, from the earliest start to the latest end
        const same = out.find(o => o.name === w.name && o.id === id);
        if (same) Object.assign(same, {level: Math.max(same.level, w.level), from: Math.min(same.from, from), to: Math.max(same.to, to)}); else out.push({...w, id}); } }
    return out.sort((a, b) => b.level - a.level || ids.indexOf(a.id) - ids.indexOf(b.id));
  }
  // hours of a window inside its day: "all day" / nothing (rest of today), "until 8", "from 9", "9–17"
  function hourText(h, H) {
    if (hour12(h)) return `${H % 12 || 12} ${H % 24 < 12 ? 'am' : 'pm'}`;
    return baseLang(langOf(h)) === 'de' ? `${H}` : `${String(H).padStart(2, '0')}:00`;
  }
  function weatherChips(x) {
    const {hass, config: c, lang} = x, w = x.state(c.entity);
    if (!w) return [];
    const FC = forecast(x, c.entity), wa = w.attributes || {}, unit = wa.wind_speed_unit || 'km/h', kmh = v => (v ?? 0) * (KMH[unit] ?? 1);
    const celsius = v => (/F/.test(wa.temperature_unit || '°C') ? (v - 32) / 1.8 : v), K = index(hass).key;
    const ids = c.warnings === false ? [] : Array.isArray(c.warnings) ? c.warnings
      : [...(K['dwd_weather_warnings.sensor.current_warning_level'] || []), ...(K['dwd_weather_warnings.sensor.advance_warning_level'] || [])];
    const official = dwdWarnings(x, ids), out = [], de = baseLang(lang) === 'de';
    const deg = v => { const r = Math.round(v); return `${r < 0 ? '−' : ''}${Math.abs(r)}`; };
    for (let k = 0; k < Math.min(2, c.days ?? 2); k++) {
      const d0 = midnight(hass, Date.now(), k), d1 = midnight(hass, Date.now(), k + 1), s0 = k ? d0 : Date.now();
      const win = (a, b) => { a = Math.max(a, s0); b = Math.min(b, d1);
        const ha = zoned(hass, a).hour, hb = b >= d1 ? 24 : zoned(hass, b).hour, toEnd = b >= d1;
        const start = a <= s0 + 18e5 || (k > 0 && ha < 6), hr = H => hourText(hass, H) + (de && !hour12(hass) ? ' Uhr' : '');    // begun in the night counts as from the start
        return start && toEnd ? (k ? tr(lang, 'allDay') : '') : start ? tr(lang, 'to', {t: hr(hb)}) : toEnd ? tr(lang, 'from', {t: hr(ha)}) : `${hourText(hass, ha)}–${hr(hb)}`; };
      let hrs = (FC.hourly || []).map(f => ({...f, t: Date.parse(f.datetime)})).filter(f => f.t > s0 - 36e5 && f.t < d1);
      const days = (FC.daily?.length ? FC.daily : FC.twice_daily || []).filter(f => dayNo(hass, Date.parse(f.datetime)) === dayNo(hass, d0));
      const daily = !hrs.length && days.length > 0;                             // a daily forecast has no hours to name
      if (daily) hrs = days.map(f => ({...f, t: s0}));
      const temps = (daily ? days.flatMap(f => [f.templow, f.temperature]) : hrs.map(f => f.temperature)).filter(v => v != null);
      if (k === 0 && wa.temperature != null) temps.push(wa.temperature);
      if (!temps.length) continue;
      const items = [], kinds = new Set(), gust = Math.max(0, ...hrs.map(f => f.wind_gust_speed ?? f.wind_speed ?? 0)), uv = Math.max(0, ...hrs.map(f => f.uv_index ?? 0));
      const add = (kind, color, icon, word, a, b, level = 0) => items.push({kind, color, icon, word, a, b, prio: level >= 2 ? 0 : PRIO[kind] ?? 4, hours: !daily || level > 0});
      for (const o of official.filter(o => o.from < d1 && o.to > s0)) {
        const m = DWD.find(([re]) => re.test(o.name)), kind = m ? m[1] : o.name, word = m ? tr(lang, m[2]) : o.name;
        if (items.some(i => i.word === word)) continue;
        kinds.add(kind);
        add(kind, o.level >= 2 ? 'error' : 'warning', o.level >= 3 ? 'mdi:alert-octagon-outline' : m ? m[3] : 'mdi:alert-outline', word, o.from || s0, Math.min(o.to, d1), o.level);
      }
      // the forecast itself, for what no official warning covers
      const own = (kind, test, color, icon, word) => { if (kinds.has(kind)) return; const f = hrs.filter(test);
        if (f.length) add(kind, color, icon, tr(lang, word), daily ? s0 : f[0].t, daily ? d1 : f[f.length - 1].t + 36e5); };
      const SNOW = ['snowy', 'snowy-rainy'], RAIN = ['rainy', 'pouring', 'lightning-rainy'], wetMin = wa.precipitation_unit === 'in' ? .012 : .3;
      const wet = f => !SNOW.includes(f.condition) && (RAIN.includes(f.condition) || (f.precipitation || 0) >= wetMin);
      const heavy = hrs.some(f => f.condition === 'pouring' || f.condition === 'lightning-rainy');
      own('frost', f => [f.temperature, f.templow].some(v => v != null && celsius(v) <= 0), 'warning', 'mdi:snowflake-alert', 'frost');
      own('snow', f => SNOW.includes(f.condition), 'warning', 'mdi:weather-snowy-heavy', 'snow');
      own('rain', wet, heavy ? 'warning' : 'info', 'mdi:umbrella-outline', heavy ? 'heavyRain' : 'rain');
      own('wind', f => kmh(f.wind_gust_speed) >= 50 || (f.wind_gust_speed == null && kmh(f.wind_speed) >= 40), kmh(gust) >= 75 ? 'error' : 'warning', 'mdi:weather-windy', kmh(gust) >= 75 ? 'storm' : 'gusts');
      own('uv', f => (f.uv_index ?? 0) >= 6, uv >= 8 ? 'error' : 'warning', 'mdi:weather-sunny-alert', 'uv');               // WHO: 6 and more is high
      // snow and rain on one day are one thing to plan around
      const sn = items.find(i => i.kind === 'snow'), rn = items.find(i => i.kind === 'rain');
      if (sn && rn) { items.splice(items.indexOf(rn), 1);
        Object.assign(sn, {word: `${sn.word}/${rn.word}`, a: Math.min(sn.a, rn.a), b: Math.max(sn.b, rn.b), icon: 'mdi:weather-snowy-rainy', color: worst(sn.color, rn.color), prio: Math.min(sn.prio, rn.prio)}); }
      const show = items.sort((a, b) => a.prio - b.prio || a.a - b.a).slice(0, 3);
      const lo = Math.min(...temps), hi = Math.max(...temps);
      const parts = [{text: tr(lang, k ? 'tomorrow' : 'today'), bold: true}, `${deg(lo) === deg(hi) ? deg(lo) : `${deg(lo)}…${deg(hi)}`}°`];
      if (!show.length) parts.push('·', tr(lang, 'dry'));
      for (const i of show) { parts.push('·', i.word + (i.kind === 'wind' && kmh(gust) >= 40 ? ` ${x.number(gust)} ${unit}` : i.kind === 'uv' && uv ? ` ${x.number(uv)}` : ''));
        const t = i.hours ? win(i.a, i.b) : ''; if (t) parts.push({text: t, muted: true}); }
      out.push({section: 'today', color: show.reduce((a, i) => worst(a, i.color), undefined), icon: show[0]?.icon || wxIcon(k ? days[0]?.condition || hrs[Math.floor(hrs.length / 2)]?.condition : w.state), parts, tap_action: info(c.entity)});
    }
    return out;
  }

  // ---- the chip types: each gets a context and returns the chips to show right now ------------------------------
  const cleanBattery = n => String(n).replace(/[\s_-]*(batterie(stand|level|ladung)?|battery([\s_](level|charge|state))?|akku(stand)?)\s*$/i, '').trim() || n;
  // Plex names its players "Plex (Plex for Windows - PC)"
  const cleanPlayer = n => n.replace(/\s*\([^()]* - [^()]*\)$/, '') || n;
  // how much of a title has been played, in percent; radio and live streams have no length
  const played = a => { const len = numOf(a.media_duration), pos = numOf(a.media_position), t = Date.parse(a.media_position_updated_at);
    return len > 0 && pos !== null ? (pos + (isNaN(t) ? 0 : Math.max(0, Date.now() - t) / 1e3)) / len * 100 : null; };
  const more = n => (n > 1 ? `+${n - 1}` : '');
  const summed = (x, L, one, many) => (L.length === 1 ? one(L[0]) : L.length ? {many: true, ...many(L)} : null);
  const TYPES = {
    // ---- your own entities
    entity: {needs: ['entity'], chips(x) { const {config: c} = x, s = x.state(c.entity);
      if (!short(c, c.entity, x) || (!SHORT.some(k => c[k] !== undefined) && !c.visibility && isGone(s))) return [];
      const vars = {name: c.name ?? nameOf(x, c.entity)}, progress = c.progress ? numOf(x.state(c.progress)) : null;
      return [{icon: s?.attributes?.icon || 'mdi:information-outline', text: fill(c.text ?? '{name}', x, vars, c.entity), detail: fill(c.detail, x, vars, c.entity), progress, tap_action: info(c.entity)}]; }},
    group: {needs: ['entities'], chips(x) { const {config: c} = x;
      const L = list(c.entities).map(e => (isMap(e) ? e : {entity: e})).filter(e => e.entity && (c.show_missing || x.state(e.entity)))
        .filter(e => short(SHORT.some(k => e[k] !== undefined) ? e : {...c, attribute: e.attribute ?? c.attribute}, e.entity, x) && visible(e, x));
      if (!L.length) return [];
      const names = L.map(e => (e.name != null ? fill(e.name, x, {}, e.entity) : nameOf(x, e.entity))), one = L.length === 1;
      const vars = {n: L.length, name: names[0], names: names.join(c.separator ?? ' · '), more: more(L.length)};
      return [{icon: 'mdi:alert-circle-outline', color: L.reduce((a, e) => worst(a, e.color), c.color), many: !one,
        text: fill((one && c.text_one) || c.text || '{names}', x, vars, L[0].entity), detail: fill(one && c.detail_one != null ? c.detail_one : c.detail, x, vars, L[0].entity), tap_action: info(L[0].entity)}]; }},
    job: {needs: ['entity'], section: 'status', chips(x) { const {config: c} = x, s = x.state(c.entity), pct = c.progress ? numOf(x.state(c.progress)) : null;
      if (!s || !(SHORT.some(k => c[k] !== undefined) ? short(c, c.entity, x) : c.visibility || ['on', 'run', 'running', 'cleaning', 'printing'].includes(s.state))) return [];
      const end = c.end ? Date.parse(x.state(c.end)?.state) : NaN, left = c.remaining ? minutes(x.state(c.remaining)) : null;
      const t = !isNaN(end) && (end > Date.now() || left === null) ? end : left > 0 ? Date.now() + left * 6e4 : NaN;
      const vars = {name: c.name ?? nameOf(x, c.entity), progress: pct === null ? '' : `${Math.round(pct)} %`, end: isNaN(t) ? '' : x.time(t)};
      return [{color: 'info', icon: s.attributes?.icon || 'mdi:progress-clock', text: fill(c.text ?? '{name} {progress}', x, vars, c.entity), progress: pct,
        detail: c.detail != null ? fill(c.detail, x, vars, c.entity) : isNaN(t) ? '' : tr(x.lang, 'until', {t: x.time(t)}), tap_action: info(c.progress || c.entity)}]; }},

    // ---- people, doors, post, waste
    person: {needs: ['entity'], section: 'status', chips(x) { const id = x.config.entity, s = x.state(id); if (!s) return [];
      const home = s.state === 'home';
      return [{color: home ? 'success' : undefined, icon: home ? 'mdi:home-account' : 'mdi:account-arrow-right', text: x.config.name ?? nameOf(x, id).split(' ')[0],
        detail: home ? tr(x.lang, 'home') : s.state === 'not_home' ? tr(x.lang, 'away') : GONE.includes(s.state) ? tr(x.lang, 'noPlace') : s.state, tap_action: info(id)}]; }},
    lock: {needs: ['entity'], chips(x) { const {config: c, lang} = x, s = x.state(c.entity), name = c.name ?? nameOf(x, c.entity);
      if (c.door && x.state(c.door)?.state === 'on') return [{color: 'error', icon: 'mdi:door-open', text: tr(lang, 'open', {name}), tap_action: info(c.door)}];
      if (!s) return [];
      const chip = {tap_action: info(c.entity), color: 'warning'};
      if (s.state === 'locked') return c.show_locked === false ? [] : [{...chip, section: 'status', color: 'success', icon: 'mdi:lock', text: tr(lang, 'locked', {name})}];
      if (GONE.includes(s.state)) return [{...chip, icon: 'mdi:lock-question', text: tr(lang, 'lockGone', {name})}];
      if (s.state === 'unlocked') return [{...chip, icon: 'mdi:lock-open-variant', text: tr(lang, 'unlocked', {name})}];
      return [{...chip, color: s.state === 'jammed' ? 'error' : 'warning', icon: 'mdi:lock-alert', text: name, detail: x.format(c.entity)}]; }},
    unread: {needs: ['entity'], section: 'status', chips(x) { const {config: c, lang} = x, n = numOf(x.state(c.entity)), all = c.total ? numOf(x.state(c.total)) : null;
      if (n === null || (!n && all === null)) return [];
      return [n ? {color: 'info', icon: 'mdi:email-alert-outline', text: tr(lang, 'unread', {n: x.number(n)}), detail: all !== null ? tr(lang, 'ofN', {n: x.number(all)}) : '', tap_action: info(c.entity)}
        : {icon: 'mdi:email-outline', text: c.name ?? tr(lang, 'inbox'), detail: all ? x.number(all) : tr(lang, 'empty'), tap_action: info(c.entity)}]; }},
    waste: {needs: ['entities'], chips(x) { const {lang, hass} = x, today = dayNo(hass, Date.now());
      // days until the pickup, or its date
      const L = list(x.config.entities).map(e => (isMap(e) ? e : {entity: e})).map(e => { const s = x.state(e.entity)?.state, day = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || '');
        const d = !day ? (/^\s*\d+\s*(\D|$)/.test(s || '') ? parseInt(s) : NaN) : (/T/.test(s) ? dayNo(hass, Date.parse(s)) : Date.UTC(day[1], day[2] - 1, day[3]) / 864e5) - today;
        return {e, d}; }).filter(o => o.d >= 0);
      if (!L.length) return [];
      const d = Math.min(...L.map(o => o.d)), next = L.filter(o => o.d === d);
      return [{section: d <= 1 ? 'today' : 'status', color: d === 0 ? 'error' : d === 1 ? 'warning' : undefined, icon: 'mdi:trash-can-outline',
        text: next.map(o => o.e.name ?? nameOf(x, o.e.entity)).join(' + '), detail: d === 0 ? tr(lang, 'todayL') : d === 1 ? tr(lang, 'tomorrowL') : tr(lang, 'inDays', {n: d}), tap_action: info(next[0].e.entity)}]; }},

    // ---- weather and official warnings
    weather: {needs: ['entity'], section: 'today', chips: weatherChips},
    nina: {section: 'today', chips(x) { const {hass, config: c} = x, K = index(hass).key, E = hass.entities || {}, dwd = !!K['dwd_weather_warnings.sensor.current_warning_level'];
      const slot = id => { const m = /(\d+)$/.exec(id); return m ? m[1] : ''; };
      const part = (id, key) => (K[`nina.sensor.${key}`] || []).find(o => E[o].device_id === E[id].device_id && slot(o) === slot(id));
      return list(c.entities ?? K['nina.binary_sensor.warning']).filter(id => x.state(id)?.state === 'on').flatMap(id => {
        const a = x.state(id).attributes || {}, val = key => { const s = E[id] && x.state(part(id, key)); return isGone(s) ? a[key] : s.state; };
        if (dwd && /wetterdienst|\bdwd\b/i.test(val('sender') || '')) return [];       // the weather chips carry those, with their level
        return [{color: ['severe', 'extreme'].includes(String(val('severity')).toLowerCase()) ? 'error' : 'warning', icon: 'mdi:bullhorn-outline', text: val('headline') || tr(x.lang, 'warning'), tap_action: info(part(id, 'headline') || id)}]; }); }},

    // ---- found by themselves in the whole house
    openings: {chips(x) { const {hass, config: c, lang} = x, kinds = {window: [], door: [], garage_door: []};
      for (const id of index(hass).opening) {
        if ((c.include && !hits(c.include, id)) || hits(c.exclude, id)) continue;
        const s = x.state(id); if (s?.state === 'on') kinds[OPENING[s.attributes.device_class]]?.push({id, room: areaOf(hass, id) || nameOf(x, id), t: s.last_changed});
      }
      return Object.entries(kinds).map(([kind, L]) => summed(x, L.sort((a, b) => Date.parse(a.t) - Date.parse(b.t)),             // the longest open first
        o => ({color: 'warning', icon: {window: 'mdi:window-open-variant', door: 'mdi:door-open', garage_door: 'mdi:garage-open'}[kind], text: tr(lang, `${kind}1`), detail: `${o.room} · ${age(lang, o.t)}`, tap_action: info(o.id)}),
        () => ({color: 'warning', icon: {window: 'mdi:window-open-variant', door: 'mdi:door-open', garage_door: 'mdi:garage-open'}[kind], text: tr(lang, `${kind}N`, {n: L.length}), detail: L.map(o => o.room).join(', '), tap_action: info(L[0].id)}))); }},
    batteries: {chips(x) { const {hass, config: c, lang} = x, low = [], off = [], below = c.below ?? 20, critical = c.critical ?? 10;
      for (const id of index(hass).battery) {
        const e = hass.entities?.[id] || {};
        if (list(c.exclude_platforms ?? ['mobile_app']).includes(e.platform) || hits(c.exclude, id)) continue;
        const s = x.state(id); if (!s) continue;
        const v = numOf(s), name = nameOf(x, id, cleanBattery);
        // unavailable for over 5 minutes: not connected. A restored entity is a leftover of its integration, not a lost device
        if (s.state === 'unavailable') { if (c.offline !== false && !s.attributes.restored && Date.now() - Date.parse(s.last_changed) > 3e5) off.push({id, name}); continue; }
        if (id.startsWith('sensor.')) { if (s.attributes.unit_of_measurement === '%' && v !== null && v < below) low.push({id, name, v}); }
        else if (s.state === 'on' && !hits(c.mains_powered_models, hass.devices?.[e.device_id]?.model || '')) low.push({id, name, v: null});
      }
      low.sort((a, b) => (a.v ?? -1) - (b.v ?? -1)); off.sort((a, b) => a.name.localeCompare(b.name, lang));
      const pct = o => (o.v === null ? '' : `${x.number(o.v)} %`), color = low.some(o => o.v !== null && o.v < critical) ? 'error' : 'warning', icon = 'mdi:battery-alert-variant-outline';
      return [summed(x, off, o => ({color: 'warning', icon: 'mdi:access-point-network-off', text: o.name, detail: tr(lang, 'notConnected'), tap_action: info(o.id)}),
          () => ({color: 'warning', icon: 'mdi:access-point-network-off', text: tr(lang, 'offN', {n: off.length}), detail: `${off[0].name} …`, tap_action: info(off[0].id)})),
        summed(x, low, o => ({color, icon, text: o.name, detail: pct(o), tap_action: info(o.id)}),
          () => ({color, icon, text: tr(lang, 'lowN', {n: low.length}), detail: `${low[0].name} ${pct(low[0])} …`.replace(/\s+/g, ' '), tap_action: info(low[0].id)}))]; }},
    problems: {chips(x) { const {hass, config: c} = x, L = index(hass).problem.filter(id => !hits(c.exclude, id)).map(id => x.state(id)).filter(s => s?.state === 'on');
      // one chip each, leaks, smoke and gas first: none may hide behind another
      const minor = s => s.attributes.device_class === 'problem';
      return L.sort((a, b) => minor(a) - minor(b)).map(s => ({color: minor(s) ? 'warning' : 'error', icon: PROBLEM[s.attributes.device_class], text: nameOf(x, s.entity_id), tap_action: info(s.entity_id)})); }},
    media: {section: 'status', chips(x) { const {hass, config: c} = x, L = index(hass).media.filter(id => !hits(c.exclude, id) && x.state(id)?.state === 'playing');
      if (!L.length) return [];
      const a = x.state(L[0]).attributes, title = a.media_title ? [a.media_title, a.media_artist || a.media_album_name || a.media_series_title].filter(Boolean).join(' · ') : a.app_name || a.source || tr(x.lang, 'playing');
      return [{many: L.length > 1, color: 'info', icon: 'mdi:play-circle-outline', text: nameOf(x, L[0], cleanPlayer), detail: [title, more(L.length)].filter(Boolean).join(' '),
        progress: () => played(a), progress_every: numOf(a.media_duration) * 5, tap_action: info(L[0])}]; }},

    // ---- devices
    // the level of a phone or watch: low while it is off the charger, and for as long as it is on it
    charging: {needs: ['level'], chips(x) { const {config: c, lang} = x, v = numOf(x.state(c.level)); if (v === null) return [];
      const s = c.state ? x.state(c.state)?.state : null, plug = c.charger ? x.state(c.charger) : null, name = c.name ?? nameOf(x, c.level, cleanBattery), detail = `${x.number(v)} %`, tap_action = info(c.level);
      const plugged = plug && !isGone(plug) ? !['none', 'off'].includes(plug.state) : ['charging', 'full', 'on'].includes(s);     // the state also says full or not charging while plugged in
      if (!plugged) return v < (c.below ?? 20) && s !== 'full' ? [{color: v < (c.critical ?? 10) ? 'error' : 'warning', icon: 'mdi:cellphone', text: tr(lang, 'battery', {name}), detail, tap_action}] : [];
      const charging = s === 'charging' || s === 'on' || s === null;
      // a device that stopped reporting says "charging" for good: it counts only if the level moved in the last 6 hours
      if (charging && v < 100) { const key = `${v}|${plug?.last_changed}`;
        const live = source(x, `moves:${c.level}`, q => { if (q.busy || q.key === key || !x.hass.callWS) return;
          q.busy = true;
          callWS(x.hass, {type: 'history/history_during_period', start_time: new Date(Date.now() - 216e5).toISOString(), entity_ids: [c.level], minimal_response: true, no_attributes: true})
            .then(r => new Set((r?.[c.level] || []).map(y => parseFloat(y.s)).filter(y => !isNaN(y))).size > 1, () => true)
            .then(d => { q.busy = false; q.key = key; q.set(d); }); });
        if (!live) return []; }
      return [{section: 'status', icon: 'mdi:cellphone', detail, tap_action, ...(s === 'full' || v >= 100 ? {color: 'success', text: tr(lang, 'charged', {name})}
        : {color: 'info', text: tr(lang, charging ? 'charging' : 'paused', {name}), progress: v})}]; }},
    // a run also covers the trips to the dock: the robot is "docked" then, but its progress stays above 0
    vacuum: {needs: ['entity'], section: 'status', chips(x) { const {config: c, lang} = x, s = x.state(c.entity), pct = c.progress ? numOf(x.state(c.progress)) : null;
      if (!s || !(['cleaning', 'returning'].includes(s.state) || pct > 0)) return [];
      const name = c.name ?? nameOf(x, c.entity), step = c.status && c.status_text?.[x.state(c.status)?.state], back = s.state === 'returning', room = c.room && x.state(c.room);
      return [{color: 'info', icon: 'mdi:robot-vacuum', text: [step ? `${name} ${step}` : tr(lang, back ? 'vacuumBack' : 'vacuum', {name}), pct ? `${Math.round(pct)} %` : ''].filter(Boolean).join(' '),
        detail: step || back || isGone(room) ? '' : x.format(c.room), progress: pct || null, tap_action: info(c.entity)}]; }},
    ups: {chips(x) { const {hass, config: c, lang} = x, K = index(hass).key, E = hass.entities || {};
      return list(c.entity ?? K['nut.sensor.ups_status']).flatMap(id => { const flags = String(x.state(id)?.state || '').split(/\s+/), out = [], tap_action = info(id);
        const of = key => c[key] ?? (K[`nut.sensor.battery_${key}`] || []).find(o => E[o].device_id === E[id]?.device_id);
        if (flags.includes('OB')) { const n = numOf(x.state(of('charge'))), run = x.state(of('runtime')), left = run ? minutes(run) : null;
          out.push({color: 'error', icon: 'mdi:power-plug-off', text: tr(lang, 'onBattery', {n: n === null ? '–' : x.number(n)}), detail: left === null ? '' : tr(lang, 'left', {n: Math.round(left)}), tap_action}); }
        else if (flags.includes('LB')) out.push({color: 'error', icon: 'mdi:battery-alert', text: tr(lang, 'upsLow'), tap_action});
        if (flags.includes('RB')) out.push({color: 'warning', icon: 'mdi:battery-sync', text: tr(lang, 'upsReplace'), tap_action});
        return out; }); }},

    // ---- Home Assistant itself
    updates: {chips(x) { const {config: c, lang} = x, L = index(x.hass).update.filter(id => !hits(c.exclude, id)).map(id => x.state(id)).filter(s => s?.state === 'on'), t = s => s.attributes.title || nameOf(x, s.entity_id);
      return L.length ? [{color: 'info', icon: 'mdi:package-up', text: tr(lang, L.length === 1 ? 'update1' : 'updateN', {n: L.length}), detail: t(L[0]) + (L.length > 1 ? ' …' : ''), tap_action: go('/config/updates')}] : []; }},
    repairs: {chips(x) { const {lang} = x, all = repairs(x), isRestart = i => /restart/i.test(`${i.translation_key || ''} ${i.issue_id || ''}`), dom = i => i.issue_domain || i.domain;
      const rs = all.filter(isRestart), rp = all.filter(i => !isRestart(i)), p = rs[0]?.translation_placeholders || {}, tap_action = go('/config/repairs');
      return [rs.length && {color: 'warning', icon: 'mdi:restart-alert', text: tr(lang, 'restart'), detail: [p.name || p.integration || p.repository || dom(rs[0]), more(rs.length)].filter(Boolean).join(' '), tap_action},
        rp.length && {color: rp.some(i => ['critical', 'error'].includes(i.severity)) ? 'error' : 'warning', icon: 'mdi:wrench-outline', text: tr(lang, rp.length === 1 ? 'repair1' : 'repairN', {n: rp.length}), detail: dom(rp[0]) + (rp.length > 1 ? ' …' : ''), tap_action}]; }},
    integrations: {chips(x) { const {lang} = x, L = Object.values(entries(x)).filter(e => !e.disabled_by && !hits(x.config.exclude, e.domain) && ['setup_error', 'setup_retry', 'failed_unload', 'migration_error'].includes(e.state));
      return L.length ? [{color: 'warning', icon: 'mdi:puzzle-remove-outline', text: tr(lang, L.length === 1 ? 'entry1' : 'entryN', {n: L.length}), detail: [L[0].title || L[0].domain, more(L.length)].filter(Boolean).join(' '),
        tap_action: go(L.length === 1 ? `/config/integrations/integration/${L[0].domain}` : '/config/integrations')}] : []; }},
    notifications: {chips(x) { const L = Object.values(notifications(x));
      return L.length ? [{color: 'info', icon: 'mdi:bell-outline', text: tr(x.lang, L.length === 1 ? 'note1' : 'noteN', {n: L.length}), detail: L[0].title || '', tap_action: {action: 'show-notifications'}}] : []; }},
    backup: {chips(x) { const {hass, config: c, lang} = x, K = index(hass).key, one = (key, k) => x.state(c[key] ?? K[`backup.sensor.${k}`]?.[0]);
      const s = one('entity', 'backup_manager_state')?.state, tap_action = go('/config/backup'), when = t => fmtDate(hass, t, {day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'});
      if (s && !['idle', ...GONE].includes(s)) return [{section: s === 'blocked' ? 'attention' : 'status', color: s === 'blocked' ? 'warning' : 'info', icon: 'mdi:backup-restore', text: tr(lang, TEXT.en[s] ? s : 'create_backup'), tap_action}];
      const ok = Date.parse(one('last_successful', 'last_successful_automatic_backup')?.state), tried = Date.parse(one('last_attempted', 'last_attempted_automatic_backup')?.state);
      if (!isNaN(tried) && (isNaN(ok) || tried > ok)) return [{color: 'error', icon: 'mdi:archive-alert-outline', text: tr(lang, 'backupFailed'), detail: when(tried), tap_action}];
      if (!isNaN(ok) && Date.now() - ok > (c.overdue_after ?? 192) * 36e5) return [{color: 'warning', icon: 'mdi:archive-clock-outline', text: tr(lang, 'backupLate'), detail: tr(lang, 'last', {t: when(ok)}), tap_action}];
      return []; }},
    cloud: {chips(x) { const {hass, lang, config: c} = x, id = c.entity ?? index(hass).key['cloud.binary_sensor.']?.[0], s = id && x.state(id), out = [];
      if (!s) return [];
      if (s.state === 'off') out.push({color: 'warning', icon: 'mdi:cloud-off-outline', text: tr(lang, 'remote'), tap_action: go('/config/cloud')});
      const d = polled(x, 'cloud', 216e5, h => callWS(h, {type: 'cloud/subscription'})), sub = d?.subscription, end = (sub?.current_period_end || d?.plan_renewal_date || 0) * 1e3;
      // ends within 14 days and does not renew itself
      if (end && end - Date.now() < 14 * 864e5 && (d.renewal_active === false || sub?.cancel_at_period_end || (sub?.status && sub.status !== 'active')))
        out.push({color: end < Date.now() ? 'error' : 'warning', icon: 'mdi:cloud-alert', text: tr(lang, end < Date.now() ? 'cloudOver' : 'cloudEnds'), detail: end < Date.now() ? '' : fmtDate(hass, end, {day: '2-digit', month: '2-digit'}), tap_action: go('/config/cloud/account')});
      return out; }},
  };
  // without "chips": everything that finds its entities by itself
  const AUTO = ['openings', 'batteries', 'problems', 'media', 'nina', 'ups', 'updates', 'repairs', 'integrations', 'notifications', 'backup', 'cloud'];

  // ---- chip types of other files: window.statusChips.push({type, chips(ctx)}), before or after this file is loaded ------
  const CUSTOM = new Map(), CARDS = new Set();
  const register = (...defs) => { for (const d of defs) if (d && d.type && typeof d.chips === 'function') CUSTOM.set(String(d.type), d); for (const c of CARDS) c.update(); return CUSTOM.size; };
  const early = Array.isArray(window.statusChips) ? window.statusChips : [];
  early.push = (...defs) => { Array.prototype.push.apply(early, defs); return register(...defs); };
  window.statusChips = early;
  register(...early);

  // ---- the card ----------------------------------------------------------------------------------------------
  const MOON = {new_moon: 'new', waxing_crescent: 'waxing-crescent', first_quarter: 'first-quarter', waxing_gibbous: 'waxing-gibbous', full_moon: 'full', waning_gibbous: 'waning-gibbous', last_quarter: 'last-quarter'};
  const LINE = 'color-mix(in srgb, var(--primary-text-color, #fff) 15%, transparent)';
  const CSS = `
:host { display:block; }
ha-card { display:block; container-type:inline-size; line-height:normal; box-sizing:border-box; -webkit-backdrop-filter:var(--ha-card-backdrop-filter, none); backdrop-filter:var(--ha-card-backdrop-filter, none);
  --sc-ok:var(--success-color, #43a047); --sc-warn:var(--warning-color, #ffa600); --sc-bad:var(--error-color, #db4437); --sc-info:var(--status-chips-info-color, var(--info-color, #039be5)); }
.sb { display:flex; align-items:stretch; gap:28px; padding:18px clamp(14px, 3cqi, 24px); }
[data-a] { cursor:pointer; }
[data-a]:focus-visible { outline:2px solid var(--primary-color); outline-offset:2px; }
.clk, .wx { flex:none; }
@media (hover:hover) { .wx[data-a]:hover { filter:brightness(1.3); } }
.wx { display:flex; }
.clk, .wx .in { display:flex; flex-direction:column; justify-content:space-between; max-height:106px; }   /* as high as three rows of chips, not higher */
.wx, .ch { box-sizing:border-box; }
.sb > * + * { padding-left:28px; border-left:1px solid ${LINE}; }
.clk .t { font-size:56px; font-weight:500; line-height:1; color:var(--status-chips-clock-color, var(--primary-text-color)); font-variant-numeric:tabular-nums; }
.clk .d { font-size:16px; color:var(--secondary-text-color); margin-top:4px; }
.clk .d.g { margin-top:2px; }
.wx .tr { display:flex; align-items:center; gap:10px; }
.wx ha-icon { flex:none; --mdc-icon-size:44px; color:var(--primary-text-color); }
.wx .t { font-size:44px; font-weight:300; color:var(--primary-text-color); line-height:1; font-variant-numeric:tabular-nums; }
.wx .s { font-size:13px; color:var(--secondary-text-color); margin-top:5px; white-space:nowrap; }
.wx .mo { display:flex; align-items:center; gap:12px; margin-top:3px; font-size:13px; color:var(--secondary-text-color); white-space:nowrap; }
.wx .su { display:inline-flex; align-items:center; gap:4px; }
.wx .mo ha-icon { --mdc-icon-size:18px; display:flex; }
.ch { flex:1; min-width:0; display:flex; flex-direction:column; gap:8px; }
.rw { display:flex; flex-wrap:wrap; gap:8px; }
.c { display:inline-flex; align-items:center; gap:6px; box-sizing:border-box; max-width:100%; font-size:13px; padding:6px 12px 6px 10px; border-radius:18px;
     background:color-mix(in srgb, var(--primary-text-color, #fff) 6%, transparent); color:var(--primary-text-color); }
.c[data-a]:hover { background:color-mix(in srgb, var(--primary-text-color, #fff) 11%, transparent); }
.c ha-icon { flex:none; display:flex; --mdc-icon-size:18px; color:var(--secondary-text-color); }
.c .x { min-width:0; overflow-wrap:anywhere; }
.c .m { color:var(--secondary-text-color); }
.c b, .c .m { margin-inline:1px; }
.c.success ha-icon { color:var(--sc-ok); }
.c.warning, .c.warning[data-a]:hover { background:color-mix(in srgb, var(--sc-warn) 16%, transparent); } .c.warning ha-icon { color:var(--sc-warn); }
.c.error, .c.error[data-a]:hover { background:color-mix(in srgb, var(--sc-bad) 20%, transparent); color:color-mix(in srgb, var(--sc-bad) 42%, var(--primary-text-color)); } .c.error ha-icon { color:var(--sc-bad); }
.c.info, .c.info[data-a]:hover { background:var(--status-chips-info-background, color-mix(in srgb, var(--sc-info) 16%, transparent)); } .c.info ha-icon { color:var(--sc-info); }
.c[class][data-a]:hover { filter:brightness(1.12); }
.c.pg { position:relative; overflow:hidden; isolation:isolate; --pc:var(--sc-info); }
.c.pg.warning { --pc:var(--sc-warn); } .c.pg.error { --pc:var(--sc-bad); } .c.pg.success { --pc:var(--sc-ok); }
.c.pg::before { content:''; position:absolute; inset:0 auto 0 0; width:var(--pg); z-index:-1; background:color-mix(in srgb, var(--pc) 22%, transparent); transition:width .6s ease; }
.calm { font-size:13px; color:var(--secondary-text-color); display:flex; align-items:center; gap:6px; min-height:30px; }
.calm ha-icon { display:flex; --mdc-icon-size:18px; color:var(--sc-ok); }
@container (max-width: 860px) {   /* phone: time and weather on top, the chips in full width below */
  .sb { flex-wrap:wrap; justify-content:space-between; gap:14px 12px; }
  .sb > .wx { padding-left:0; border-left:none; }
  .clk .t { font-size:34px; } .clk .d { font-size:12px; }
  .wx .tr { gap:8px; } .wx ha-icon { --mdc-icon-size:26px; } .wx .t { font-size:24px; }
  .wx .s, .wx .mo { font-size:11px; }
  .sb > .ch { flex:1 1 100%; padding-left:0; border-left:none; }
  .sb > * + .ch { padding-top:12px; border-top:1px solid ${LINE}; }
  .rw { gap:6px; }
  .c { font-size:12px; padding:5px 10px 5px 8px; } .c ha-icon { --mdc-icon-size:16px; }
}
`;
  const fail = (key, vars) => { throw new Error(`${TAG}: ${tr(uiLang(), key, vars)}`); };
  function checkConditions(L, i) { for (const c of list(L)) { if (!isMap(c) || !CONDITIONS[c.condition || 'state']) fail('cfgCond', {i, t: c?.condition ?? c}); checkConditions(c.conditions, i); } }
  function normalize(config) {
    const c = {...config};
    if (c.chips !== undefined && !Array.isArray(c.chips)) fail('cfgChips');
    if (c.names !== undefined && !isMap(c.names)) fail('cfgNames');
    c.chips = (c.chips || [...(c.weather ? ['weather'] : []), ...AUTO]).map((e, n) => {
      const chip = isMap(e) ? {...e} : {type: String(e)}, i = n + 1, custom = /^custom:(.+)$/.exec(chip.type || '');
      if (!chip.type && chip.entity) chip.type = 'entity';
      if (custom) return {...chip, custom: custom[1]};
      const T = TYPES[chip.type];
      if (!T) fail('cfgChip', {i, t: chip.type ?? ''});
      if (chip.type === 'weather' && !chip.entity) chip.entity = c.weather;
      for (const k of T.needs || []) { if (chip[k] == null) fail('cfgNeeds', {i, t: chip.type, k}); if (k === 'entities' && !Array.isArray(chip[k])) fail('cfgList', {i, t: chip.type, k}); }
      if (chip.section !== undefined && !SECTIONS.includes(chip.section)) fail('cfgSection', {i});
      checkConditions(chip.visibility, i);
      return chip;
    });
    return c;
  }

  const percent = v => (Number.isFinite(v) ? Math.min(100, Math.max(0, v)) : null);

  class StatusChipsCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode: 'open'});
      this._timer = null; this._seen = new Map(); this._actions = []; this._live = [];
      const act = ev => { const t = ev.target.closest?.('[data-a]'); if (!t) return;
        if (ev.type === 'keydown') { if (ev.key !== 'Enter' && ev.key !== ' ') return; ev.preventDefault(); }
        ev.stopPropagation(); this._run(this._actions[+t.dataset.a]); };
      this.shadowRoot.addEventListener('click', act);
      this.shadowRoot.addEventListener('keydown', act);
    }
    setConfig(config) { this._cfg = normalize(config || {}); if (this._hass) this._render(); }
    getCardSize() { return 3; }
    getGridOptions() { return {columns: 'full', min_columns: 6}; }

    // HA hands over a new hass with every state change of the house: draw only when something this card has read is new
    set hass(h) { const o = this._hass; this._hass = h;
      if (!o || !this._drawn || ['entities', 'devices', 'areas', 'locale', 'language', 'user', 'connection'].some(k => o[k] !== h[k])) { this._render(); return; }
      for (const [id, s] of this._seen) if (h.states[id] !== s) { this._render(); return; } }
    get hass() { return this._hass; }
    connectedCallback() { CARDS.add(this); this._arm(); this._render(); }
    disconnectedCallback() { CARDS.delete(this); clearTimeout(this._timer); clearTimeout(this._moving); this._timer = null; }
    // draw again at every full minute: the clock, "in 12 min", today becoming yesterday
    _arm() { clearTimeout(this._timer);
      this._timer = setTimeout(() => { if (!this.isConnected) return; if (!document.hidden) this._render(); this._arm(); }, 6e4 - Date.now() % 6e4 + 20); }
    // a progress that runs on by itself (a function) only moves its chip's fill between two drawings: 200 steps for a title, 1 to 15 s apart
    _move() { clearTimeout(this._moving); if (!this._live.length) return;
      this._moving = setTimeout(() => { if (!this.isConnected) return;
        if (!document.hidden) this._live.forEach((o, i) => { const p = percent(o.progress()); if (p !== null) this.shadowRoot.querySelector(`[data-live="${i}"]`)?.style.setProperty('--pg', `${p.toFixed(1)}%`); });
        this._move(); }, Math.min(15e3, Math.max(1e3, Math.min(...this._live.map(o => o.progress_every || 5e3))))); }
    // several reasons to draw at once are one drawing
    update() { if (this._due) return; this._due = true; Promise.resolve().then(() => { this._due = false; this._render(); }); }

    _run(tap) {
      if (!tap) return;
      if (tap.action === 'show-notifications') { this.dispatchEvent(new CustomEvent('hass-show-notifications', {bubbles: true, composed: true})); return; }
      if (tap.action === 'more-info') { this.dispatchEvent(new CustomEvent('hass-more-info', {bubbles: true, composed: true, detail: {entityId: tap.entity}})); return; }
      this.dispatchEvent(new CustomEvent('hass-action', {bubbles: true, composed: true, detail: {action: 'tap', config: {tap_action: tap}}}));      // Home Assistant's own actions
    }
    _ctx(config) {
      const card = this, hass = this._hass;
      return {hass, config, card, lang: langOf(hass), now: new Date(), names: this._cfg.names,
        name(id) { return nameOf(this, id); },
        state(id) { const s = hass.states[id]; if (id) card._seen.set(id, s); return s; },          // redraw when it changes
        peek: id => hass.states[id],                                                                 // for values that change all the time: read at most once a minute
        format(id) { const s = this.state(id); return !s || GONE.includes(s.state) ? '–' : hass.formatEntityState ? hass.formatEntityState(s) : s.state; },
        time: t => fmtTime(hass, t), number: (v, dec) => fmtNum(hass, v, dec), callWS: msg => callWS(hass, msg), update: () => card.update()};
    }
    // the chips of one entry; an error in one of them must not take the others along
    _chipsOf(c) {
      const T = c.custom ? CUSTOM.get(c.custom) : TYPES[c.type]; if (!T) return [];
      try { const x = this._ctx(c);
        if (!visible(c, x)) return [];
        return list(T.chips(x)).filter(Boolean).map(o => { const chip = {section: T.section || 'attention', ...o};
          for (const k of ['section', 'icon', 'color']) if (c[k] !== undefined && !(k === 'color' && c.type === 'group')) chip[k] = c[k];
          const own = (chip.many && c.summary_tap_action) || c.tap_action;
          if (own) { chip.tap_action = own.action === 'more-info' && !own.entity ? {...own, entity: chip.tap_action?.entity ?? c.entity} : own;
            if (own.confirmation?.text) chip.tap_action = {...own, confirmation: {...own.confirmation, text: fill(own.confirmation.text, x, {}, c.entity)}}; }
          return chip; });
      } catch (e) { if (!this._told?.has(c)) { (this._told ||= new WeakSet()).add(c); console.error(`${TAG}: chip "${c.custom || c.type}"`, e); } return []; }
    }
    _action(tap) { if (!tap || tap.action === 'none') return ''; this._actions.push(tap); return ` data-a="${this._actions.length - 1}" role="button" tabindex="0"`; }
    _chip(o) {
      const live = typeof o.progress === 'function', p = percent(live ? o.progress() : o.progress);
      if (live && p !== null) this._live.push(o);
      const parts = o.parts || [o.text, ...(o.detail ? [{text: o.detail, muted: true}] : [])];
      const html = parts.filter(q => q != null && q !== '').map(q => (!isMap(q) ? esc(q) : q.bold ? `<b>${esc(q.text)}</b>` : `<span${q.muted ? ' class="m"' : ''}>${esc(q.text)}</span>`)).join(' ');
      return `<div class="c${COLORS.includes(o.color) ? ` ${o.color}` : ''}${p !== null ? ' pg' : ''}"${p !== null ? ` style="--pg:${p.toFixed(1)}%"${live ? ` data-live="${this._live.length - 1}"` : ''}` : ''}${this._action(o.tap_action)}><ha-icon icon="${esc(o.icon || 'mdi:information-outline')}"></ha-icon><span class="x">${html}</span></div>`;
    }
    _clock(x) { const h = this._hass, c = this._cfg, H = zoned(h, Date.now()).hour, name = typeof c.greeting === 'string' ? c.greeting : (h.user?.name || '').split(' ')[0];
      const greet = tr(x.lang, H < 5 || H >= 22 ? 'night' : H < 11 ? 'morning' : H < 18 ? 'day' : 'evening');
      return `<div class="clk"><div class="t">${esc(x.time(Date.now()))}</div><div class="d">${esc(fmtDate(h, Date.now(), {weekday: 'long', day: 'numeric', month: 'long'}))}</div>${c.greeting === false ? '' : `<div class="d g">${esc(greet)}${name ? `, ${esc(name)}` : ''}</div>`}</div>`; }
    _weather(x) { const c = this._cfg, w = x.state(c.weather), a = w?.attributes || {}; if (!w) return '';
      const sun = c.sun === false ? null : x.state(c.sun || 'sun.sun')?.attributes, moon = c.moon && x.state(c.moon);
      const line = L => (L.length ? `<div class="mo">${L.map(([i, t]) => `<span class="su"><ha-icon icon="${i}"></ha-icon>${esc(t)}</span>`).join('')}</div>` : '');
      const text = [x.format(c.weather), a.humidity != null && `${x.number(a.humidity)} %`, a.wind_speed != null && `${x.number(a.wind_speed)} ${a.wind_speed_unit || 'km/h'}`].filter(Boolean).join(' · ');
      return `<div class="wx"${this._action(c.weather_tap_action || info(c.weather))}><div class="in"><div class="tr"><ha-icon icon="${wxIcon(w.state)}"></ha-icon><div class="t">${a.temperature != null ? `${x.number(a.temperature, 1)}°` : '–'}</div></div><div class="s">${esc(text)}</div>${
        sun ? line([['mdi:weather-sunset-up', x.time(sun.next_rising)], ['mdi:weather-sunset-down', x.time(sun.next_setting)]].filter(([, t]) => t !== '–')) : ''}${
        isGone(moon) ? '' : line([[`mdi:moon-${MOON[moon.state] || 'waning-crescent'}`, x.format(c.moon)]])}</div></div>`; }
    _render() {
      if (!this._cfg || !this._hass || !this.isConnected) return;
      const c = this._cfg, root = this.shadowRoot, x = this._ctx({});
      this._seen = new Map(); this._actions = []; this._live = []; this._drawn = true;
      if (!root.firstChild) root.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`;
      const rows = {status: [], today: [], attention: []};
      for (const e of c.chips) for (const o of this._chipsOf(e)) (rows[o.section] || rows.attention).push(o);
      const left = (c.clock ? this._clock(x) : '') + (c.weather && c.current_weather !== false ? this._weather(x) : '');
      const row = (name, L) => (L.length ? `<div class="rw" data-row="${name}">${L.map(o => this._chip(o)).join('')}</div>` : '');
      const calm = c.quiet_text === false ? '' : `<div class="rw" data-row="attention"><span class="calm"><ha-icon icon="mdi:check-circle-outline"></ha-icon>${esc(typeof c.quiet_text === 'string' ? c.quiet_text : tr(x.lang, 'quiet'))}</span></div>`;
      const t = document.createElement('template');
      t.innerHTML = `<div class="sb">${left}<div class="ch">${c.rows === 1 ? row('all', [...rows.attention, ...rows.today, ...rows.status]) || calm
        : row('status', rows.status) + row('today', rows.today) + (row('attention', rows.attention) || calm)}</div></div>`;
      morph(root.querySelector('ha-card'), t.content);
      this._move();
    }

    static getStubConfig(h) { const w = Object.keys(h?.states || {}).find(id => id.startsWith('weather.')); return {clock: true, ...(w ? {weather: w} : {})}; }
    static getConfigForm() {
      const b = name => ({name, selector: {boolean: {}}});
      const L = {en: {clock: 'Time and date', weather: 'Weather', sun: 'Sun', moon: 'Moon phase', quiet_text: 'Text when nothing needs attention', chips: 'Chips (empty: found by themselves)'},
        de: {clock: 'Uhrzeit und Datum', weather: 'Wetter', sun: 'Sonne', moon: 'Mondphase', quiet_text: 'Text, wenn nichts zu tun ist', chips: 'Chips (leer: finden sich selbst)'}};
      return {schema: [b('clock'), {name: 'weather', selector: {entity: {domain: 'weather'}}}, {name: 'moon', selector: {entity: {domain: 'sensor'}}}, {name: 'quiet_text', selector: {text: {}}}, {name: 'chips', selector: {object: {}}}],
        computeLabel: s => (L[baseLang(uiLang())] || L.en)[s.name] || s.name};
    }
  }
  if (!customElements.get(TAG)) customElements.define(TAG, StatusChipsCard);
  window.customCards = window.customCards || [];
  if (!window.customCards.some(c => c.type === TAG)) window.customCards.push({type: TAG, name: 'Status Chips Card', preview: true, documentationURL: REPO,
    description: 'Chips that appear only while they matter: open windows, low batteries, updates, weather for today and tomorrow, and your own.'});
  // exported for the tests
  window.StatusChipsCard = {VERSION, TEXT, TYPES, SRC, IX, midnight, zoned};
  console.info(`%c STATUS-CHIPS-CARD %c ${VERSION} `, 'background:#7e57c2;color:#fff;font-weight:700', 'background:#333;color:#fff');
})();
