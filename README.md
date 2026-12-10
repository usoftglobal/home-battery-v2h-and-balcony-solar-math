# Home Battery, V2H Bidirectional EV & Balcony Solar Math

Zero-dependency TypeScript formulas for calculating realistic **usable AC backup runtime** (incorporating LFP reserve, AC inverter efficiency, and idle tare draw), comparing **V2H bidirectional EV chargers vs stationary whole-home batteries**, and sizing essential backup circuits.

These are the transparent reference formulas powering **[Grid & Cell](https://gridandcell.com)** — an independent home energy hardware comparison hub covering balcony solar kits, V2H bidirectional EV chargers, whole-home LFP batteries, portable power stations, and transfer switches.

## Interactive Calculators & Hardware Guides

- **Backup Power Runtime Calculator:** [gridandcell.com/tools/backup-runtime](https://gridandcell.com/tools/backup-runtime)
- **V2H vs Whole-Home Battery ROI Calculator:** [gridandcell.com/tools/v2h-vs-battery](https://gridandcell.com/tools/v2h-vs-battery)
- **Full Home Energy Catalog (20 Systems):** [gridandcell.com/catalog](https://gridandcell.com/catalog)
- **Side-by-Side Battery & Inverter Comparison:** [gridandcell.com/compare](https://gridandcell.com/compare)
- **Best Plug-In Balcony Solar Kits:** [gridandcell.com/best/balcony-solar-kits](https://gridandcell.com/best/balcony-solar-kits)
- **Best V2H Bidirectional EV Chargers:** [gridandcell.com/best/v2h-bidirectional-ev-chargers](https://gridandcell.com/best/v2h-bidirectional-ev-chargers)

## 1. Realistic AC Backup Runtime Formula

Dividing nameplate watt-hours by appliance watts overstates runtime by 20%–35% because it ignores LFP reserve floor, DC-to-AC inverter conversion loss, and inverter standby tare draw:

$$T_{\text{hours}} = \frac{\text{Wh}_{\text{nameplate}} \times \eta_{\text{usable}} \times \eta_{\text{inverter}}}{P_{\text{load}} + P_{\text{idle}}}$$

| Parameter | Typical Value | Notes |
| :--- | :--- | :--- |
| $\eta_{\text{usable}}$ | `0.90` | Standard LFP reserve / BMS protection floor |
| $\eta_{\text{inverter}}$ | `0.85–0.92` | DC-to-AC efficiency under partial residential load |
| $P_{\text{idle}}$ | `15W–60W` | Split-phase 240V inverters draw higher standby tare than 120V units |

## 2. V2H Bidirectional EV vs Stationary LFP Battery Economics

```ts
import {
  calculateBackupRuntime,
  compareV2hVsStationaryBattery,
} from "./src/index.ts";

const runtime = calculateBackupRuntime({
  nameplateWh: 6144,
  averageLoadWatts: 450,
  peakSurgeWatts: 2400,
  inverterContinuousWatts: 7200,
  inverterSurgeWatts: 10800,
});

const roi = compareV2hVsStationaryBattery({
  evUsableKwh: 75,
  v2hInstalledUsd: 6200,
  stationaryBatteryInstalledUsd: 15000,
  stationaryBatteryKwh: 13.5,
  touSpreadUsdPerKwh: 0.28,
  dailyArbitrageKwh: 10,
});
```

## Running Tests

Requires Node.js 22.6+ (native TypeScript stripping):

```bash
node test.mjs
```

## License

MIT — free to use in solar, EV, and home energy engineering calculators.
