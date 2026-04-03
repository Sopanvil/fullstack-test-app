<script setup lang="ts">
import { appIconMap, type AppIconName } from './icons/svg-icons';

withDefaults(
  defineProps<{
    name: AppIconName;
    size?: number;
    iconClass?: string;
  }>(),
  { size: 16 },
);
</script>

<template>
  <component
    :is="appIconMap[name]"
    :size="size"
    :class="iconClass"
    aria-hidden="true"
  />
</template>
