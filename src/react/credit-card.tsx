import type { SVGProps } from 'react';

/** Available with every license — one of the 15 free Crisp Motion Icons. */
export interface MotionCreditCardProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  /** Rendered width and height in pixels (default 24). */
  size?: number | string;
  /** Stroke width on the 24×24 grid (default 1.5). */
  strokeWidth?: number;
  /** "hover" plays the motion while hovered; "loop" plays it continuously. */
  trigger?: 'hover' | 'loop';
}

const css = `.cmi-credit-card .cmi-s0{transform-box:view-box;transform-origin:12px 12px}
.cmi-credit-card .cmi-s1{stroke-dasharray:1}
.cmi-credit-card:hover .cmi-s0,.cmi-credit-card[data-motion=loop] .cmi-s0{animation:cmi-credit-card-tap 2.2s cubic-bezier(.22,1,.36,1) 0s infinite normal}
.cmi-credit-card:hover .cmi-s1,.cmi-credit-card[data-motion=loop] .cmi-s1{animation:cmi-credit-card-shine 2.2s cubic-bezier(.3,.6,.2,1) 0.15s infinite normal}
.cmi-credit-card:hover .cmi-s2,.cmi-credit-card[data-motion=loop] .cmi-s2{animation:cmi-credit-card-sig 2.2s cubic-bezier(.22,1,.36,1) 0s infinite normal}
.cmi-credit-card:hover .cmi-s3,.cmi-credit-card[data-motion=loop] .cmi-s3{animation:cmi-credit-card-sig 2.2s cubic-bezier(.22,1,.36,1) 0.12s infinite normal}
@keyframes cmi-credit-card-tap{0%{transform:translateY(0) scale(1)}20%{transform:translateY(.9px) scale(.975)}42%{transform:translateY(-.5px) scale(1.01)}60%,100%{transform:translateY(0) scale(1)}}
@keyframes cmi-credit-card-shine{0%{stroke-dasharray:.18 .82;stroke-dashoffset:.18}55%,100%{stroke-dasharray:.18 .82;stroke-dashoffset:-1}}
@keyframes cmi-credit-card-sig{0%,30%{opacity:.35}45%{opacity:1}70%{opacity:.35}85%,100%{opacity:1}}
@media (prefers-reduced-motion:reduce){.cmi-credit-card *{animation:none!important}}`;

/**
 * Credit Card — The card dips, springs back and a highlight sweeps along its stripe.
 */
export function MotionCreditCard({ size = 24, strokeWidth = 1.5, trigger = 'hover', className, ...props }: MotionCreditCardProps) {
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
      className={['cmi', 'cmi-credit-card', className].filter(Boolean).join(' ')}
      data-motion={trigger}
      aria-hidden={labelled ? undefined : true}
      {...props}
    >
      <style>{css}</style>
      <rect className="cmi-s0" x="2.6" y="5" width="18.8" height="14" rx="2.8"/>
      <path className="cmi-s1" pathLength="1" d="M2.6 9.5h18.8"/>
      <path className="cmi-s2" d="M6.5 14.5h4"/>
      <path className="cmi-s3" d="M14.5 14.5h3"/>
    </svg>
  );
}

export default MotionCreditCard;
