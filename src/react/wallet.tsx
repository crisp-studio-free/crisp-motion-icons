import type { SVGProps } from 'react';

/** Available with every license — one of the 15 free Crisp Motion Icons. */
export interface MotionWalletProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  /** Rendered width and height in pixels (default 24). */
  size?: number | string;
  /** Stroke width on the 24×24 grid (default 1.5). */
  strokeWidth?: number;
  /** "hover" plays the motion while hovered; "loop" plays it continuously. */
  trigger?: 'hover' | 'loop';
}

const css = `.cmi-wallet .cmi-s2{transform-box:view-box;transform-origin:16.7px 12px}
.cmi-wallet:hover .cmi-s1,.cmi-wallet[data-motion=loop] .cmi-s1{animation:cmi-wallet-open 2s cubic-bezier(.45,.05,.25,1) 0s infinite normal}
.cmi-wallet:hover .cmi-s2,.cmi-wallet[data-motion=loop] .cmi-s2{animation:cmi-wallet-clasp 2s cubic-bezier(.22,1,.36,1) 0s infinite normal}
@keyframes cmi-wallet-open{0%{transform:translateX(0)}25%{transform:translateX(1.6px)}50%{transform:translateX(1.6px)}70%{transform:translateX(-.3px)}85%,100%{transform:translateX(0)}}
@keyframes cmi-wallet-clasp{0%,20%{transform:scale(1)}35%{transform:scale(1.5)}50%{transform:scale(1.2)}65%,100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.cmi-wallet *{animation:none!important}}`;

/**
 * Wallet — The card pocket slides out of the wallet and the clasp pops.
 */
export function MotionWallet({ size = 24, strokeWidth = 1.5, trigger = 'hover', className, ...props }: MotionWalletProps) {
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
      className={['cmi', 'cmi-wallet', className].filter(Boolean).join(' ')}
      data-motion={trigger}
      aria-hidden={labelled ? undefined : true}
      {...props}
    >
      <style>{css}</style>
      <path className="cmi-s0" d="M19 8V6a2 2 0 0 0-2-2H5.5A2.5 2.5 0 0 0 3 6.5v11A2.5 2.5 0 0 0 5.5 20H17a2 2 0 0 0 2-2v-2"/>
      <path className="cmi-s1" d="M13.2 8.5h6.5a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-6.5A1.5 1.5 0 0 1 11.7 14v-4a1.5 1.5 0 0 1 1.5-1.5Z"/>
      <circle className="cmi-s2" cx="16.7" cy="12" r="0.9"/>
    </svg>
  );
}

export default MotionWallet;
