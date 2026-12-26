import { Logo } from './Logo';
import './loader.scss';

// Goes inside the live region that announces the wait: the animated logo itself is hidden.
export function Loader({ label }: { label: string }) {
  return (
    <span className="loader">
      <Logo loading />
      <span className="loader__label">{label}</span>
    </span>
  );
}
