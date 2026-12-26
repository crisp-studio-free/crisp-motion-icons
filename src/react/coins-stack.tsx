import type { SVGProps } from 'react';

/** Available with every license — one of the 15 free Crisp Motion Icons. */
export interface MotionCoinsStackProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  /** Rendered width and height in pixels (default 24). */
  size?: number | string;
  /** Stroke width on the 24×24 grid (default 1.5). */
  strokeWidth?: number;
  /** "hover" plays the motion while hovered; "loop" plays it continuously. */
  trigger?: 'hover' | 'loop';
}

const css = `.cmi-coins-stack .cmi-s1{transform-box:view-box;transform-origin:10px 14px}
.cmi-coins-stack .cmi-s2{transform-box:view-box;transform-origin:10px 14px}
.cmi-coins-stack:hover .cmi-s0,.cmi-coins-stack[data-motion=loop] .cmi-s0{animation:cmi-coins-stack-drop 2.2s cubic-bezier(.34,1.4,.5,1) 0s infinite normal both}
.cmi-coins-stack:hover .cmi-s1,.cmi-coins-stack[data-motion=loop] .cmi-s1{animation:cmi-coins-stack-flip 2.2s cubic-bezier(.45,.05,.25,1) 0.15s infinite normal}
.cmi-coins-stack:hover .cmi-s2,.cmi-coins-stack[data-motion=loop] .cmi-s2{animation:cmi-coins-stack-flip 2.2s cubic-bezier(.45,.05,.25,1) 0.15s infinite normal}
@keyframes cmi-coins-stack-drop{0%{transform:translateY(-2px);opacity:0}40%{transform:translateY(0);opacity:1}55%{transform:translateY(.4px)}70%,100%{transform:translateY(0);opacity:1}}
@keyframes cmi-coins-stack-flip{0%,12%{transform:scaleX(1)}34%{transform:scaleX(-1)}56%{transform:scaleX(1)}100%{transform:scaleX(1)}}
@media (prefers-reduced-motion:reduce){.cmi-coins-stack *{animation:none!important}}`;

/**
 * Coins Stack — The back coin drops into place and the front coin flips on its edge.
 */
export function MotionCoinsStack({ size = 24, strokeWidth = 1.5, trigger = 'hover', className, ...props }: MotionCoinsStackProps) {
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
      className={['cmi', 'cmi-coins-stack', className].filter(Boolean).join(' ')}
      data-motion={trigger}
      aria-hidden={labelled ? undefined : true}
      {...props}
    >
      <style>{css}</style>
      <path className="cmi-s0" d="M10.09 7.8A5.2 5.2 0 1 1 16.17 14.56"/>
      <circle className="cmi-s1" cx="10" cy="14" r="6.2"/>
      <circle className="cmi-s2" cx="10" cy="14" r="2.8"/>
    </svg>
  );
}

export default MotionCoinsStack;
