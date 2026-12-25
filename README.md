# Status Chips Card

A status bar for Home Assistant dashboards. Its chips appear only while they matter: an open window, a low battery, a
waiting update, rain this afternoon. When nothing needs you, it says "All quiet".

<img src="images/bar-dark.png" alt="Status bar with time, weather and three rows of chips, dark theme" width="860">

<details><summary>Light theme and phone</summary>

<img src="images/bar-light.png" alt="The same status bar in a light theme" width="860">

<img src="images/phone-dark.png" alt="The status bar at phone width" width="330">
</details>

<sub>The previews use made-up data.</sub>

- **Works without a list of entities:** windows, batteries, problems, updates, repairs, backups and more find themselves.
- **Three rows:** status, today and tomorrow, needs attention. Empty rows are left out.
- **Weather you can decide on:** one chip per day with the temperature range and up to three things that matter, each with
  its hours: "Tomorrow −2…6° · Frost until 08:00".
- **Your own chips** from any entity, a group of entities or a running job, without templates. Other cards and
  integrations can add chip types.
- Every chip opens what is behind it. Follows your theme, number and time format. English and German texts built in, other
  languages use English.
- Visual editor for every option, in English and German.
- One JavaScript file, no build step, no dependencies.

<!-- ha-marketplace:exclude-start -->
## Installation

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Cataclysm&repository=status-chips-card&category=plugin)

### Marketplace (Home Assistant 2026.11 and later)

1. Click the button above, or go to **Settings** → **Marketplace** → **Add from link**, enter
   `Cataclysm/status-chips-card` and select **Add**.
2. Install **Status Chips Card**, then reload the browser.

The Marketplace adds the dashboard resource for you. On older Home Assistant versions with HACS, add the repository
under HACS → ⋮ → **Custom repositories** with type **Dashboard**.

### Manual

1. Copy `status-chips-card.js` to `/config/www/status-chips-card.js`.
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/status-chips-card.js` as **JavaScript module**.
3. Reload the browser.
<!-- ha-marketplace:exclude-end -->

## Quick start

```yaml
type: custom:status-chips-card
clock: true
weather: weather.home
```

Without `chips` the card shows the weather and everything that finds itself. To choose, list the chips; they appear in this
order inside their rows:

```yaml
type: custom:status-chips-card
clock: true
weather: weather.home
chips:
  - type: person
    entity: person.alex
  - type: lock
    entity: lock.front_door
    door: binary_sensor.front_door
  - weather
  - type: openings
    exclude: [binary_sensor.dishwasher_door]
  - type: batteries
    below: 15
  - updates
  - entity: binary_sensor.cellar_leak
    state: "on"
    name: Water in the cellar
    icon: mdi:water-alert
    color: error
```

## Card options

| Option | Default | Description |
| --- | --- | --- |
| `chips` | all that find themselves | The chips, see below. An entry is a type (`updates`) or a map with `type`. |
| `clock` | `false` | Time, date and a greeting at the left. |
| `greeting` | the user's first name | Name in the greeting, `false` for no greeting. |
| `weather` | | Weather entity: the current weather beside the chips, and the entity of the `weather` chip. |
| `current_weather` | `true` | `false`: use `weather` for the chip only. |
| `sun` | `sun.sun` | Sunrise and sunset under the weather, `false` for none. |
| `moon` | | The sensor of the Moon integration. |
| `weather_tap_action` | more info | What a tap on the current weather does. |
| `quiet_text` | "All quiet" | Shown when nothing needs attention. `false` hides it. |
| `names` | | Shorter names for the chips, see [below](#shorter-names). |
| `rows` | `3` | `1` puts all chips in one row, the urgent ones first. |

## Options of every chip

| Option | Description |
| --- | --- |
| `section` | The row: `status`, `today` or `attention`. Every type has a fitting default. |
| `icon`, `color` | `color` is `error`, `warning`, `info` or `success`. |
| `tap_action` | Any [Home Assistant action](https://www.home-assistant.io/dashboards/actions/). `confirmation.text` may contain placeholders. |
| `summary_tap_action` | For chips that sum up several things ("3 windows open"): the action then. |
| `visibility` | Conditions as on any card, all that Home Assistant offers. |

## Chips that find themselves

| Type | Shows | Options |
| --- | --- | --- |
| `openings` | Open windows, doors and garage doors, with the room and since when | `include`, `exclude` |
| `batteries` | Low batteries, and battery devices that have been unavailable for over 5 minutes | `below` (20), `critical` (10, red), `exclude`, `exclude_platforms` (`[mobile_app]`), `mains_powered_models` (their low-battery flag is ignored), `offline` (`true`) |
| `problems` | Leak, smoke, gas, carbon monoxide, safety and problem sensors that are on, one chip each | `exclude` |
| `media` | What is playing; the chip fills up with the playing time (not for radio, which has no length) | `exclude` |
| `updates` | Waiting updates | `exclude` |
| `repairs` | Open repairs, and a needed restart | |
| `integrations` | Integrations that failed to start | `exclude` (domains) |
| `notifications` | Notifications; a tap opens the drawer | |
| `backup` | Automatic backup running, failed or overdue | `overdue_after` (hours, 192), `entity`, `last_successful`, `last_attempted` |
| `cloud` | Home Assistant Cloud: remote access lost, subscription ending | `entity` |
| `ups` | [Network UPS Tools](https://www.home-assistant.io/integrations/nut/): power failure with the time left, low or worn battery | `entity` (status data), `charge`, `runtime` |
| `nina` | Civil protection warnings of the [NINA](https://www.home-assistant.io/integrations/nina/) integration (Germany) | `entities` |

Lists such as `exclude` take entity ids. `*` stands for any text, and `/…/` is a regular expression. Entities hidden in
Home Assistant are always left out.

`repairs`, `integrations` and the end of the `cloud` subscription need an administrator; for other users they stay away.

### Shorter names

Those chips use the names from Home Assistant. `names` on the card shortens them:

```yaml
names:
  media_player.sony_kd_49: TV                      # an entity id or a name, * stands for any text
  "/^Window sensor \\((.+)\\)/": Window $1         # a regular expression replaces what it matches
```

## Chips for your devices

| Type | Shows | Options |
| --- | --- | --- |
| `person` | Home, away or the zone | `entity`, `name` |
| `lock` | Locked (status); open, unlocked, jammed or unavailable (needs attention) | `entity`, `door` (its contact sensor), `name`, `show_locked` (`true`) |
| `unread` | Unread mail | `entity`, `total`, `name` |
| `waste` | The next pickup; today and tomorrow move to the second row | `entities`: a list of `entity` and `name`. The state is a date or the days left. |
| `charging` | Phone or watch: low while off the charger, its level while on it | `level`, `state`, `charger`, `name`, `below` (20), `critical` (10) |
| `job` | A running appliance with its progress as the chip's fill | see below |
| `vacuum` | A cleaning run with progress and room | `entity`, `name`, `progress`, `room`, `status` with `status_text` (a map from a state to your words) |

`job` shows while its entity is `on`, `run`, `running`, `cleaning` or `printing`, or while your own `state` condition holds:

```yaml
- type: job
  entity: switch.washing_machine
  name: Washing machine
  icon: mdi:washing-machine
  progress: sensor.washing_machine_progress
  end: sensor.washing_machine_end        # or remaining: a sensor with the time left
```

`text` and `detail` change its words, with the placeholders `{name}`, `{progress}` and `{end}`.

## Weather

`- weather` shows one chip for today and one for tomorrow (`days: 1` for today only). It starts with the temperature range
and names up to three things: frost, snow, rain, gusts from 50 km/h and a UV index from 6, each with its hours. If nothing
is notable, it says "dry". `entity` sets another weather entity than the card's.

With the [DWD weather warnings](https://www.home-assistant.io/integrations/dwd_weather_warnings/) integration (Germany),
official warnings come first and replace the matching part of the forecast. `warnings` takes a list of its sensors, or
`false`.

## Your own chips

**One entity.** Without a condition the chip shows while the entity is available.

```yaml
- type: entity                       # may be left out
  entity: sensor.attic_temperature
  above: 35                          # or below, state, state_not (one value or a list)
  name: Attic
  detail: "{state}"
  icon: mdi:thermometer-high
  color: warning
```

`text` replaces the name, `progress` is a sensor from 0 to 100 that fills the chip.

**Several entities, one chip.** The chip appears when the condition holds for at least one of them.

```yaml
- type: group
  state_not: connected
  text: "{name} offline"
  detail: "{more}"
  color: error
  entities:
    - entity: sensor.access_point_1
      name: Access point 1
    - sensor.access_point_2
```

An entity can have a `name`, `color`, `visibility` and condition of its own; the worst colour wins. `text_one` and
`detail_one` are used when only one matches.

**Placeholders**

| Placeholder | Meaning |
| --- | --- |
| `{name}`, `{state}` | The entity's name and state, as Home Assistant shows it |
| `{sensor.x}`, `{sensor.x:attribute}` | State or attribute of any entity |
| `{sensor.x\|time}`, `{…\|age}`, `{…\|int}` | As a time of day, as the time since the last change, as a whole number |
| `{n}`, `{names}`, `{more}` | In a group: how many, all names, "+2" for those not named |

## Chip types of other files

Another card, an integration or a small file of your own can add chip types. The order of loading does not matter:

```js
window.statusChips = window.statusChips || [];
window.statusChips.push({
  type: 'tides',
  chips(ctx) {
    const next = ctx.state(ctx.config.entity);
    if (!next) return [];
    return {section: 'today', color: 'info', icon: 'mdi:waves', text: 'High tide', detail: ctx.time(next.state)};
  },
});
```

```yaml
- type: custom:tides
  entity: sensor.next_high_tide
```

A published example is the reminder chip of [CalDAV Reminders](https://github.com/Cataclysm/ha-caldav-reminders)
(`custom:caldav-reminders`).

Give the type a `name` and a `schema`, and the visual editor offers it with fields of its own. The schema is a list of fields
as in Home Assistant's forms; `label` and `helper` are a text or one per language:

```js
  name: 'Tides',
  schema: [{name: 'entity', label: {en: 'Next high tide', de: 'Nächstes Hochwasser'}, selector: {entity: {domain: 'sensor'}}}],
```

`chips(ctx)` runs at every redraw and returns one chip, a list of chips or an empty list. A chip is plain data: `text`,
`detail`, `icon`, `color`, `section`, `progress` (0 to 100, or a function that returns it if it runs on by itself) and `tap_action`. The card escapes the texts.

| `ctx` | |
| --- | --- |
| `hass`, `config`, `lang`, `now` | Home Assistant, the chip's own YAML, the language, the time |
| `state(id)` | A state object. The card redraws when it changes. |
| `peek(id)` | The same without redrawing, for values that change all the time. The card redraws every minute anyway. |
| `format(id)`, `time(date)`, `number(value, decimals)` | Text in the user's format |
| `name(id)` | The entity's name, shortened by the card's `names` |
| `callWS(message)`, `update()` | Ask Home Assistant, then redraw |

## Theme variables

| Variable | Default | Description |
| --- | --- | --- |
| `--status-chips-clock-color` | `--primary-text-color` | The time |
| `--status-chips-info-color` | `--info-color` | Icon and fill of `info` chips |
| `--status-chips-info-background` | made from the colour | Background of `info` chips |

The other colours are the theme's `--success-color`, `--warning-color` and `--error-color`.

## Development

```sh
npm install
npm test
```

The tests run the card in [jsdom](https://github.com/jsdom/jsdom) with a fake Home Assistant and a fixed date.

`tests/test-design.mjs` checks the design rules these cards share with the other Cataclysm cards: one type scale, colours from
the theme with a default, clickable things that light up under the pointer, nothing nudged into place by pixels.

## Licence

[MIT](LICENSE)
