import type { SVGProps } from 'react';

/** Available with every license — one of the 15 free Crisp Motion Icons. */
export interface MotionShieldCheckProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  /** Rendered width and height in pixels (default 24). */
  size?: number | string;
  /** Stroke width on the 24×24 grid (default 1.5). */
  strokeWidth?: number;
  /** "hover" plays the motion while hovered; "loop" plays it continuously. */
  trigger?: 'hover' | 'loop';
}

const css = `.cmi-shield-check .cmi-s0{transform-box:view-box;transform-origin:12px 11.5px;stroke-dasharray:1}
.cmi-shield-check .cmi-s1{stroke-dasharray:1}
.cmi-shield-check:hover .cmi-s0,.cmi-shield-check[data-motion=loop] .cmi-s0{animation:cmi-shield-check-shield 2.2s cubic-bezier(.22,1,.36,1) 0s infinite normal both}
.cmi-shield-check:hover .cmi-s1,.cmi-shield-check[data-motion=loop] .cmi-s1{animation:cmi-shield-check-check 2.2s cubic-bezier(.22,1,.36,1) 0s infinite normal both}
@keyframes cmi-shield-check-shield{0%{stroke-dashoffset:1;transform:scale(1)}45%{stroke-dashoffset:0;transform:scale(1)}58%{transform:scale(1.06)}78%,100%{stroke-dashoffset:0;transform:scale(1)}}
@keyframes cmi-shield-check-check{0%{stroke-dashoffset:1}40%{stroke-dashoffset:1}70%,100%{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.cmi-shield-check *{animation:none!important}}`;

/**
 * Shield Check — The shield draws, pulses for protection and the check mark lands inside.
 */
export function MotionShieldCheck({ size = 24, strokeWidth = 1.5, trigger = 'hover', className, ...props }: MotionShieldCheckProps) {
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
      className={['cmi', 'cmi-shield-check', className].filter(Boolean).join(' ')}
      data-motion={trigger}
      aria-hidden={labelled ? undefined : true}
      {...props}
    >
      <style>{css}</style>
      <path className="cmi-s0" pathLength="1" d="M12 3.2c-2 1.5-4.4 2.4-7 2.6-.4 0-.7.3-.7.7v5.4c0 4.7 3 7.9 7.2 9.2.3.1.5.1.8 0 4.2-1.3 7.2-4.5 7.2-9.2V6.5c0-.4-.3-.7-.7-.7-2.6-.2-5-1.1-7-2.6Z"/>
      <path className="cmi-s1" pathLength="1" d="m8.9 12 2.1 2.1 4.2-4.3"/>
    </svg>
  );
}

export default MotionShieldCheck;
