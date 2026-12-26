import type { SVGProps } from 'react';

/** Available with every license — one of the 15 free Crisp Motion Icons. */
export interface MotionTerminalProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  /** Rendered width and height in pixels (default 24). */
  size?: number | string;
  /** Stroke width on the 24×24 grid (default 1.5). */
  strokeWidth?: number;
  /** "hover" plays the motion while hovered; "loop" plays it continuously. */
  trigger?: 'hover' | 'loop';
}

const css = `.cmi-terminal .cmi-s0{stroke-dasharray:1}
.cmi-terminal .cmi-s1{stroke-dasharray:1}
.cmi-terminal:hover .cmi-s0,.cmi-terminal[data-motion=loop] .cmi-s0{animation:cmi-terminal-window 2.2s cubic-bezier(.22,1,.36,1) 0s infinite normal both}
.cmi-terminal:hover .cmi-s1,.cmi-terminal[data-motion=loop] .cmi-s1{animation:cmi-terminal-type 2.2s cubic-bezier(.22,1,.36,1) 0s infinite normal both}
.cmi-terminal:hover .cmi-s2,.cmi-terminal[data-motion=loop] .cmi-s2{animation:cmi-terminal-cursor 1.4s steps(1,end) 0s infinite normal}
@keyframes cmi-terminal-window{0%{stroke-dashoffset:1}22%{stroke-dashoffset:.45}36%,100%{stroke-dashoffset:0}}
@keyframes cmi-terminal-type{0%{stroke-dashoffset:1;transform:translateX(0)}25%{stroke-dashoffset:0;transform:translateX(0)}60%,100%{stroke-dashoffset:0;transform:translateX(0)}}
@keyframes cmi-terminal-cursor{0%,100%{opacity:1}25%{opacity:1}30%{opacity:0}40%{opacity:1}50%{opacity:0}60%{opacity:1}70%{opacity:0}80%{opacity:1}}
@media (prefers-reduced-motion:reduce){.cmi-terminal *{animation:none!important}}`;

/**
 * Terminal — The window draws in, the prompt is typed and the cursor blinks.
 */
export function MotionTerminal({ size = 24, strokeWidth = 1.5, trigger = 'hover', className, ...props }: MotionTerminalProps) {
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
      className={['cmi', 'cmi-terminal', className].filter(Boolean).join(' ')}
      data-motion={trigger}
      aria-hidden={labelled ? undefined : true}
      {...props}
    >
      <style>{css}</style>
      <rect className="cmi-s0" pathLength="1" x="3" y="4.5" width="18" height="15" rx="2.8"/>
      <path className="cmi-s1" pathLength="1" d="m7.2 9.8 2.8 2.7-2.8 2.7"/>
      <path className="cmi-s2" d="M12.4 15.2h4.4"/>
    </svg>
  );
}

export default MotionTerminal;
