import type { SVGProps } from 'react';

/** Available with every license — one of the 15 free Crisp Motion Icons. */
export interface MotionActivityPulseProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  /** Rendered width and height in pixels (default 24). */
  size?: number | string;
  /** Stroke width on the 24×24 grid (default 1.5). */
  strokeWidth?: number;
  /** "hover" plays the motion while hovered; "loop" plays it continuously. */
  trigger?: 'hover' | 'loop';
}

const css = `.cmi-activity-pulse .cmi-s0{transform-box:view-box;transform-origin:10px 12px;stroke-dasharray:1}
.cmi-activity-pulse:hover .cmi-s0,.cmi-activity-pulse[data-motion=loop] .cmi-s0{animation:cmi-activity-pulse-beat 1.8s cubic-bezier(.22,1,.36,1) 0s infinite normal both}
@keyframes cmi-activity-pulse-beat{0%{stroke-dashoffset:1;transform:scale(1)}40%{stroke-dashoffset:0;transform:scale(1)}46%{transform:scale(1.06)}52%{transform:scale(1)}58%{transform:scale(1.05)}66%,100%{stroke-dashoffset:0;transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.cmi-activity-pulse *{animation:none!important}}`;

/**
 * Activity Pulse — The heartbeat trace sweeps across the line, then the pulse hits twice.
 */
export function MotionActivityPulse({ size = 24, strokeWidth = 1.5, trigger = 'hover', className, ...props }: MotionActivityPulseProps) {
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
      className={['cmi', 'cmi-activity-pulse', className].filter(Boolean).join(' ')}
      data-motion={trigger}
      aria-hidden={labelled ? undefined : true}
      {...props}
    >
      <style>{css}</style>
      <path className="cmi-s0" pathLength="1" d="M2.6 12h3.7l2.4-6.2 4.2 12.4 2.6-6.2h5.9"/>
    </svg>
  );
}

export default MotionActivityPulse;
