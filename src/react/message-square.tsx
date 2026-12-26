import type { SVGProps } from 'react';

/** Available with every license — one of the 15 free Crisp Motion Icons. */
export interface MotionMessageSquareProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  /** Rendered width and height in pixels (default 24). */
  size?: number | string;
  /** Stroke width on the 24×24 grid (default 1.5). */
  strokeWidth?: number;
  /** "hover" plays the motion while hovered; "loop" plays it continuously. */
  trigger?: 'hover' | 'loop';
}

const css = `.cmi-message-square .cmi-s0{transform-box:view-box;transform-origin:12px 12px}
.cmi-message-square .cmi-s1{stroke-dasharray:1}
.cmi-message-square .cmi-s2{stroke-dasharray:1}
.cmi-message-square:hover .cmi-s0,.cmi-message-square[data-motion=loop] .cmi-s0{animation:cmi-message-square-bubble 2.2s cubic-bezier(.34,1.4,.5,1) 0s infinite normal both}
.cmi-message-square:hover .cmi-s1,.cmi-message-square[data-motion=loop] .cmi-s1{animation:cmi-message-square-write1 2.2s cubic-bezier(.22,1,.36,1) 0s infinite normal both}
.cmi-message-square:hover .cmi-s2,.cmi-message-square[data-motion=loop] .cmi-s2{animation:cmi-message-square-write2 2.2s cubic-bezier(.22,1,.36,1) 0s infinite normal both}
@keyframes cmi-message-square-bubble{0%{transform:translateY(1px) scale(.9);opacity:.35}35%{transform:translateY(0) scale(1.03);opacity:1}55%{transform:translateY(-.5px) scale(1)}75%{transform:translateY(0) scale(1)}100%{transform:translateY(0) scale(1);opacity:1}}
@keyframes cmi-message-square-write1{0%{stroke-dashoffset:1}30%{stroke-dashoffset:1}60%,100%{stroke-dashoffset:0}}
@keyframes cmi-message-square-write2{0%{stroke-dashoffset:1}45%{stroke-dashoffset:1}78%,100%{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.cmi-message-square *{animation:none!important}}`;

/**
 * Message Square — The bubble floats in with a bounce and its two lines are written.
 */
export function MotionMessageSquare({ size = 24, strokeWidth = 1.5, trigger = 'hover', className, ...props }: MotionMessageSquareProps) {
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
      className={['cmi', 'cmi-message-square', className].filter(Boolean).join(' ')}
      data-motion={trigger}
      aria-hidden={labelled ? undefined : true}
      {...props}
    >
      <style>{css}</style>
      <path className="cmi-s0" d="M6 4h12a3 3 0 0 1 3 3v7.5a3 3 0 0 1-3 3h-1v3.5l-4.5-3.5H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z"/>
      <path className="cmi-s1" pathLength="1" d="M7.5 8.5h9"/>
      <path className="cmi-s2" pathLength="1" d="M7.5 12h6"/>
    </svg>
  );
}

export default MotionMessageSquare;
