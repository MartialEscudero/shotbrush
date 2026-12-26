import { camera, lens, lensWidth, logoColors, logoViewBox } from '@/utils/logo';
import './logo.scss';

export function Logo({ loading = false }: { loading?: boolean }) {
  return (
    <svg
      className={loading ? 'logo logo--loading' : 'logo'}
      viewBox={logoViewBox}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="32" y="32" width="448" height="448" rx="96" fill={logoColors.ink} />
      <path d={camera} fill={logoColors.paper} />
      <circle
        className="logo__lens"
        {...lens}
        fill={logoColors.wood}
        stroke={logoColors.ink}
        strokeWidth={lensWidth}
      />
    </svg>
  );
}
