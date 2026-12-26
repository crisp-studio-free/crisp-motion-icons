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
  <!-- Cloud Upload — The arrow lifts up out of the cloud, fades, and starts again. -->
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
    :class="['cmi', 'cmi-cloud-upload']"
    :data-motion="trigger"
    aria-hidden="true"
  >
    <path class="cmi-s0" d="M7.7 19h8.9a3.8 3.8 0 0 0 .99-7.47 6 6 0 0 0-11.99-.29 4.2 4.2 0 0 0 2.1 7.76Z"/>
    <path class="cmi-s1" d="M12 15.2v-4.6"/>
    <path class="cmi-s2" d="m9.6 12.7 2.4-2.4 2.4 2.4"/>
  </svg>
</template>

<style>
.cmi-cloud-upload:hover .cmi-s0,.cmi-cloud-upload[data-motion=loop] .cmi-s0{animation:cmi-cloud-upload-bob 1.8s cubic-bezier(.45,.05,.25,1) 0s infinite normal}
.cmi-cloud-upload:hover .cmi-s1,.cmi-cloud-upload[data-motion=loop] .cmi-s1{animation:cmi-cloud-upload-rise 1.8s cubic-bezier(.22,1,.36,1) 0s infinite normal}
.cmi-cloud-upload:hover .cmi-s2,.cmi-cloud-upload[data-motion=loop] .cmi-s2{animation:cmi-cloud-upload-rise 1.8s cubic-bezier(.22,1,.36,1) 0s infinite normal}
@keyframes cmi-cloud-upload-bob{0%{transform:translateY(0)}50%{transform:translateY(.6px)}100%{transform:translateY(0)}}
@keyframes cmi-cloud-upload-rise{0%{transform:translateY(1.6px);opacity:0}25%{transform:translateY(0);opacity:1}60%{transform:translateY(-1.8px);opacity:1}80%{transform:translateY(-2.6px);opacity:0}100%{transform:translateY(1.6px);opacity:0}}
@media (prefers-reduced-motion:reduce){.cmi-cloud-upload *{animation:none!important}}
</style>
