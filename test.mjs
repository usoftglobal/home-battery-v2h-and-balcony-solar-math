import assert from "node:assert/strict";
import { calculateBackupRuntime } from "./src/backup-runtime.ts";
import { compareV2hVsStationaryBattery } from "./src/v2h-payback.ts";

const rt = calculateBackupRuntime({
  nameplateWh: 6144,
  averageLoadWatts: 450,
  peakSurgeWatts: 2400,
  inverterContinuousWatts: 7200,
  inverterSurgeWatts: 10800,
});
assert.equal(rt.usableAcWh, 4866);
assert.equal(rt.passesContinuousCheck, true);
assert.equal(rt.passesSurgeCheck, true);
assert.ok(rt.estimatedRuntimeHours > 9.5 && rt.estimatedRuntimeHours < 10.5);

const cmp = compareV2hVsStationaryBattery({
  evUsableKwh: 75,
  v2hInstalledUsd: 6200,
  stationaryBatteryInstalledUsd: 15000,
  stationaryBatteryKwh: 13.5,
  touSpreadUsdPerKwh: 0.28,
  dailyArbitrageKwh: 10,
});
assert.equal(cmp.stationaryNetInstalledUsd, 10500);
assert.ok(cmp.v2hCostPerKwhUsd < 100);
assert.ok(cmp.upfrontSavingsWithV2hUsd > 4000);

console.log("All home battery & V2H math tests passed.");
