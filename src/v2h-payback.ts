export interface V2hVsBatteryInput {
  /** EV usable battery capacity available for home backup (kWh). */
  evUsableKwh: number;
  /** Installed cost of bidirectional V2H charger + home integration kit (USD). */
  v2hInstalledUsd: number;
  /** Installed cost of equivalent stationary whole-home LFP battery (USD). */
  stationaryBatteryInstalledUsd: number;
  /** Stationary battery capacity in kWh. */
  stationaryBatteryKwh: number;
  /** Utility peak-to-off-peak TOU spread ($/kWh). */
  touSpreadUsdPerKwh: number;
  /** Daily kWh shifted for TOU arbitrage (0 if outage-backup only). */
  dailyArbitrageKwh: number;
  /** Federal / state incentive rate (e.g. 0.30 for 30% Residential Clean Energy Credit on eligible stationary storage). */
  stationaryTaxCreditRate?: number;
}

export interface V2hVsBatteryComparison {
  v2hCostPerKwhUsd: number;
  stationaryNetInstalledUsd: number;
  stationaryCostPerKwhUsd: number;
  annualTouSavingsUsd: number;
  stationaryPaybackYears: number | null;
  v2hPaybackYears: number | null;
  upfrontSavingsWithV2hUsd: number;
}

export function compareV2hVsStationaryBattery(
  input: V2hVsBatteryInput
): V2hVsBatteryComparison {
  const creditRate = input.stationaryTaxCreditRate ?? 0.3;
  const stationaryNetInstalledUsd = Math.round(
    input.stationaryBatteryInstalledUsd * (1 - creditRate)
  );
  const v2hCostPerKwhUsd = Number(
    (input.v2hInstalledUsd / Math.max(1, input.evUsableKwh)).toFixed(2)
  );
  const stationaryCostPerKwhUsd = Number(
    (stationaryNetInstalledUsd / Math.max(1, input.stationaryBatteryKwh)).toFixed(2)
  );
  const annualTouSavingsUsd = Math.round(
    input.dailyArbitrageKwh * input.touSpreadUsdPerKwh * 330
  );

  const stationaryPaybackYears =
    annualTouSavingsUsd > 0
      ? Number((stationaryNetInstalledUsd / annualTouSavingsUsd).toFixed(1))
      : null;
  const v2hPaybackYears =
    annualTouSavingsUsd > 0
      ? Number((input.v2hInstalledUsd / annualTouSavingsUsd).toFixed(1))
      : null;

  return {
    v2hCostPerKwhUsd,
    stationaryNetInstalledUsd,
    stationaryCostPerKwhUsd,
    annualTouSavingsUsd,
    stationaryPaybackYears,
    v2hPaybackYears,
    upfrontSavingsWithV2hUsd: stationaryNetInstalledUsd - input.v2hInstalledUsd,
  };
}
