/**
 * Zentrale Status-Konstanten (Ampel-Logik).
 *
 * Werden von ThresholdEvaluator (Bewertung), plantStore (Zustand) und
 * StatusBadge/MetricBar (Darstellung) gemeinsam genutzt. So gibt es genau
 * EINE Stelle, an der gültige Status-Werte definiert sind.
 *
 * @readonly
 * @enum {string}
 */
export const STATUS = Object.freeze({
  OK: 'ok',
  WARNING: 'warning',
  CRITICAL: 'critical',
  /** Noch nicht bewertet / keine Daten / Sensor nicht vorhanden. */
  NEUTRAL: 'neutral',
})

/** Alle gültigen Status-Werte – z. B. für Prop-Validatoren. */
export const STATUS_VALUES = Object.freeze(Object.values(STATUS))

/**
 * Schweregrad je Status. Höher = dringender.
 * NEUTRAL hat den niedrigsten Rang, damit ein echter Befund ihn immer überschreibt.
 */
export const STATUS_SEVERITY = Object.freeze({
  [STATUS.NEUTRAL]: 0,
  [STATUS.OK]: 1,
  [STATUS.WARNING]: 2,
  [STATUS.CRITICAL]: 3,
})

/** Deutsche Standard-Labels für die UI. */
export const STATUS_LABELS = Object.freeze({
  [STATUS.OK]: 'In Ordnung',
  [STATUS.WARNING]: 'Warnung',
  [STATUS.CRITICAL]: 'Kritisch',
  [STATUS.NEUTRAL]: 'Keine Bewertung',
})

/**
 * @param {string} value
 * @returns {boolean}
 */
export function isValidStatus(value) {
  return STATUS_VALUES.includes(value)
}

/**
 * Liefert den dringendsten Status aus einer Liste (z. B. Feuchte + Batterie → Gesamtstatus).
 * Ungültige Werte werden ignoriert. Leere Liste → NEUTRAL.
 *
 * @param {string[]} statuses
 * @returns {string}
 */
export function worstStatus(statuses) {
  return statuses
    .filter(isValidStatus)
    .reduce(
      (worst, current) => (STATUS_SEVERITY[current] > STATUS_SEVERITY[worst] ? current : worst),
      STATUS.NEUTRAL,
    )
}
