/**
 * Domänenklasse für eine überwachte Büro-Pflanze.
 *
 * Designprinzipien:
 *  - Reines JavaScript, KEINE Abhängigkeit zu Vue/Pinia → in Tests & Services nutzbar.
 *  - Unveränderlich nach außen: Änderungen erzeugen über `withUpdates()` eine NEUE Instanz.
 *    Das macht Zustandsänderungen im Store nachvollziehbar und vermeidet Seiteneffekte.
 *  - Werte werden beim Erzeugen normalisiert (Clamping 0–100 %) und können über
 *    `validate()` geprüft werden.
 */

export const PERCENT_MIN = 0
export const PERCENT_MAX = 100

/**
 * @typedef {Object} PlantLocation
 * @property {string} room   Raum im ECM-Büro, z. B. "Open Space"
 * @property {string} [spot] Genauerer Standort, z. B. "Arbeitsplatz 3, Fensterbank"
 */

/**
 * @typedef {Object} MoistureRange
 * @property {number} min Untere Grenze des Wohlfühlbereichs der Art (in %)
 * @property {number} max Obere Grenze des Wohlfühlbereichs der Art (in %)
 */

/**
 * @typedef {Object} PlantData
 * @property {string} id
 * @property {string} name                  Deutscher Trivialname, z. B. "Bogenhanf"
 * @property {string} botanicalName         z. B. "Sansevieria trifasciata"
 * @property {PlantLocation} location
 * @property {number} moisture              Aktuelle Bodenfeuchte in % (0–100)
 * @property {number} battery               Sensor-Akkustand in % (0–100)
 * @property {MoistureRange} moistureRange  Artspezifischer Soll-Bereich
 * @property {string|null} [sensorId]       Kennung des (simulierten) Sensors, null = kein Sensor
 * @property {string|null} [lastWateredAt]  ISO-8601-Zeitstempel der letzten Bewässerung
 * @property {string} [notes]               Freitext, z. B. Pflegehinweise
 */

/**
 * Begrenzt einen Wert auf den Prozentbereich 0–100.
 * @param {number} value
 * @returns {number}
 */
export function clampPercent(value) {
  const n = Number(value)
  if (Number.isNaN(n)) return PERCENT_MIN
  return Math.min(PERCENT_MAX, Math.max(PERCENT_MIN, n))
}

export class Plant {
  /** @param {PlantData} data */
  constructor(data) {
    this.id = String(data.id)
    this.name = data.name
    this.botanicalName = data.botanicalName ?? ''
    this.location = { room: data.location?.room ?? '', spot: data.location?.spot ?? '' }
    this.moisture = clampPercent(data.moisture)
    this.battery = clampPercent(data.battery)
    this.moistureRange = {
      min: clampPercent(data.moistureRange?.min ?? 30),
      max: clampPercent(data.moistureRange?.max ?? 60),
    }
    this.sensorId = data.sensorId ?? null
    this.lastWateredAt = data.lastWateredAt ?? null
    this.notes = data.notes ?? ''
  }

  /**
   * Fabrikmethode für Rohdaten (Mock-Daten, später evtl. API/LocalStorage).
   * @param {PlantData} json
   * @returns {Plant}
   */
  static fromJSON(json) {
    return new Plant(json)
  }

  /** @returns {PlantData} Serialisierbare Kopie (z. B. für Persistenz oder Export). */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      botanicalName: this.botanicalName,
      location: { ...this.location },
      moisture: this.moisture,
      battery: this.battery,
      moistureRange: { ...this.moistureRange },
      sensorId: this.sensorId,
      lastWateredAt: this.lastWateredAt,
      notes: this.notes,
    }
  }

  /**
   * Erzeugt eine NEUE Instanz mit geänderten Feldern (Immutable Update).
   * @param {Partial<PlantData>} patch
   * @returns {Plant}
   */
  withUpdates(patch) {
    return new Plant({
      ...this.toJSON(),
      ...patch,
      location: { ...this.location, ...patch.location },
      moistureRange: { ...this.moistureRange, ...patch.moistureRange },
    })
  }

  /** @returns {boolean} true, wenn der Pflanze ein (simulierter) Sensor zugeordnet ist. */
  get hasSensor() {
    return this.sensorId !== null
  }

  /** @returns {string} Lesbarer Standort, z. B. "Open Space · Arbeitsplatz 3". */
  get locationLabel() {
    return [this.location.room, this.location.spot].filter(Boolean).join(' · ')
  }

  /**
   * Prüft die fachliche Konsistenz der Instanz.
   * @returns {{ valid: boolean, errors: string[] }}
   */
  validate() {
    const errors = []

    if (!this.id) errors.push('id darf nicht leer sein.')
    if (!this.name || !this.name.trim()) errors.push('name darf nicht leer sein.')
    if (!this.location.room) errors.push('location.room darf nicht leer sein.')
    if (this.moistureRange.min >= this.moistureRange.max) {
      errors.push('moistureRange.min muss kleiner als moistureRange.max sein.')
    }
    if (this.lastWateredAt !== null && Number.isNaN(Date.parse(this.lastWateredAt))) {
      errors.push('lastWateredAt muss ein gültiger ISO-8601-Zeitstempel oder null sein.')
    }

    return { valid: errors.length === 0, errors }
  }
}
