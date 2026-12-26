import type { SVGProps } from 'react';

/** Available with every license — one of the 15 free Crisp Motion Icons. */
export interface MotionLockProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  /** Rendered width and height in pixels (default 24). */
  size?: number | string;
  /** Stroke width on the 24×24 grid (default 1.5). */
  strokeWidth?: number;
  /** "hover" plays the motion while hovered; "loop" plays it continuously. */
  trigger?: 'hover' | 'loop';
}

const css = `.cmi-lock .cmi-s0{transform-box:view-box;transform-origin:12px 15.5px}
.cmi-lock:hover .cmi-s1,.cmi-lock[data-motion=loop] .cmi-s1{animation:cmi-lock-lock 2s cubic-bezier(.5,0,.3,1) 0s infinite normal both}
.cmi-lock:hover .cmi-s0,.cmi-lock[data-motion=loop] .cmi-s0{animation:cmi-lock-thunk 2s cubic-bezier(.22,1,.36,1) 0s infinite normal}
.cmi-lock:hover .cmi-s2,.cmi-lock[data-motion=loop] .cmi-s2{animation:cmi-lock-blink 2s linear 0s infinite normal}
.cmi-lock:hover .cmi-s3,.cmi-lock[data-motion=loop] .cmi-s3{animation:cmi-lock-blink 2s linear 0s infinite normal}
@keyframes cmi-lock-lock{0%{transform:translateY(-1.8px)}30%{transform:translateY(-1.8px)}48%{transform:translateY(.4px)}60%{transform:translateY(0)}72%{transform:translateY(.2px)}85%,100%{transform:translateY(0)}}
@keyframes cmi-lock-thunk{0%,42%{transform:scale(1)}54%{transform:scale(1.035)}66%,100%{transform:scale(1)}}
@keyframes cmi-lock-blink{0%,55%{opacity:1}65%{opacity:.3}75%{opacity:1}85%{opacity:.3}95%,100%{opacity:1}}
@media (prefers-reduced-motion:reduce){.cmi-lock *{animation:none!important}}`;

/**
 * Lock — The shackle snaps down into the body and the keyhole blinks.
 */
export function MotionLock({ size = 24, strokeWidth = 1.5, trigger = 'hover', className, ...props }: MotionLockProps) {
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
      className={['cmi', 'cmi-lock', className].filter(Boolean).join(' ')}
      data-motion={trigger}
      aria-hidden={labelled ? undefined : true}
      {...props}
    >
      <style>{css}</style>
      <rect className="cmi-s0" x="4.5" y="10.5" width="15" height="10" rx="2.8"/>
      <path className="cmi-s1" d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>
      <circle className="cmi-s2" cx="12" cy="14.3" r="1.15"/>
      <path className="cmi-s3" d="M12 15.5v1.9"/>
    </svg>
  );
}

export default MotionLock;
