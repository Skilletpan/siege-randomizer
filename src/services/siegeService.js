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
      SiegeStore.weapons[weaponKey] = new Weapon(categoryKey, weaponKey);
    });
  });
  console.debug(toRaw(SiegeStore.weapons));
}
