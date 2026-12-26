<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Rendered width and height in pixels (default 24). */
    size?: number | string;
    /** Stroke width on the 24×24 grid (default 1.5). */
    strokeWidth?: number;
    /** "hover" plays the motion while hovered; "loop" plays it continuously. */
    trigger?: 'hover' | 'loop';
  }>(),
  { size: 24, strokeWidth: 1.5, trigger: 'hover' },
);
</script>

<template>
  <!-- Lightning Bolt — The bolt strikes with a fast flicker and a recoil. -->
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="['cmi', 'cmi-lightning-bolt']"
    :data-motion="trigger"
    aria-hidden="true"
  >
    <path class="cmi-s0" d="M13.5 3 4.5 13.5h6L10.5 21l9-10.5h-6z"/>
  </svg>
</template>

<style>
.cmi-lightning-bolt .cmi-s0{transform-box:view-box;transform-origin:12px 12px}
.cmi-lightning-bolt:hover .cmi-s0,.cmi-lightning-bolt[data-motion=loop] .cmi-s0{animation:cmi-lightning-bolt-zap 2s cubic-bezier(.22,1,.36,1) 0s infinite normal both}
@keyframes cmi-lightning-bolt-zap{0%{transform:scale(.92) rotate(-3deg);opacity:.35}8%{transform:scale(1.12) rotate(2deg);opacity:1}16%{transform:scale(1) rotate(0);opacity:.55}24%{transform:scale(1.1) rotate(-1deg);opacity:1}34%{transform:scale(1);opacity:1}60%{transform:scale(1);opacity:1}68%{transform:scale(1.08);opacity:.5}78%,100%{transform:scale(1);opacity:1}}
@media (prefers-reduced-motion:reduce){.cmi-lightning-bolt *{animation:none!important}}
</style>
