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
  <!-- Sparkles — The four sparkles twinkle at different beats, largest first. -->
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
    :class="['cmi', 'cmi-sparkles']"
    :data-motion="trigger"
    aria-hidden="true"
  >
    <path class="cmi-s0" d="M9.5 4c0.6 2.31 3.19 4.89 5.5 5.5-3.19 0.6 -4.89 3.19 -5.5 5.5-0.6 -2.31 -3.19 -4.89 -5.5 -5.53.19 -0.6 4.89 -3.19 5.5 -5.5Z"/>
    <path class="cmi-s1" d="M17.5 12.5c0.28 1.05 1.45 2.23 2.5 2.5-1.45 0.28 -2.23 1.45 -2.5 2.5-0.28 -1.05 -1.45 -2.23 -2.5 -2.51.45 -0.28 2.23 -1.45 2.5 -2.5Z"/>
    <path class="cmi-s2" d="M18.7 4c0.2 0.76 1.04 1.6 1.8 1.8-1.04 0.2 -1.6 1.04 -1.8 1.8-0.2 -0.76 -1.04 -1.6 -1.8 -1.81.04 -0.2 1.6 -1.04 1.8 -1.8Z"/>
    <circle class="cmi-s3" cx="5" cy="18.6" r="0.9"/>
  </svg>
</template>

<style>
.cmi-sparkles .cmi-s0{transform-box:view-box;transform-origin:9.7px 9.7px}
.cmi-sparkles .cmi-s1{transform-box:view-box;transform-origin:17.5px 15px}
.cmi-sparkles .cmi-s2{transform-box:view-box;transform-origin:18.7px 5.8px}
.cmi-sparkles .cmi-s3{transform-box:view-box;transform-origin:5px 18.6px}
.cmi-sparkles:hover .cmi-s0,.cmi-sparkles[data-motion=loop] .cmi-s0{animation:cmi-sparkles-twinkle 2s cubic-bezier(.22,1,.36,1) 0s infinite normal both}
.cmi-sparkles:hover .cmi-s1,.cmi-sparkles[data-motion=loop] .cmi-s1{animation:cmi-sparkles-twinkle 2s cubic-bezier(.22,1,.36,1) 0.22s infinite normal both}
.cmi-sparkles:hover .cmi-s2,.cmi-sparkles[data-motion=loop] .cmi-s2{animation:cmi-sparkles-twinkle 2s cubic-bezier(.22,1,.36,1) 0.44s infinite normal both}
.cmi-sparkles:hover .cmi-s3,.cmi-sparkles[data-motion=loop] .cmi-s3{animation:cmi-sparkles-dot 2s cubic-bezier(.22,1,.36,1) 0.66s infinite normal}
@keyframes cmi-sparkles-twinkle{0%{transform:scale(.25) rotate(-25deg);opacity:.1}40%{transform:scale(1.18) rotate(8deg);opacity:1}65%{transform:scale(.92) rotate(0);opacity:.95}85%,100%{transform:scale(1) rotate(0);opacity:1}}
@keyframes cmi-sparkles-dot{0%,20%{transform:scale(.4);opacity:.2}45%{transform:scale(1.3);opacity:1}70%,100%{transform:scale(1);opacity:1}}
@media (prefers-reduced-motion:reduce){.cmi-sparkles *{animation:none!important}}
</style>
