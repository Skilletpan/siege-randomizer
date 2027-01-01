// Package imports
import { toRaw } from 'vue';

// Project imports
import { Weapon } from '@/models';
import { useSiegeStore } from '@/stores';

// Data imports
import { WEAPONS } from '@/data';

export function registerSiegeObjects() {
  // Stores
  const SiegeStore = useSiegeStore();

  // Register weapons
  Object.entries(WEAPONS).forEach(([categoryKey, { weapons }]) => {
    Object.keys(weapons).forEach((weaponKey) => {
      const weapon = new Weapon(categoryKey, weaponKey);
      SiegeStore.weapons[weapon.key] = weapon;
    });
  });
  console.debug(toRaw(SiegeStore.weapons));
}
