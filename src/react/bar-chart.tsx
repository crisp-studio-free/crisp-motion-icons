import type { SVGProps } from 'react';

/** Available with every license — one of the 15 free Crisp Motion Icons. */
export interface MotionBarChartProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  /** Rendered width and height in pixels (default 24). */
  size?: number | string;
  /** Stroke width on the 24×24 grid (default 1.5). */
  strokeWidth?: number;
  /** "hover" plays the motion while hovered; "loop" plays it continuously. */
  trigger?: 'hover' | 'loop';
}

const css = `.cmi-bar-chart .cmi-s0{transform-box:view-box;transform-origin:6.4px 20px}
.cmi-bar-chart .cmi-s1{transform-box:view-box;transform-origin:12px 20px}
.cmi-bar-chart .cmi-s2{transform-box:view-box;transform-origin:17.6px 20px}
.cmi-bar-chart:hover .cmi-s0,.cmi-bar-chart[data-motion=loop] .cmi-s0{animation:cmi-bar-chart-rise 1.5s cubic-bezier(.34,1.4,.5,1) 0s infinite normal both}
.cmi-bar-chart:hover .cmi-s1,.cmi-bar-chart[data-motion=loop] .cmi-s1{animation:cmi-bar-chart-rise 1.5s cubic-bezier(.34,1.4,.5,1) 0.14s infinite normal both}
.cmi-bar-chart:hover .cmi-s2,.cmi-bar-chart[data-motion=loop] .cmi-s2{animation:cmi-bar-chart-rise 1.5s cubic-bezier(.34,1.4,.5,1) 0.28s infinite normal both}
@keyframes cmi-bar-chart-rise{0%{transform:scaleY(.14)}55%{transform:scaleY(1.1)}78%,100%{transform:scaleY(1)}}
@media (prefers-reduced-motion:reduce){.cmi-bar-chart *{animation:none!important}}`;

/**
 * Bar Chart — Three bars rise from the baseline one after another and settle.
 */
export function MotionBarChart({ size = 24, strokeWidth = 1.5, trigger = 'hover', className, ...props }: MotionBarChartProps) {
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
      className={['cmi', 'cmi-bar-chart', className].filter(Boolean).join(' ')}
      data-motion={trigger}
      aria-hidden={labelled ? undefined : true}
      {...props}
    >
      <style>{css}</style>
      <rect className="cmi-s0" x="4.6" y="12.5" width="3.6" height="7.5" rx="1.1"/>
      <rect className="cmi-s1" x="10.2" y="8.5" width="3.6" height="11.5" rx="1.1"/>
      <rect className="cmi-s2" x="15.8" y="4" width="3.6" height="16" rx="1.1"/>
    </svg>
  );
}

export default MotionBarChart;
