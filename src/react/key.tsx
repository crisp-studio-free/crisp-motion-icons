import type { SVGProps } from 'react';

/** Available with every license — one of the 15 free Crisp Motion Icons. */
export interface MotionKeyProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  /** Rendered width and height in pixels (default 24). */
  size?: number | string;
  /** Stroke width on the 24×24 grid (default 1.5). */
  strokeWidth?: number;
  /** "hover" plays the motion while hovered; "loop" plays it continuously. */
  trigger?: 'hover' | 'loop';
}

const css = `.cmi-key .cmi-s0{transform-box:view-box;transform-origin:7.1px 16.9px;stroke-dasharray:1}
.cmi-key .cmi-s1{transform-box:view-box;transform-origin:7.1px 16.9px}
.cmi-key .cmi-s2{transform-box:view-box;transform-origin:7.1px 16.9px}
.cmi-key .cmi-s3{transform-box:view-box;transform-origin:7.1px 16.9px}
.cmi-key .cmi-s4{transform-box:view-box;transform-origin:7.1px 16.9px}
.cmi-key:hover .cmi-s0,.cmi-key[data-motion=loop] .cmi-s0{animation:cmi-key-turn-draw 2.2s cubic-bezier(.45,.05,.25,1) 0s infinite normal both}
.cmi-key:hover .cmi-s1,.cmi-key[data-motion=loop] .cmi-s1{animation:cmi-key-turn 2.2s cubic-bezier(.45,.05,.25,1) 0s infinite normal}
.cmi-key:hover .cmi-s2,.cmi-key[data-motion=loop] .cmi-s2{animation:cmi-key-turn 2.2s cubic-bezier(.45,.05,.25,1) 0s infinite normal}
.cmi-key:hover .cmi-s3,.cmi-key[data-motion=loop] .cmi-s3{animation:cmi-key-turn 2.2s cubic-bezier(.45,.05,.25,1) 0s infinite normal}
.cmi-key:hover .cmi-s4,.cmi-key[data-motion=loop] .cmi-s4{animation:cmi-key-turn 2.2s cubic-bezier(.45,.05,.25,1) 0s infinite normal}
@keyframes cmi-key-turn-draw{0%{stroke-dashoffset:1;transform:rotate(0)}20%{stroke-dashoffset:0;transform:rotate(0)}50%{transform:rotate(-32deg)}68%{transform:rotate(10deg)}82%{transform:rotate(-4deg)}100%{stroke-dashoffset:0;transform:rotate(0)}}
@keyframes cmi-key-turn{0%,20%{transform:rotate(0)}50%{transform:rotate(-32deg)}68%{transform:rotate(10deg)}82%{transform:rotate(-4deg)}100%{transform:rotate(0)}}
@media (prefers-reduced-motion:reduce){.cmi-key *{animation:none!important}}`;

/**
 * Key — The key turns on its bow as if opening a lock and springs back.
 */
export function MotionKey({ size = 24, strokeWidth = 1.5, trigger = 'hover', className, ...props }: MotionKeyProps) {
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
      className={['cmi', 'cmi-key', className].filter(Boolean).join(' ')}
      data-motion={trigger}
      aria-hidden={labelled ? undefined : true}
      {...props}
    >
      <style>{css}</style>
      <circle className="cmi-s0" pathLength="1" cx="7.1" cy="16.9" r="4.2"/>
      <circle className="cmi-s1" cx="7.1" cy="16.9" r="1.1"/>
      <path className="cmi-s2" d="M10.1 13.9 20.2 3.8"/>
      <path className="cmi-s3" d="M16.4 7.6l2.3 2.3"/>
      <path className="cmi-s4" d="M18.7 5.3l2.1 2.1"/>
    </svg>
  );
}

export default MotionKey;
