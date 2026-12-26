import type { SVGProps } from 'react';

/** Available with every license — one of the 15 free Crisp Motion Icons. */
export interface MotionTrendingUpProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  /** Rendered width and height in pixels (default 24). */
  size?: number | string;
  /** Stroke width on the 24×24 grid (default 1.5). */
  strokeWidth?: number;
  /** "hover" plays the motion while hovered; "loop" plays it continuously. */
  trigger?: 'hover' | 'loop';
}

const css = `.cmi-trending-up .cmi-s0{stroke-dasharray:1}
.cmi-trending-up:hover .cmi-s0,.cmi-trending-up[data-motion=loop] .cmi-s0{animation:cmi-trending-up-trace 1.8s cubic-bezier(.22,1,.36,1) 0s infinite normal both}
.cmi-trending-up:hover .cmi-s1,.cmi-trending-up[data-motion=loop] .cmi-s1{animation:cmi-trending-up-kick 1.8s cubic-bezier(.3,1.3,.5,1) 0s infinite normal both}
@keyframes cmi-trending-up-trace{0%{stroke-dashoffset:1}55%,100%{stroke-dashoffset:0}}
@keyframes cmi-trending-up-kick{0%,45%{transform:translate(0,0);opacity:.35}62%{transform:translate(1px,-1.4px);opacity:1}78%,100%{transform:translate(0,0);opacity:1}}
@media (prefers-reduced-motion:reduce){.cmi-trending-up *{animation:none!important}}`;

/**
 * Trending Up — The zigzag line draws left to right and the arrowhead kicks upward.
 */
export function MotionTrendingUp({ size = 24, strokeWidth = 1.5, trigger = 'hover', className, ...props }: MotionTrendingUpProps) {
  const labelled = Boolean(props['aria-label'] || props['aria-labelledby']);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={['cmi', 'cmi-trending-up', className].filter(Boolean).join(' ')}
      data-motion={trigger}
      aria-hidden={labelled ? undefined : true}
      {...props}
    >
      <style>{css}</style>
      <path className="cmi-s0" pathLength="1" d="M3.5 17.5 9 12l3.5 3.5L20.5 7"/>
      <path className="cmi-s1" d="M15.5 7h5v5"/>
    </svg>
  );
}

export default MotionTrendingUp;
