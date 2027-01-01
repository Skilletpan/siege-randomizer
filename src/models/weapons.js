// Data imports
import { WEAPONS } from '@/data';

/** A Weapon available to a Siege operator. */
export default class Weapon {
  // Instance properties
  #categoryKey;
  #weaponKey;

  /**
   * Creates a new Weapon instance.
   *
   * @param {string} categoryKey The key of the weapon class of the weapon.
   * @param {string} weaponKey   The key of the weapon.
   */
  constructor(categoryKey, weaponKey) {
    this.#categoryKey = categoryKey;
    this.#weaponKey = weaponKey;
  }

  /** @type {string} The full key of the weapon. */
  get key() { return `${this.#categoryKey}.${this.#weaponKey}`; }

  /** @type {string} The key of the weapon class of the weapon. */
  get categoryKey() { return this.#categoryKey; }

  /** @type {string} The display name of the weapon class of the weapon. */
  get categoryName() { return WEAPONS[this.#categoryKey].name; }

  /** @type {string} The key of the weapon. */
  get weaponKey() { return this.#weaponKey; }

  /** @type {string} The display name of the weapon. */
  get weaponName() { return WEAPONS[this.#categoryKey].weapons[this.#weaponKey]; }
}
