export interface BackupRuntimeInput {
  /** Nameplate LFP battery capacity in Watt-hours (Wh). */
  nameplateWh: number;
  /** Depth of discharge / usable reserve ratio (typically 0.90 for LFP). */
  usableRatio?: number;
  /** AC inverter conversion efficiency (typically 0.85..0.92). */
  inverterEfficiency?: number;
  /** Inverter idle / standby self-consumption in Watts (typically 15W..60W). */
  inverterIdleWatts?: number;
  /** Average continuous AC load in Watts. */
  averageLoadWatts: number;
  /** Peak simultaneous starting surge load in Watts. */
  peakSurgeWatts: number;
  /** Rated continuous AC output of the battery inverter in Watts. */
  inverterContinuousWatts: number;
  /** Rated peak surge AC output of the battery inverter in Watts. */
  inverterSurgeWatts: number;
}

export interface BackupRuntimeResult {
  usableAcWh: number;
  effectiveDrawWatts: number;
  estimatedRuntimeHours: number;
  passesContinuousCheck: boolean;
  passesSurgeCheck: boolean;
}

/**
 * Calculate realistic AC backup runtime accounting for LFP reserve,
 * inverter conversion efficiency, and idle tare draw.
 */
export function calculateBackupRuntime(
  input: BackupRuntimeInput
): BackupRuntimeResult {
  const usableRatio = input.usableRatio ?? 0.9;
  const eff = input.inverterEfficiency ?? 0.88;
  const idleW = input.inverterIdleWatts ?? 35;

  const usableDcWh = input.nameplateWh * usableRatio;
  const usableAcWh = Math.round(usableDcWh * eff);
  const effectiveDrawWatts = Math.max(1, input.averageLoadWatts + idleW);
  const estimatedRuntimeHours = Number((usableAcWh / effectiveDrawWatts).toFixed(2));

  return {
    usableAcWh,
    effectiveDrawWatts,
    estimatedRuntimeHours,
    passesContinuousCheck: input.averageLoadWatts <= input.inverterContinuousWatts,
    passesSurgeCheck: input.peakSurgeWatts <= input.inverterSurgeWatts,
  };
}
