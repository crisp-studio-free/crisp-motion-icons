import type { SVGProps } from 'react';

/** Available with every license — one of the 15 free Crisp Motion Icons. */
export interface MotionBellBadgeProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  /** Rendered width and height in pixels (default 24). */
  size?: number | string;
  /** Stroke width on the 24×24 grid (default 1.5). */
  strokeWidth?: number;
  /** "hover" plays the motion while hovered; "loop" plays it continuously. */
  trigger?: 'hover' | 'loop';
}

const css = `.cmi-bell-badge .cmi-s0{transform-box:view-box;transform-origin:12px 4.5px}
.cmi-bell-badge .cmi-s1{transform-box:view-box;transform-origin:12px 18.5px}
.cmi-bell-badge .cmi-s2{transform-box:view-box;transform-origin:18.9px 5.1px}
.cmi-bell-badge:hover .cmi-s0,.cmi-bell-badge[data-motion=loop] .cmi-s0{animation:cmi-bell-badge-ring 1.8s cubic-bezier(.45,.05,.25,1) 0s infinite normal}
.cmi-bell-badge:hover .cmi-s1,.cmi-bell-badge[data-motion=loop] .cmi-s1{animation:cmi-bell-badge-clap 1.8s cubic-bezier(.45,.05,.25,1) 0.04s infinite normal}
.cmi-bell-badge:hover .cmi-s2,.cmi-bell-badge[data-motion=loop] .cmi-s2{animation:cmi-bell-badge-badge 1.8s cubic-bezier(.22,1,.36,1) 0s infinite normal}
@keyframes cmi-bell-badge-ring{0%{transform:rotate(0)}12%{transform:rotate(14deg)}26%{transform:rotate(-12deg)}40%{transform:rotate(9deg)}54%{transform:rotate(-6deg)}68%{transform:rotate(3deg)}80%{transform:rotate(-1deg)}90%,100%{transform:rotate(0)}}
@keyframes cmi-bell-badge-clap{0%,10%{transform:rotate(0)}24%{transform:rotate(-10deg)}40%{transform:rotate(8deg)}56%{transform:rotate(-5deg)}70%,100%{transform:rotate(0)}}
@keyframes cmi-bell-badge-badge{0%,20%{transform:scale(1)}32%{transform:scale(1.45)}48%{transform:scale(.95)}62%{transform:scale(1.15)}76%,100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.cmi-bell-badge *{animation:none!important}}`;

/**
 * Bell Badge — The bell rings on its crown, the clapper swings and the badge pops.
 */
export function MotionBellBadge({ size = 24, strokeWidth = 1.5, trigger = 'hover', className, ...props }: MotionBellBadgeProps) {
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
      className={['cmi', 'cmi-bell-badge', className].filter(Boolean).join(' ')}
      data-motion={trigger}
      aria-hidden={labelled ? undefined : true}
      {...props}
    >
      <style>{css}</style>
      <path className="cmi-s0" d="M4 18.5c1.15-1.3 1.9-3.5 1.9-8.6a5.3 5.3 0 0 1 10.6 0c0 5.1.75 7.3 1.9 8.6Z"/>
      <path className="cmi-s1" d="M9.3 19.7a2.1 2.1 0 0 0 3.8 0"/>
      <circle className="cmi-s2" cx="18.9" cy="5.1" r="2.3"/>
    </svg>
  );
}

export default MotionBellBadge;
