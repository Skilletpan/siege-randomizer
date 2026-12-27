// Package imports
import { defineStore } from 'pinia';
import { ref } from 'vue';

export default defineStore('siege', () => {
  /**
   * The weapons available to operators.
   *
   * @type {import('vue').Ref<Record<string, import('@/models').Weapon>>}
   */
  const weapons = ref({});

  return {
    weapons
  };
});
