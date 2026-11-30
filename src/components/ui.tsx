import type { ReactNode } from "react";
import { Orbit, Moon, Sun, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Dynamics 365 Verse home">
      <span className="brand-mark">
        <Orbit size={23} aria-hidden="true" />
      </span>
      <span>
        Dynamics 365 <strong>Verse</strong>
      </span>
    </Link>
  );
}

export function ThemeButton({
  light,
  toggle,
}: {
  light: boolean;
  toggle: () => void;
}) {
  const Icon = light ? Moon : Sun;
  return (
    <button
      className="icon-button"
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
    >
      <Icon size={19} aria-hidden="true" />
    </button>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`card ${className}`}>{children}</div>;
}

export function DemoLabel() {
  return <span className="demo-label">Mock data</span>;
}

export function ActionLink({
  to,
  children,
  secondary = false,
}: {
  to: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      to={to}
      className={`button ${secondary ? "button-secondary" : "button-primary"}`}
    >
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </Link>
  );
}
